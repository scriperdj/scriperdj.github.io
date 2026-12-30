import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"
import type { BlogPost } from "@/data/resume"

const postsDirectory = path.join(process.cwd(), "content/posts")
const wordsPerMinute = 200

export function getAllPostIds(): string[] {
  if (!fs.existsSync(postsDirectory)) return []
  return fs.readdirSync(postsDirectory)
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.slice(0, -3))
}

async function getPostData(id: string): Promise<BlogPost> {
  const source = fs.readFileSync(path.join(postsDirectory, id + ".md"), "utf8")
  const { data, content } = matter(source)
  const body = String(await remark().use(html).process(content))
  // Count rendered text, including code examples, without tags, link destinations or front matter.
  const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  const words = text.split(" ")
  const minutes = Math.max(1, Math.ceil(words.length / wordsPerMinute))
  const tags = Array.isArray(data.categories) ? data.categories : [data.category]
  const categories = tags.filter((tag): tag is string => typeof tag === "string" && !!tag.trim())

  return {
    id,
    title: data.title || "Untitled Post",
    date: data.date || new Date().toISOString(),
    categories: categories.length ? categories : ["General"],
    summary: data.excerpt || data.summary || words.slice(0, 30).join(" ") + (words.length > 30 ? "…" : ""),
    readTime: `${minutes} min read`,
    content: body,
  }
}

export async function getSortedPostsData(): Promise<BlogPost[]> {
  const posts = await Promise.all(getAllPostIds().map(getPostData))
  return posts.sort((a, b) => b.date.localeCompare(a.date))
}
