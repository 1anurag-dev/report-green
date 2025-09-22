import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import dbConnect from "@/lib/mongoose"
import Course from "@/lib/models/course"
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

    // Only show published courses to non-admin users
    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      query.status = "published"
    } else if (status) {
      query.status = status
    }

    if (category) {
      query.category = category
    }

    const courses = await Course.find(query)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("author", "name image")

    const total = await Course.countDocuments(query)

    return NextResponse.json({
      courses,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching courses:", error)
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 })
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
    const { title, description, category, image, duration, level, sections, status } = data

    if (!title || !description || !category || !duration || !level || !sections || !sections.length) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const user = await User.findOne({ email: session.user.email })
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const slug = generateSlug(title)

    // Check if slug already exists
    const existingCourse = await Course.findOne({ slug })
    if (existingCourse) {
      return NextResponse.json({ error: "A course with this title already exists" }, { status: 400 })
    }

    // Add order to sections if not provided
    const processedSections = sections.map((section: any, index: number) => ({
      ...section,
      order: section.order || index + 1,
    }))

    const courseData: any = {
      title,
      slug,
      description,
      category,
      duration,
      level,
      sections: processedSections,
      author: user._id,
      status: status || "draft",
    }

    if (image) {
      courseData.image = image
    }

    if (status === "published") {
      courseData.publishedAt = new Date()
    }

    const course = await Course.create(courseData)

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    console.error("Error creating course:", error)
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 })
  }
}
