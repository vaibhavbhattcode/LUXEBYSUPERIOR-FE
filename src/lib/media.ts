export function optimizeCloudinaryUrl(url: string, width = 1200) {
  if (!url.includes("res.cloudinary.com") || url.includes("/upload/f_") || url.includes("/upload/w_")) {
    return url;
  }

  const marker = "/upload/";
  const index = url.indexOf(marker);
  if (index === -1) return url;

  return `${url.slice(0, index + marker.length)}f_auto,q_auto,w_${width}/${url.slice(index + marker.length)}`;
}

export function splitMediaUrls(value?: string) {
  if (!value) return [];
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function joinMediaUrls(values: string[]) {
  return values
    .map((value) => value.trim())
    .filter(Boolean)
    .join("\n");
}

export function appendMediaUrls(current: string, next: string[]) {
  const merged = [...splitMediaUrls(current), ...next.map((item) => item.trim()).filter(Boolean)];
  return joinMediaUrls(Array.from(new Set(merged)));
}

export function getPrimaryMediaUrl(value?: string) {
  return splitMediaUrls(value)[0] || "";
}
