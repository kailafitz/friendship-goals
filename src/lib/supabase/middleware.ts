import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import type { Database } from "@/lib/types/database"

const PUBLIC_PATHS = ["/"]
const LEGACY_AUTH_PATHS = ["/login", "/signup"]
const PUBLIC_PREFIXES = ["/auth/"]

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
          Object.entries(headers ?? {}).forEach(([key, value]) =>
            response.headers.set(key, value)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  if (PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return response
  }

  if (LEGACY_AUTH_PATHS.includes(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = "/"
    const error = url.searchParams.get("error")
    url.search = ""
    url.searchParams.set("auth", pathname === "/signup" ? "signup" : "login")
    if (error) url.searchParams.set("error", error)
    const redirect = NextResponse.redirect(url)
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
    return redirect
  }

  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone()
    url.pathname = path
    url.search = ""
    const redirect = NextResponse.redirect(url)
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
    return redirect
  }

  const isPublicPath = PUBLIC_PATHS.includes(pathname)

  if (!user) {
    return isPublicPath ? response : redirectTo("/")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", user.id)
    .maybeSingle()

  const onboarded = Boolean(profile?.onboarded_at)

  if (!onboarded && pathname !== "/onboarding") {
    return redirectTo("/onboarding")
  }

  if (onboarded && (isPublicPath || pathname === "/onboarding")) {
    return redirectTo("/dashboard")
  }

  return response
}