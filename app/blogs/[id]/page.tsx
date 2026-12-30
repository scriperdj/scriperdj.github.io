import { NeuralTheme } from "@/components/theme-neural"
import { getAllPostIds, getSortedPostsData } from "@/lib/blog"

export function generateStaticParams() {
  return getAllPostIds().map((id) => ({ id }))
}

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const posts = await getSortedPostsData()
  return <NeuralTheme initialBlogs={posts} initialActiveTab="blogs" initialSelectedBlogId={id} />
}
