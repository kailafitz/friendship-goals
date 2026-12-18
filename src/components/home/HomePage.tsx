"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AuthDialog } from "@/components/auth/AuthDialog"
import type { AuthFormMode } from "@/components/auth/AuthForm"
import { BrandMark, HeroPanel } from "@/components/marketing/LandingHero"
import { Button } from "@/components/ui/button"

type HomePageProps = {
  initialAuth?: AuthFormMode
  initialError?: string
}

export function HomePage({ initialAuth, initialError }: HomePageProps) {
  const router = useRouter()
  const [authOpen, setAuthOpen] = useState(Boolean(initialAuth || initialError))
  const [mode, setMode] = useState<AuthFormMode>(initialAuth ?? "login")
  const [error, setError] = useState(initialError)

  const openAuth = useCallback((nextMode: AuthFormMode) => {
    setMode(nextMode)
    setAuthOpen(true)
  }, [])

  useEffect(() => {
    if (initialAuth || initialError) {
      router.replace("/", { scroll: false })
    }
  }, [initialAuth, initialError, router])

  return (
    <>
      <main className="flex min-h-svh flex-col lg:grid lg:grid-cols-2">
        <HeroPanel className="relative hidden overflow-hidden lg:block lg:min-h-svh" />
        <HeroPanel className="relative h-44 shrink-0 sm:h-52 lg:hidden" compact />

        <div className="flex flex-1 flex-col justify-center bg-gradient-to-b from-background to-muted/50 px-6 py-10 sm:px-10 lg:px-14">
          <BrandMark className="mb-8 text-lg lg:hidden" />

          <div className="mx-auto w-full max-w-md space-y-8 lg:max-w-lg">
            <div className="space-y-3 lg:hidden">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Make time for the people who matter.
              </h1>
              <p className="text-muted-foreground">
                A shared calendar for your circles — so friendship stays intentional, not accidental.
              </p>
            </div>

            <div className="hidden space-y-3 lg:block">
              <h1 className="text-2xl font-semibold tracking-tight">Welcome</h1>
              <p className="text-muted-foreground">
                Log in to see your circles, or create an account to get started.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="button"
                size="lg"
                className="h-11 bg-indigo-600 hover:bg-indigo-600/90 sm:min-w-36"
                onClick={() => openAuth("login")}
              >
                Log in
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="h-11 sm:min-w-36"
                onClick={() => openAuth("signup")}
              >
                Sign up
              </Button>
            </div>
          </div>
        </div>
      </main>

      <AuthDialog
        open={authOpen}
        onOpenChange={(open) => {
          setAuthOpen(open)
          if (!open) setError(undefined)
        }}
        mode={mode}
        onModeChange={setMode}
        initialError={error}
      />
    </>
  )
}