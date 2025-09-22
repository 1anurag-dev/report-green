// app/courses/[slug]/ClientSidebar.tsx
"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"
import clsx from "clsx"

export default function ClientSidebar({ sections }: { sections: any[] }) {
  const [active, setActive] = useState<number>(0)

  return (
    <Card className="sticky top-8">
      <CardContent className="p-4">
        <h3 className="font-bold mb-4">Course Content</h3>
        <ul className="space-y-2">
          {sections.map((s, i) => {
            const isOpen = active === i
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
      </CardContent>
    </Card>
  )
}
