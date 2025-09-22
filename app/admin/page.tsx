"use client";                // ← THIS LINE makes the entire file run in the browser

import AdminDashboard from "@/components/AdminDashboard";

export default function AdminPage() {
  return <AdminDashboard />;
}

// import { getServerSession } from "next-auth"

// export default async function AdminPage() {
//   const session = await getServerSession(authOptions)
  
//   if (!session?.user?.isAdmin) {
//     redirect("/")
//   }
  
//   return <ClientSideDashboard />
// }