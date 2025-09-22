// app/admin/blogs/new/page.tsx
"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { redirect, useRouter } from "next/navigation"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import RichEditor from "@/components/RichEditor"
// import dynamic from 'next/dynamic'
import 'react-quill/dist/quill.snow.css'

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })
import 'react-quill/dist/quill.snow.css'

export default function NewBlogPost() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    excerpt: "",
    status: "draft",
    imageUrl: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // redirect non-admins
  useEffect(() => {
    if (status === 'unauthenticated' || (session && !session.user?.isAdmin)) {
      redirect('/')
    }
  }, [status, session])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleContentChange = (value: string) => {
    setFormData(prev => ({ ...prev, content: value }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    // upload to your server or cloud (stubbed here)
    const data = new FormData()
    data.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: data })
    const json = await res.json()
    setFormData(prev => ({ ...prev, imageUrl: json.url }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (!response.ok) throw await response.json()
      toast({ title: 'Success!', description: 'Blog post created.' })
      router.push('/admin')
    } catch (err: any) {
      toast({ title: 'Error', description: err.error || err.message, variant: 'destructive' })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (status === 'loading') {
    return <div className="container py-12 text-center">Loading...</div>
  }

  const quillModules = {
    toolbar: [
      [{ 'font': [] }],
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      ['blockquote', 'code-block'],
      ['link', 'image'],
      ['clean']
    ]
  }

  const quillFormats = [
    'font', 'header', 'bold', 'italic', 'underline', 'strike',
    'color', 'background', 'align', 'blockquote', 'code-block',
    'link', 'image'
  ]

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Button asChild variant="ghost">
              <Link href="/admin" className="flex items-center gap-2">
                <ArrowLeft /> Back to Dashboard
              </Link>
            </Button>
            <h1 className="text-3xl font-bold mt-2">Create New Blog Post</h1>
          </div>
          <Button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2">
            <Save /> {isSubmitting ? 'Saving...' : 'Save Post'}
          </Button>
        </div>

        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" value={formData.title} onChange={handleChange} required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" value={formData.category} onValueChange={v => handleSelectChange('category', v)}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="environmental">Environmental</SelectItem>
                    <SelectItem value="social">Social</SelectItem>
                    <SelectItem value="governance">Governance</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" value={formData.status} onValueChange={v => handleSelectChange('status', v)}>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea id="excerpt" name="excerpt" value={formData.excerpt} onChange={(e) => setFormData(prev => ({...prev, excerpt: e.target.value}))} className="min-h-[100px]" />
              <p className="text-sm text-gray-500">Optional excerpt; generated if empty.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Featured Image</Label>
              <Input type="file" id="image" accept="image/*" onChange={handleImageUpload} />
              {formData.imageUrl && <img src={formData.imageUrl} alt="Preview" className="mt-2 h-32 object-cover rounded" />}
            </div>

            <div className="space-y-2">
  <Label htmlFor="content">Content</Label>
  <RichEditor
  value={formData.content}
  onChange={(html) => setFormData((prev) => ({ ...prev, content: html }))}
/>
</div>

            <div className="flex justify-end gap-4">
              <Button variant="outline" asChild>
                <Link href="/admin">Cancel</Link>
              </Button>
              <Button type="button" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save Post'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
