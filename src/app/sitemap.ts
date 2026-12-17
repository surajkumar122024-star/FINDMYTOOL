import { MetadataRoute } from "next";
import toolsData from "@/data/tools.json";
import { Tool } from "@/types";

const baseUrl = "https://findmytool-eight.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = toolsData as Tool[];
  const pages = ["", "/about", "/contact", "/privacy", "/terms", "/disclaimer"].map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
  }));
  const toolPages = tools.map((t) => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: new Date(),
  }));
  const categoryPages = Array.from(new Set(tools.map((t) => t.category))).map((c) => ({
    url: `${baseUrl}/category/${c.toLowerCase().replace(/\s+/g, "-")}`,
    lastModified: new Date(),
  }));
  return [...pages, ...categoryPages, ...toolPages];
}
