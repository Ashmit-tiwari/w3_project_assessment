const PROFILE_META_PREFIX = '3w-social-profile-meta:';
const PROFILE_META_EVENT = '3w-social-profile-meta-updated';

export function readLocalProfileMeta(userId) {
  if (!userId) return {};
  try {
    const raw = window.localStorage.getItem(`${PROFILE_META_PREFIX}${userId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveLocalProfileMeta(userId, meta) {
  if (!userId) return false;
  try {
    window.localStorage.setItem(`${PROFILE_META_PREFIX}${userId}`, JSON.stringify(meta));
    window.dispatchEvent(new CustomEvent(PROFILE_META_EVENT, { detail: { userId, meta } }));
    return true;
  } catch {
    return false;
  }
}

export function subscribeProfileMeta(callback) {
  const handler = (event) => callback(event.detail);
  window.addEventListener(PROFILE_META_EVENT, handler);
  return () => window.removeEventListener(PROFILE_META_EVENT, handler);
}
