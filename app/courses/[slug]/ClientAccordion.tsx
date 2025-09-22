// "use client"
// import { useState } from "react"
// import { Card, CardContent } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import clsx from "clsx"

// export default function ClientAccordion({ sections }) {
//   const [active, setActive] = useState(0)

//   return (
//     <Card className="sticky top-8">
//       <CardContent className="p-4">
//         <h3 className="font-bold mb-4">Course Content</h3>
//         <ul className="space-y-2">
//           {sections.map((s, i) => (
//             <li key={i}>
//               <details
//                 className={clsx("group rounded hover:bg-gray-50", active === i && "bg-primary/10")}
//                 open={active === i}
//                 onClick={() => setActive(i)}
//               >
//                 <summary className="flex items-center gap-2 p-2 cursor-pointer">
//                   <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
//                     {i + 1}
//                   </span>
//                   <span className="text-sm flex-grow">{s.title}</span>
//                   <span className="transform transition-transform duration-200 group-open:-rotate-180">‹‹</span>
//                 </summary>
//               </details>
//             </li>
//           ))}
//         </ul>
//         <div className="mt-6">
//           <Button className="w-full">completed</Button>
//         </div>
//       </CardContent>
//     </Card>
//   )
// }
