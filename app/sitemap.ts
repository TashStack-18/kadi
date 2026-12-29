import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/sample", "/start", "/privacy"].map((path) => ({ url: SITE + path }));
}
