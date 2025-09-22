// app/courses/[slug]/page.tsx
import ClientCourseViewer from "./ClientCourseViewer.tsx"
import dbConnect from "@/lib/mongoose"
import Course from "@/lib/models/course"
import { notFound } from "next/navigation"

export default async function CoursePage({ params }: { params: { slug: string } }) {
  await dbConnect()
  const raw = await Course.findOne({ slug: params.slug, status: "published" }).lean()
  if (!raw) notFound()
  const course = JSON.parse(JSON.stringify(raw))

  return <ClientCourseViewer course={course} />
}
