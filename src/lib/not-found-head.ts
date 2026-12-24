import shareImage from "@/assets/rob-spitz-share-v3.jpg.asset.json";

import { SITE_DESCRIPTION } from "./site";

/** Head tags for any "Block not found" page, so a shared dead link still previews as Rob's site. */
export function notFoundHead(origin: string, title = "Block not found – Rob Spitz") {
  const image = `${origin}${shareImage.url}`;
  return {
    meta: [
      { title },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: image },
    ],
  };
}
