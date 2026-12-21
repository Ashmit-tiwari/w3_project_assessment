import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import { setTimeout as wait } from "node:timers/promises";

export const batch = "3w-social-demo-v1";
export const assetId = (key) => "3w-social/demo/v1/" + key;
export const source = (id) =>
  "https://images.pexels.com/photos/" +
  id +
  "/pexels-photo-" +
  id +
  ".jpeg?auto=compress&cs=tinysrgb&w=1200";

// Original portraits assembled from simple vector shapes. No fonts or remote avatar API.
export function avatar(i) {
  const bg = [
    "#ffd49a",
    "#76dcca",
    "#afbcff",
    "#ffadb3",
    "#c8bcfc",
    "#abdcef",
    "#ffbe87",
    "#a3ddb4",
    "#edb8eb",
    "#91dfdf",
    "#ffd477",
    "#b1c2e4",
    "#ffb2a0",
    "#9bdebf",
    "#b5acf0",
  ][i];
  const skin = ["#f3b680", "#bd7652", "#e7a268", "#90533b", "#da8958"][i % 5];
  const shirt = ["#5c3fc2", "#154c58", "#34449a", "#a02f58", "#157065"][
    Math.floor(i / 3)
  ];
  const hair = ["#302039", "#37211d", "#162139"][i % 3];
  const glasses =
    i % 3 === 1
      ? '<g fill="none" stroke="#281d38" stroke-width="4"><circle cx="101" cy="128" r="20"/><circle cx="155" cy="128" r="20"/><path d="M121 128h14"/></g>'
      : "";
  const fringe = [
    "M59 122Q43 15 136 31Q216 41 193 122L172 78Q123 112 74 93Z",
    "M62 124Q31 81 69 62Q61 30 102 37Q141 0 164 37Q215 36 192 121L168 85Q99 104 79 82Z",
    "M58 132Q33 44 105 43Q160 7 188 43Q210 73 194 130L166 73Q143 92 81 96Z",
    "M60 126Q29 38 124 28Q221 29 195 132L168 88L147 95L129 70L105 94L78 92Z",
    "M61 138Q23 39 122 31Q222 22 194 138Q155 117 134 68Q108 106 75 107Z",
  ][i % 5];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
 <rect width="256" height="256" fill="${bg}"/>
 <circle cx="212" cy="42" r="67" fill="white" opacity=".2"/>
 ${i % 2 === 0 ? '<rect x="53" y="50" width="150" height="171" rx="60" fill="' + hair + '"/>' : ""}
 <path d="M21 269Q29 199 128 196Q226 199 235 269" fill="${shirt}"/>
 <g fill="${skin}"><rect x="104" y="164" width="48" height="55" rx="18"/><circle cx="67" cy="135" r="15"/><circle cx="189" cy="135" r="15"/><rect x="65" y="52" width="126" height="145" rx="61"/></g>
 <path fill="${hair}" d="${fringe}"/>
 <g fill="#261e2c"><ellipse cx="101" cy="127" rx="5" ry="7"/><ellipse cx="155" cy="127" rx="5" ry="7"/></g>
 ${glasses}
 <path d="M111 159Q127 ${i % 2 ? 180 : 172} 145 159" fill="none" stroke="#6b282f" stroke-width="5" stroke-linecap="round"/>
 </svg>`;
  return sharp(Buffer.from(svg)).webp({ quality: 94 }).toBuffer();
}

async function photograph(id) {
  const response = await fetch(source(id), {
    redirect: "error",
    signal: AbortSignal.timeout(25000),
  });
  if (
    !response.ok ||
    !response.headers.get("content-type")?.startsWith("image/")
  )
    throw Error("Photo unavailable");
  return sharp(Buffer.from(await response.arrayBuffer()), {
    limitInputPixels: 25000000,
  })
    .rotate()
    .resize({
      width: 1200,
      height: 1500,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 84 })
    .toBuffer();
}
export function configure() {
  const {
    CLOUDINARY_CLOUD_NAME: cloud_name,
    CLOUDINARY_API_KEY: api_key,
    CLOUDINARY_API_SECRET: api_secret,
  } = process.env;
  if (!(cloud_name && api_key && api_secret))
    throw Error("Missing Cloudinary configuration");
  cloudinary.config({ cloud_name, api_key, api_secret, secure: true });
}

export async function upload(key, index, photo) {
  const public_id = assetId(key);
  const marker = photo ? "pexels-" + photo : "portrait-" + index;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const lookup = async () => {
        const prior = await cloudinary.api.resource(public_id, {
          context: true,
          tags: true,
        });
        if (
          !prior.tags?.includes(batch) ||
          prior.context?.custom?.seed !== batch ||
          prior.context?.custom?.source !== marker
        )
          throw Error("Cloudinary ID collision");
        return prior;
      };
      let result;
      try {
        result = await lookup();
      } catch (err) {
        if ((err.error?.http_code ?? err.http_code) !== 404) throw err;
      }
      if (!result) {
        const bytes = await (photo ? photograph(photo) : avatar(index));
        result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              public_id,
              overwrite: false,
              unique_filename: false,
              resource_type: "image",
              tags: [batch],
              context: { seed: batch, source: marker },
              timeout: 40000,
            },
            (err, r) => (err ? reject(err) : resolve(r)),
          );
          stream.on("error", reject);
          stream.end(bytes);
        });
        // A retry after a lost upload acknowledgement must not adopt an unrelated asset.
        if (result.existing) result = await lookup();
      }
      if (
        result.public_id !== public_id ||
        !result.secure_url?.startsWith("https://res.cloudinary.com/") ||
        !result.width ||
        !result.height
      )
        throw Error("Unexpected upload result");
      return {
        url: result.secure_url,
        publicId: public_id,
        width: result.width,
        height: result.height,
      };
    } catch (err) {
      if (attempt === 2 || err.message === "Cloudinary ID collision")
        throw Error("Media failed for " + key, { cause: err });
      await wait(1200 * (attempt + 1));
    }
  }
}
