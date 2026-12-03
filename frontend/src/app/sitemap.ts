import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = ["", "/calculator", "/demo", "/docs", "/pitch", "/get-access"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
