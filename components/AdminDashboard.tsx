
"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, BookOpen, Plus, PenSquare, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { toast } = useToast();

  // once checked=true, we know status==="authenticated" && isAdmin===true
  const [checked, setChecked] = useState(false);

  // state for your data
  const [activeTab, setActiveTab] = useState<"blogs" | "courses">("blogs");
  const [blogs, setBlogs] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1) Redirect non-admins / unauthenticated
  useEffect(() => {
    console.log("Session check:", { status, session })
    
    if (status === "loading") return // Wait for session to load
    
    // Final check after session is ready
    if (status === "unauthenticated" || !session?.user?.isAdmin) {
      console.log("Redirecting due to:", { 
        status,
        isAdmin: session?.user?.isAdmin 
      })
      router.push("/")
    } else {
      setChecked(true)
    }
  }, [status, session, router])

  // 2) Fetch data once we know we're an admin
  useEffect(() => {
    if (!checked) return;

    const fetchData = async () => {
      try {
        const [blogsRes, coursesRes] = await Promise.all([
          fetch("/api/blogs"),
          fetch("/api/courses"),
        ]);
        if (!blogsRes.ok) throw new Error("Failed to fetch blogs");
        if (!coursesRes.ok) throw new Error("Failed to fetch courses");

        const { blogs: blogList } = await blogsRes.json();
        const { courses: courseList } = await coursesRes.json();
        setBlogs(blogList || []);
        setCourses(courseList || []);
      } catch (error) {
        console.error(error);
        toast({
          title: "Error",
          description: "Failed to fetch data. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [checked, toast]);

  // 3) Delete handler
  const handleDelete = async (type: "blogs" | "courses", id: string) => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return;

    try {
      const res = await fetch(`/api/${type}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Failed to delete ${type}`);

      if (type === "blogs") {
        setBlogs((b) => b.filter((x) => x._id !== id));
      } else {
        setCourses((c) => c.filter((x) => x._id !== id));
      }

      toast({
        title: "Success!",
        description: `${type === "blogs" ? "Blog post" : "Course"} deleted successfully.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: `Failed to delete ${type === "blogs" ? "blog post" : "course"}.`,
        variant: "destructive",
      });
    }
  };

  // Helpers for styling
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "environmental":
        return "bg-primary/10 text-primary";
      case "social":
        return "bg-orange-100 text-orange-600";
      case "governance":
        return "bg-governance text-blue-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-600";
      case "draft":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // 4) Block UI until checks + data ready
  if (!checked || loading) {
    return (
      <div className="container py-12 text-center">
        <p>{!checked ? "Checking permissions…" : "Loading data…"}</p>
      </div>
    );
  }

  // 5) Render Admin Dashboard
  const draftBlogs = blogs.filter((b) => b.status === "draft");
  const draftCourses = courses.filter((c) => c.status === "draft");

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
        <p className="text-lg text-gray-600">
          Manage blog posts and courses from here.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Total Blogs</CardTitle>
            <CardDescription>All posts</CardDescription>
          </CardHeader>
          <CardContent>{blogs.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Total Courses</CardTitle>
            <CardDescription>All courses</CardDescription>
          </CardHeader>
          <CardContent>{courses.length}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Drafts</CardTitle>
            <CardDescription>Unpublished items</CardDescription>
          </CardHeader>
          <CardContent>{draftBlogs.length + draftCourses.length}</CardContent>
        </Card>
      </div>

      <Tabs defaultValue="blogs" onValueChange={(v) => setActiveTab(v as any)}>
        <div className="flex justify-between items-center mb-6">
          <TabsList>
            <TabsTrigger value="blogs" className="flex items-center gap-2">
              <FileText /> Blogs
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <BookOpen /> Courses
            </TabsTrigger>
          </TabsList>
          <Button asChild>
            <Link
              href={activeTab === "blogs" ? "/admin/blogs/new" : "/admin/courses/new"}
              className="flex items-center gap-2"
            >
              <Plus />
              {activeTab === "blogs" ? "New Blog Post" : "New Course"}
            </Link>
          </Button>
        </div>

        <TabsContent value="blogs">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {["Title", "Category", "Date", "Status", "Actions"].map((h) => (
                  <th key={h} className="p-2 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {blogs.length ? (
                blogs.map((b) => (
                  <tr key={b._id} className="hover:bg-gray-50">
                    <td className="p-2">
                      <Link href={`/admin/blogs/${b._id}`} className="font-medium">
                        {b.title}
                      </Link>
                    </td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded-full ${getCategoryColor(b.category)}`}>
                        {b.category}
                      </span>
                    </td>
                    <td className="p-2">
                      {(new Date(b.publishedAt || b.createdAt)).toLocaleDateString()}
                    </td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded-full ${getStatusColor(b.status)}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-2 text-right">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/admin/blogs/${b._id}`}>
                          <PenSquare />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={() => handleDelete("blogs", b._id)}
                      >
                        <Trash2 />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="p-4 text-center">No posts</td></tr>
              )}
            </tbody>
          </table>
        </TabsContent>

        <TabsContent value="courses">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {["Title", "Category", "Sections", "Status", "Actions"].map((h) => (
                  <th key={h} className="p-2 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.length ? (
                courses.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50">
                    <td className="p-2">
                      <Link href={`/admin/courses/${c._id}`} className="font-medium">
                        {c.title}
                      </Link>
                    </td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded-full ${getCategoryColor(c.category)}`}>
                        {c.category}
                      </span>
                    </td>
                    <td className="p-2">{c.sections?.length || 0}</td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded-full ${getStatusColor(c.status)}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="p-2 text-right">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/admin/courses/${c._id}`}>
                          <PenSquare />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={() => handleDelete("courses", c._id)}
                      >
                        <Trash2 />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="p-4 text-center">No courses</td></tr>
              )}
            </tbody>
          </table>
        </TabsContent>
      </Tabs>
    </div>
  );
}
