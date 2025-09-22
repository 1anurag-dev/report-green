import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Clock, BarChart } from "lucide-react"
import dbConnect from "@/lib/mongoose"
import Course from "@/lib/models/course"

async function getCourses(category?: string) {
  await dbConnect()

  const query: any = { status: "published" }

  if (category && category !== "all") {
    query.category = category
  }

  const courses = await Course.find(query).sort({ publishedAt: -1 }).populate("author", "name image").lean()

  return JSON.parse(JSON.stringify(courses))
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const category = searchParams.category || "all"
  const courses = await getCourses(category)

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
        <h1 className="text-4xl font-bold mb-4">ESG Courses</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Enhance your knowledge of Environmental, Social, and Governance topics with our comprehensive courses designed
          for professionals at all levels.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.length > 0 ? (
          courses.map((course) => (
            <Card key={course._id} className="overflow-hidden flex flex-col h-full">
              <div className="relative h-48">
                <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(course.category)}`}
                  >
                    {course.category.charAt(0).toUpperCase() + course.category.slice(1)}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{course.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BarChart className="h-4 w-4" />
                    <span>{course.level.charAt(0).toUpperCase() + course.level.slice(1)}</span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/courses/${course.slug}`} className="flex items-center justify-center gap-2">
                    Start Learning <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-3 text-center py-12">
            <p className="text-gray-500">No courses found. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  )
}
