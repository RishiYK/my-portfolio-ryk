import { site } from "../site.mjs";

export const dynamic = "force-static";

export default function sitemap() {
  return [{ url: site.href }];
}
