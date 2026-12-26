import toolsData from "@/data/tools.json";
import { collections } from "@/data/collections";
import { Tool } from "@/types";
import HeaderClient from "@/components/HeaderClient";

const tools = toolsData as Tool[];
const toSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export default function Header() {
  const categories = Array.from(new Set(tools.map((t) => t.category))).map((name) => ({
    name,
    slug: toSlug(name),
  }));
  const lists = collections.map((c) => ({ slug: c.slug, title: c.title.replace("Best Tools for ", "") }));
  return <HeaderClient categories={categories} lists={lists} />;
}
