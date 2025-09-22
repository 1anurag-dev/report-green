import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  const session = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

  // Check if the route is an admin route
  if (req.nextUrl.pathname.startsWith("/admin")) {
    // If the user is not logged in or not an admin, redirect to the home page
    if (!session || !session.isAdmin) {
      return NextResponse.redirect(new URL("/", req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
