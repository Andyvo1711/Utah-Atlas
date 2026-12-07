const PLACEHOLDER_LANDSCAPE = "/images/placeholder-landscape.svg";
const PLACEHOLDER_PORTRAIT = "/images/placeholder-portrait.svg";
const ALLOWED_IMAGE_HOSTS = ["images.unsplash.com"];

export interface SafeImage {
  src: string;
  isPlaceholder: boolean;
}

export function getSafeImage(value: unknown, orientation: "landscape" | "portrait" = "landscape"): SafeImage {
  const fallback = orientation === "portrait" ? PLACEHOLDER_PORTRAIT : PLACEHOLDER_LANDSCAPE;

  if (typeof value !== "string" || value.trim() === "") {
    return { src: fallback, isPlaceholder: true };
  }

  // Files served from this site's own public/images folder.
  if (value.startsWith("/images/")) {
    return { src: value, isPlaceholder: false };
  }

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(url.hostname)) {
      return { src: value, isPlaceholder: false };
    }
  } catch {
    return { src: fallback, isPlaceholder: true };
  }

  return { src: fallback, isPlaceholder: true };
}

export { PLACEHOLDER_LANDSCAPE, PLACEHOLDER_PORTRAIT };
