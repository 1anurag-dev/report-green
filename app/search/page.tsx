"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { ArrowRight, Search, FileText, BookOpen } from "lucide-react"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [searchQuery, setSearchQuery] = useState(query)
  const [results, setResults] = useState({ blogs: [], courses: [] })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) {
        setResults({ blogs: [], courses: [] })
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        if (response.ok) {
          const data = await response.json()
          setResults(data)
        }
      } catch (error) {
        console.error("Search error:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [query])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.history.pushState({}, "", `/search?q=${encodeURIComponent(searchQuery)}`)
      // Trigger a fetch with the new query
      const event = new Event("popstate")
      window.dispatchEvent(event)
    }
  }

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

  const totalResults = results.blogs.length + results.courses.length

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Search Results</h1>
        <form onSubmit={handleSearch} className="max-w-xl">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search blogs and courses..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Button type="submit" className="absolute right-0 top-0 h-full rounded-l-none">
              Search
            </Button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p>Loading results...</p>
        </div>
      ) : query ? (
        <>
          <div className="mb-6">
            <p className="text-gray-600">
              {totalResults === 0
                ? `No results found for "${query}"`
                : `Found ${totalResults} result${totalResults === 1 ? "" : "s"} for "${query}"`}
            </p>
          </div>

          {totalResults > 0 && (
            <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="all">All Results</TabsTrigger>
                <TabsTrigger value="blogs" disabled={results.blogs.length === 0}>
                  Blogs ({results.blogs.length})
                </TabsTrigger>
                <TabsTrigger value="courses" disabled={results.courses.length === 0}>
                  Courses ({results.courses.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                {results.blogs.length > 0 && (
                  <div className="mb-10">
                    <h2 className="text-2xl font-bold mb-4 flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Blogs
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {results.blogs.map((blog) => (
                        <Card key={blog._id} className="overflow-hidden">
                          <div className="relative h-48">
                            <Image
                              src={blog.image || "/placeholder.svg"}
                              alt={blog.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardContent className="p-6">
                            <div className="mb-2">
                              <span
                                className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(
                                  blog.category,
                                )}`}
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
                      ))}
                    </div>
                  </div>
                )}

                {results.courses.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center">
                      <BookOpen className="h-5 w-5 mr-2 text-primary" />
                      Courses
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {results.courses.map((course) => (
                        <Card key={course._id} className="overflow-hidden flex flex-col h-full">
                          <div className="relative h-48">
                            <Image
                              src={course.image || "/placeholder.svg"}
                              alt={course.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardContent className="p-6 flex flex-col flex-grow">
                            <div className="mb-2">
                              <span
                                className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(
                                  course.category,
                                )}`}
                              >
                                {course.category.charAt(0).toUpperCase() + course.category.slice(1)}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                            <p className="text-gray-600 mb-4 flex-grow">{course.description}</p>
                            <Button asChild className="w-full">
                              <Link href={`/courses/${course.slug}`} className="flex items-center justify-center gap-2">
                                Start Learning <ArrowRight className="h-4 w-4" />
                              </Link>
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="blogs" className="mt-6">
                {results.blogs.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.blogs.map((blog) => (
                      <Card key={blog._id} className="overflow-hidden">
                        <div className="relative h-48">
                          <Image
                            src={blog.image || "/placeholder.svg"}
                            alt={blog.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <CardContent className="p-6">
                          <div className="mb-2">
                            <span
                              className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(
                                blog.category,
                              )}`}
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
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No blog posts found for "{query}"</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="courses" className="mt-6">
                {results.courses.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.courses.map((course) => (
                      <Card key={course._id} className="overflow-hidden flex flex-col h-full">
                        <div className="relative h-48">
                          <Image
                            src={course.image || "/placeholder.svg"}
                            alt={course.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <CardContent className="p-6 flex flex-col flex-grow">
                          <div className="mb-2">
                            <span
                              className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(
                                course.category,
                              )}`}
                            >
                              {course.category.charAt(0).toUpperCase() + course.category.slice(1)}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                          <p className="text-gray-600 mb-4 flex-grow">{course.description}</p>
                          <Button asChild className="w-full">
                            <Link href={`/courses/${course.slug}`} className="flex items-center justify-center gap-2">
                              Start Learning <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No courses found for "{query}"</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">Enter a search term to find blogs and courses</p>
        </div>
      )}
    </div>
  )
}
