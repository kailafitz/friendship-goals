"use client"

import { AuthForm, type AuthFormMode } from "@/components/auth/AuthForm"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

const titles: Record<AuthFormMode, string> = {
  login: "Log in to Friendship Goals",
  signup: "Create your Friendship Goals account",
}

export function AuthDialog({
  open,
  onOpenChange,
  mode,
  onModeChange,
  initialError,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: AuthFormMode
  onModeChange: (mode: AuthFormMode) => void
  initialError?: string
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden border-0 p-0 sm:max-w-md" aria-describedby={undefined}>
        <DialogTitle className="sr-only">{titles[mode]}</DialogTitle>
        <DialogDescription className="sr-only">{titles[mode]}</DialogDescription>
        <AuthForm
          key={mode}
          mode={mode}
          initialError={initialError}
          onSwitchMode={onModeChange}
        />
      </DialogContent>
    </Dialog>
  )
}