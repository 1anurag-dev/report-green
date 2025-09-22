import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import dbConnect from "@/lib/mongoose"
import Course from "@/lib/models/course"
import { generateSlug } from "@/lib/utils/slug"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const course = await Course.findOne({
      $or: [{ _id: params.id }, { slug: params.id }],
    }).populate("author", "name image")

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    // Check if the course is a draft and the user is not an admin
    const session = await getServerSession(authOptions)
    if (course.status === "draft" && !session?.user?.isAdmin) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    return NextResponse.json(course)
  } catch (error) {
    console.error("Error fetching course:", error)
    return NextResponse.json({ error: "Failed to fetch course" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const course = await Course.findById(params.id)
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    const data = await req.json()
    const { title, description, category, image, duration, level, sections, status } = data

    if (title) {
      course.title = title
      course.slug = generateSlug(title)
    }

    if (description) {
      course.description = description
    }

    if (category) {
      course.category = category
    }

    if (image) {
      course.image = image
    }

    if (duration) {
      course.duration = duration
    }

    if (level) {
      course.level = level
    }

    if (sections) {
      // Add order to sections if not provided
      const processedSections = sections.map((section: any, index: number) => ({
        ...section,
        order: section.order || index + 1,
      }))

      course.sections = processedSections
    }

    if (status) {
      // If changing from draft to published, set publishedAt
      if (course.status === "draft" && status === "published") {
        course.publishedAt = new Date()
      }
      course.status = status
    }

    course.updatedAt = new Date()

    await course.save()

    return NextResponse.json(course)
  } catch (error) {
    console.error("Error updating course:", error)
    return NextResponse.json({ error: "Failed to update course" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const course = await Course.findByIdAndDelete(params.id)

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Course deleted successfully" })
  } catch (error) {
    console.error("Error deleting course:", error)
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 })
  }
}
