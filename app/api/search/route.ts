import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import dbConnect from "@/lib/mongoose"
import Blog from "@/lib/models/blog"
import Course from "@/lib/models/course"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET(req: NextRequest) {
  try {
    await dbConnect()

    const url = new URL(req.url)
    const query = url.searchParams.get("q")
    const type = url.searchParams.get("type")

    if (!query) {
      return NextResponse.json({ error: "Search query is required" }, { status: 400 })
    }

    const session = await getServerSession(authOptions)
    const isAdmin = session?.user?.isAdmin

    // Create search condition
    const searchCondition = {
      $or: [{ title: { $regex: query, $options: "i" } }, { content: { $regex: query, $options: "i" } }],
    }

    // Add status condition for non-admin users
    const statusCondition = isAdmin ? {} : { status: "published" }

    const results: any = { blogs: [], courses: [] }

    // Search blogs if type is not specified or type is 'blogs'
    if (!type || type === "blogs") {
      const blogs = await Blog.find({
        ...searchCondition,
        ...statusCondition,
      })
        .limit(10)
        .populate("author", "name image")
        .select("title slug excerpt category image publishedAt")

      results.blogs = blogs
    }

    // Search courses if type is not specified or type is 'courses'
    if (!type || type === "courses") {
      const courseSearchCondition = {
        $or: [
          { title: { $regex: query, $options: "i" } },
          { description: { $regex: query, $options: "i" } },
          { "sections.title": { $regex: query, $options: "i" } },
          { "sections.content": { $regex: query, $options: "i" } },
        ],
      }

      const courses = await Course.find({
        ...courseSearchCondition,
        ...statusCondition,
      })
        .limit(10)
        .populate("author", "name image")
        .select("title slug description category image level duration")

      results.courses = courses
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error("Error searching:", error)
    return NextResponse.json({ error: "Failed to search" }, { status: 500 })
  }
}
