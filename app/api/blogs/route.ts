import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import dbConnect from "@/lib/mongoose"
import Blog from "@/lib/models/blog"
import User from "@/lib/models/user"
import { generateSlug } from "@/lib/utils/slug"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET(req: NextRequest) {
  try {
    await dbConnect()

    const url = new URL(req.url)
    const category = url.searchParams.get("category")
    const status = url.searchParams.get("status")
    const limit = Number.parseInt(url.searchParams.get("limit") || "10")
    const page = Number.parseInt(url.searchParams.get("page") || "1")
    const skip = (page - 1) * limit

    const query: any = {}

    // Only show published posts to non-admin users
    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      query.status = "published"
    } else if (status) {
      query.status = status
    }

    if (category) {
      query.category = category
    }

    const blogs = await Blog.find(query)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("author", "name image")

    const total = await Blog.countDocuments(query)

    return NextResponse.json({
      blogs,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching blogs:", error)
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect()

    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await req.json()
    const { title, content, excerpt, category, image, status } = data

    if (!title || !content || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const user = await User.findOne({ email: session.user.email })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const slug = generateSlug(title)

    // Check if slug already exists
    const existingBlog = await Blog.findOne({ slug })
    if (existingBlog) {
      return NextResponse.json({ error: "A blog with this title already exists" }, { status: 400 })
    }

    const blogData: any = {
      title,
      slug,
      content,
      excerpt: excerpt || content.substring(0, 150) + "...",
      category,
      author: user._id,
      status: status || "draft",
    }

    if (image) {
      blogData.image = image
    }

    if (status === "published") {
      blogData.publishedAt = new Date()
    }

    const blog = await Blog.create(blogData)

    return NextResponse.json(blog, { status: 201 })
  } catch (error) {
    console.error("Error creating blog:", error)
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 })
  }
}
