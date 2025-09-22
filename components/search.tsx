"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SearchIcon, X, FileText, BookOpen } from "lucide-react"

export default function Search() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState({ blogs: [], courses: [] })
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsSearching(true)
        try {
          const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
          if (response.ok) {
            const data = await response.json()
            setResults(data)
            setShowResults(true)
          }
        } catch (error) {
          console.error("Search error:", error)
        } finally {
          setIsSearching(false)
        }
      } else {
        setResults({ blogs: [], courses: [] })
        setShowResults(false)
      }
    }, 300)

    return () => clearTimeout(searchTimeout)
  }, [query])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
      setShowResults(false)
    }
  }

  const clearSearch = () => {
    setQuery("")
    setResults({ blogs: [], courses: [] })
    setShowResults(false)
  }

  const totalResults = results.blogs.length + results.courses.length

  return (
    <div className="relative" ref={searchRef}>
      <form onSubmit={handleSearch} className="relative">
        <Input
          type="search"
          placeholder="Search blogs and courses..."
          className="pl-10 pr-10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length >= 2 && setShowResults(true)}
        />
        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full"
            onClick={clearSearch}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Clear search</span>
          </Button>
        )}
      </form>

      {showResults && (
        <div className="absolute z-50 top-full mt-1 w-full bg-white rounded-md shadow-lg border overflow-hidden">
          <div className="max-h-[70vh] overflow-y-auto">
            {isSearching ? (
              <div className="p-4 text-center text-gray-500">Searching...</div>
            ) : totalResults > 0 ? (
              <>
                {results.blogs.length > 0 && (
                  <div>
                    <div className="px-4 py-2 bg-gray-50 border-b flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-primary" />
                      <span className="font-medium">Blogs</span>
                    </div>
                    <ul>
                      {results.blogs.map((blog) => (
                        <li key={blog._id} className="border-b last:border-b-0">
                          <Link
                            href={`/blogs/${blog.slug}`}
                            className="block px-4 py-2 hover:bg-gray-50"
                            onClick={() => setShowResults(false)}
                          >
                            <div className="font-medium">{blog.title}</div>
                            <div className="text-sm text-gray-500 line-clamp-1">{blog.excerpt}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {results.courses.length > 0 && (
                  <div>
                    <div className="px-4 py-2 bg-gray-50 border-b flex items-center">
                      <BookOpen className="h-4 w-4 mr-2 text-primary" />
                      <span className="font-medium">Courses</span>
                    </div>
                    <ul>
                      {results.courses.map((course) => (
                        <li key={course._id} className="border-b last:border-b-0">
                          <Link
                            href={`/courses/${course.slug}`}
                            className="block px-4 py-2 hover:bg-gray-50"
                            onClick={() => setShowResults(false)}
                          >
                            <div className="font-medium">{course.title}</div>
                            <div className="text-sm text-gray-500 line-clamp-1">{course.description}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-3 border-t">
                  <Button asChild variant="outline" className="w-full" onClick={() => setShowResults(false)}>
                    <Link href={`/search?q=${encodeURIComponent(query)}`}>View all results</Link>
                  </Button>
                </div>
              </>
            ) : (
              <div className="p-4 text-center text-gray-500">No results found for "{query}"</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
