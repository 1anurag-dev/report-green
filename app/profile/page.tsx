"use client"

import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Mail, Calendar, BookOpen, FileText } from "lucide-react"

export default function ProfilePage() {
  const { data: session, status } = useSession()

  // If the user is not logged in, redirect to the sign-in page
  if (status === "unauthenticated") {
    redirect("/auth/signin")
  }

  if (status === "loading") {
    return (
      <div className="container py-12 text-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative w-24 h-24 rounded-full overflow-hidden">
                {session?.user?.image ? (
                  <Image
                    src={session.user.image || "/placeholder.png"}
                    alt={session.user.name || "User"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                    <User className="h-12 w-12 text-primary" />
                  </div>
                )}
              </div>
              <div className="text-center md:text-left">
                <CardTitle className="text-2xl mb-2">{session?.user?.name}</CardTitle>
                <CardDescription className="flex items-center justify-center md:justify-start gap-2">
                  <Mail className="h-4 w-4" />
                  {session?.user?.email}
                </CardDescription>
                <CardDescription className="flex items-center justify-center md:justify-start gap-2 mt-1">
                  <Calendar className="h-4 w-4" />
                  Joined {new Date().toLocaleDateString()}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="activity">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="activity" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Activity
                </TabsTrigger>
                <TabsTrigger value="saved" className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Saved Content
                </TabsTrigger>
              </TabsList>
              <TabsContent value="activity" className="mt-6">
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">You haven't had any activity yet.</p>
                  <Button asChild>
                    <a href="/blogs">Explore Blogs</a>
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="saved" className="mt-6">
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">You haven't saved any content yet.</p>
                  <Button asChild>
                    <a href="/courses">Explore Courses</a>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
