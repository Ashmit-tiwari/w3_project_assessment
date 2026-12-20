import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import { fail } from "./auth.js";
export async function optimize(file) {
  const expected = {
    "image/jpeg": "jpeg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
  }[file.mimetype];
  if (!expected) fail(415, "Unsupported image type.");
  try {
    const img = sharp(file.buffer, {
      limitInputPixels: 25000000,
      failOn: "warning",
    });
    const meta = await img.metadata();
    if (meta.format !== expected || meta.pages > 1)
      fail(415, "Choose a static JPEG, PNG, GIF or WebP image.");
    return await img
      .rotate()
      .resize({
        width: 1920,
        height: 1920,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 84 })
      .toBuffer();
  } catch {
    fail(415, "Choose a valid static image up to 25 megapixels.");
  }
}
export function media(config) {
  const {
    CLOUDINARY_CLOUD_NAME: cloud_name,
    CLOUDINARY_API_KEY: api_key,
    CLOUDINARY_API_SECRET: api_secret,
  } = config;
  const options = {
    cloud_name,
    api_key,
    api_secret,
    secure: true,
    timeout: 25000,
  };
  return {
    async upload(bytes) {
      if (!cloud_name || !api_key || !api_secret)
        fail(503, "Image uploads are not configured yet.");
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { ...options, folder: "3w-social/posts", resource_type: "image" },
          (err, r) => {
            if (err || !r?.secure_url?.startsWith("https://"))
              return reject(new Error("Image upload failed"));
            resolve({
              url: r.secure_url,
              publicId: r.public_id,
              width: r.width,
              height: r.height,
            });
          },
        );
        stream.on("error", reject);
        stream.end(bytes);
      });
    },
    async remove(id) {
      if (!id) return;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const r = await cloudinary.uploader.destroy(id, {
            ...options,
            invalidate: true,
          });
          if (["ok", "not found"].includes(r.result)) return;
        } catch {
          /* retry transient storage failures */
        }
      }
      console.error("Cloudinary cleanup requires attention");
    },
  };
}
