import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { ArrowRight, Search } from "lucide-react"
import dbConnect from "@/lib/mongoose"
import Blog from "@/lib/models/blog"

async function getBlogs(category?: string) {
  await dbConnect()

  const query: any = { status: "published" }

  if (category && category !== "all") {
    query.category = category
  }

  const blogs = await Blog.find(query).sort({ publishedAt: -1 }).populate("author", "name image").lean()

  return JSON.parse(JSON.stringify(blogs))
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const category = searchParams.category || "all"
  const blogs = await getBlogs(category)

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
        <h1 className="text-4xl font-bold mb-4">ESG Blog</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Explore our collection of articles on Environmental, Social, and Governance topics to enhance your
          understanding of sustainable practices.
        </p>
      </div>

      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <Tabs defaultValue={category} className="w-full md:w-auto">
            <TabsList>
              <TabsTrigger value="all" asChild>
                <Link href="/blogs">All</Link>
              </TabsTrigger>
              <TabsTrigger value="environmental" asChild>
                <Link href="/blogs?category=environmental">Environmental</Link>
              </TabsTrigger>
              <TabsTrigger value="social" asChild>
                <Link href="/blogs?category=social">Social</Link>
              </TabsTrigger>
              <TabsTrigger value="governance" asChild>
                <Link href="/blogs?category=governance">Governance</Link>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search blogs..." className="pl-10" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.length > 0 ? (
          blogs.map((blog) => (
            <Card key={blog._id} className="overflow-hidden">
              <div className="relative h-48">
                <Image src={blog.image || "/placeholder.png"} alt={blog.title} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <div className="mb-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(blog.category)}`}
                  >
                    {blog.category.charAt(0).toUpperCase() + blog.category.slice(1)}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
                <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="text-primary font-medium flex items-center gap-1 hover:underline"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-3 text-center py-12">
            <p className="text-gray-500">No blog posts found. Check back soon!</p>
          </div>
        )}
      </div>

      {blogs.length > 0 && (
        <div className="mt-12 flex justify-center">
          <Button variant="outline">Load More</Button>
        </div>
      )}
    </div>
  )
}
