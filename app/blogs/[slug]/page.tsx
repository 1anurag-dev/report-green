import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, User } from "lucide-react"
import { notFound } from "next/navigation"
import dbConnect from "@/lib/mongoose"
import Blog from "@/lib/models/blog"

async function getBlogPost(slug: string) {
  await dbConnect()

  const blog = await Blog.findOne({
    slug,
    status: "published",
  })
    .populate("author", "name image")
    .lean()

  if (!blog) {
    return null
  }

  return JSON.parse(JSON.stringify(blog))
}

async function getRelatedPosts(category: string, currentSlug: string) {
  await dbConnect()

  const relatedPosts = await Blog.find({
    category,
    slug: { $ne: currentSlug },
    status: "published",
  })
    .sort({ publishedAt: -1 })
    .limit(3)
    .lean()

  return JSON.parse(JSON.stringify(relatedPosts))
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = await getRelatedPosts(post.category, params.slug)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "environmental":
        return "bg-primary/10 text-primary"
      case "social":
        return "bg-orange-100 text-orange-600"
      case "governance":
        return "bg-governance text-blue-600"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="container py-12">
      <div className="mb-8">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/blogs" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Blogs
          </Link>
        </Button>

        <div className="mb-6">
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(post.category)}`}
          >
            {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
          </span>
        </div>

        <h1 className="text-4xl font-bold mb-6">{post.title}</h1>

        <div className="flex items-center gap-6 text-gray-500 mb-8">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{post.author?.name || "ReportGreen Team"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="relative h-96 mb-8 rounded-lg overflow-hidden">
        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />

        <div className="mt-12 pt-8 border-t">
          <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.length > 0 ? (
              relatedPosts.map((relatedPost) => (
                <Card key={relatedPost._id} className="overflow-hidden">
                  <div className="relative h-40">
                    <Image
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="mb-2">
                      <span
                        className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(relatedPost.category)}`}
                      >
                        {relatedPost.category.charAt(0).toUpperCase() + relatedPost.category.slice(1)}
                      </span>
                    </div>
                    <h3 className="font-bold mb-2 line-clamp-2">{relatedPost.title}</h3>
                    <Link
                      href={`/blogs/${relatedPost.slug}`}
                      className="text-primary text-sm font-medium hover:underline"
                    >
                      Read More
                    </Link>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-3 text-center py-6">
                <p className="text-gray-500">No related posts found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
