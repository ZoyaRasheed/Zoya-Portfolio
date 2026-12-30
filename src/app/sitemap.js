import { site } from "@/config/site";

export default function sitemap() {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
}
