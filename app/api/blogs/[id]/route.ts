import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import dbConnect from "@/lib/mongoose"
import Blog from "@/lib/models/blog"
import { generateSlug } from "@/lib/utils/slug"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const blog = await Blog.findOne({
      $or: [{ _id: params.id }, { slug: params.id }],
    }).populate("author", "name image")

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 })
    }

    // Check if the blog is a draft and the user is not an admin
    const session = await getServerSession(authOptions)
    if (blog.status === "draft" && !session?.user?.isAdmin) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 })
    }

    return NextResponse.json(blog)
  } catch (error) {
    console.error("Error fetching blog:", error)
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const blog = await Blog.findById(params.id)
    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 })
    }

    const data = await req.json()
    const { title, content, excerpt, category, image, status } = data

    if (title) {
      blog.title = title
      blog.slug = generateSlug(title)
    }

    if (content) {
      blog.content = content
    }

    if (excerpt) {
      blog.excerpt = excerpt
    } else if (content) {
      blog.excerpt = content.substring(0, 150) + "..."
    }

    if (category) {
      blog.category = category
    }

    if (image) {
      blog.image = image
    }

    if (status) {
      // If changing from draft to published, set publishedAt
      if (blog.status === "draft" && status === "published") {
        blog.publishedAt = new Date()
      }
      blog.status = status
    }

    blog.updatedAt = new Date()

    await blog.save()

    return NextResponse.json(blog)
  } catch (error) {
    console.error("Error updating blog:", error)
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const blog = await Blog.findByIdAndDelete(params.id)

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Blog deleted successfully" })
  } catch (error) {
    console.error("Error deleting blog:", error)
    return NextResponse.json({ error: "Failed to delete blog" }, { status: 500 })
  }
}
