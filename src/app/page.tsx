import { HomePage } from "@/components/home/HomePage"
import type { AuthFormMode } from "@/components/auth/AuthForm"

function parseAuth(value: string | undefined): AuthFormMode | undefined {
  if (value === "login" || value === "signup") return value
  return undefined
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ auth?: string; error?: string }>
}) {
  const { auth, error } = await searchParams
  return <HomePage initialAuth={parseAuth(auth)} initialError={error} />
}