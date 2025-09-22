"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Clock,
  BarChart,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
} from "lucide-react"
import clsx from "clsx"

export default function ClientCourseViewer({ course }: any) {
  const [active, setActive] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // ensure active index remains valid
  useEffect(() => {
    if (active < 0) setActive(0)
    if (active >= course.sections.length) setActive(course.sections.length - 1)
  }, [active, course.sections.length])

  const getCategoryColor = (c: string) => {
    switch (c) {
      case "environmental": return "bg-primary/10 text-primary"
      case "social": return "bg-orange-100 text-orange-600"
      case "governance": return "bg-governance text-blue-600"
      default: return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header with Back + Title + mobile hamburger */}
      <header className="flex items-center justify-between px-4 py-3 border-b md:px-8">
        <div className="flex items-center gap-2">
          <Link href="/courses" className="flex items-center gap-1 text-gray-600">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-semibold md:text-xl">{course.title}</h1>
        </div>
        {/* Hamburger for mobile/tablet */}
        <button
          className="md:hidden p-2"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: full height; hidden on mobile unless open */}
        <aside
          className={clsx(
            "fixed inset-y-0 left-0 z-20 w-64 bg-white border-r overflow-y-auto transform transition-transform md:relative md:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            "md:translate-x-0"
          )}
        >
          <div className="p-4">
            <h2 className="font-bold mb-4">Course Content</h2>
            <ul className="space-y-2">
              {course.sections.map((s: any, i: number) => {
                const isOpen = i === active
                return (
                  <li key={i}>
                    <details
                      className={clsx(
                        "group rounded overflow-hidden hover:bg-gray-50",
                        isOpen && "bg-primary/10"
                      )}
                      open={isOpen}
                      onClick={() => setActive(i)}
                    >
                      <summary className="flex items-center justify-between p-2 cursor-pointer">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                            {i + 1}
                          </span>
                          <span className="text-sm">{s.title}</span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-500" />
                        )}
                      </summary>
                    </details>
                  </li>
                )
              })}
            </ul>
            <div className="mt-6">
              <Button className="w-full">completed</Button>
            </div>
          </div>
        </aside>

        {/* Overlay to close sidebar on mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-10 bg-black bg-opacity-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content: takes full width minus sidebar */}
        <main className="flex-1 overflow-auto p-6 md:p-8">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-600">
            <span
              className={"px-2 py-1 rounded-full text-xs font-semibold " +
                getCategoryColor(course.category)}
            >
              {course.category[0].toUpperCase() + course.category.slice(1)}
            </span>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm">{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart className="h-4 w-4 text-primary" />
              <span className="text-sm">
                {course.level[0].toUpperCase() + course.level.slice(1)}
              </span>
            </div>
          </div>

          {/* Section Title & Content */}
          <h2 className="text-2xl font-bold mb-4">
            {course.sections[active].title}
          </h2>
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: course.sections[active].content }}
          />

          {/* Prev/Next */}
          <div className="flex justify-between mt-12">
            <Button
              variant="ghost"
              disabled={active === 0}
              onClick={() => setActive((a) => a - 1)}
              className="flex items-center gap-2"
            >
              <ChevronUp className="h-4 w-4 rotate-90" /> Previous
            </Button>
            <Button
              variant="ghost"
              disabled={active === course.sections.length - 1}
              onClick={() => setActive((a) => a + 1)}
              className="flex items-center gap-2"
            >
              Next <ChevronUp className="h-4 w-4 -rotate-90" />
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
