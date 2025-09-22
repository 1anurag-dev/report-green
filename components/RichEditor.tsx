// components/RichEditor.tsx
"use client"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import TextStyle from "@tiptap/extension-text-style"
import Color from "@tiptap/extension-color"
import Underline from "@tiptap/extension-underline"
import TextAlign from "@tiptap/extension-text-align"
import Image from "@tiptap/extension-image"

import { Bold, Italic, Strikethrough, Underline as UnderlineIcon, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type Props = {
  value: string
  onChange: (value: string) => void
}

export default function RichEditor({ value, onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color.configure({ types: ["textStyle"] }),
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image,
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
  })

  if (!editor) return null

  return (
    <div className="border rounded-md">
      <div className="p-3 flex flex-wrap gap-2 border-b bg-muted">
        {/* Text formatting */}
        <Button
          size="icon"
          variant={editor.isActive("bold") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant={editor.isActive("italic") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant={editor.isActive("strike") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant={editor.isActive("underline") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleUnderline().run()}>
          <UnderlineIcon className="h-4 w-4" />
        </Button>

        {/* Separator */}
        <Separator orientation="vertical" className="h-5" />

        {/* Color picker */}
        <input
          type="color"
          onInput={(e) =>
            editor.chain().focus().setColor((e.target as HTMLInputElement).value).run()
          }
          className="w-6 h-6 border-0 p-0 bg-transparent cursor-pointer"
          title="Pick text color"
        />

        {/* Separator */}
        <Separator orientation="vertical" className="h-5" />

        {/* Alignment */}
        {["left", "center", "right", "justify"].map((align) => (
          <Button
            key={align}
            size="sm"
            variant={editor.isActive({ textAlign: align as any }) ? "default" : "outline"}
            onClick={() => editor.chain().focus().setTextAlign(align as any).run()}>
            {align}
          </Button>
        ))}

        {/* Separator */}
        <Separator orientation="vertical" className="h-5" />

        {/* Image */}
        <Button
          size="icon"
          variant="outline"
          onClick={() => {
            const url = window.prompt("Enter image URL:")
            if (url) editor.chain().focus().setImage({ src: url }).run()
          }}>
          <ImageIcon className="h-4 w-4" />
        </Button>
      </div>

      {/* Content editor */}
      <EditorContent editor={editor} className="p-4 min-h-[300px]" />
    </div>
  )
}
