import Image from "next/image"
import Link from "next/link"
import { CalendarHeart } from "lucide-react"

export const unsplashCredit = (
  <>
    Photo by{" "}
    <a
      href="https://unsplash.com/@yoavaziz?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
      className="underline underline-offset-2 hover:text-white/90"
      target="_blank"
      rel="noreferrer"
    >
      Yoav Aziz
    </a>{" "}
    on{" "}
    <a
      href="https://unsplash.com/photos/silhouette-of-woman-jumping-on-beach-during-sunset-vnrnW01ddbc?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
      className="underline underline-offset-2 hover:text-white/90"
      target="_blank"
      rel="noreferrer"
    >
      Unsplash
    </a>
  </>
)

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-semibold tracking-tight ${className ?? ""}`}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 ring-1 ring-indigo-500/25 lg:size-10 lg:rounded-xl lg:bg-white/15 lg:ring-white/20">
        <CalendarHeart className="size-5 text-indigo-500 lg:text-indigo-300" />
      </span>
      Friendship Goals
    </Link>
  )
}

export function HeroPanel({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <section className={`relative overflow-hidden ${className ?? ""}`}>
      <Image
        src="/yoav-aziz-vnrnW01ddbc-unsplash.jpg"
        alt={compact ? "" : "Silhouette of a woman jumping on a beach at sunset"}
        fill
        className="object-cover"
        priority
        sizes={compact ? "100vw" : "50vw"}
      />
      <div
        className={
          compact
            ? "absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/25"
            : "absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-indigo-950/20"
        }
      />
      <div
        className={
          compact
            ? "relative flex h-full flex-col justify-end px-6 pb-4"
            : "relative flex h-full min-h-full flex-col justify-between p-10 xl:p-14"
        }
      >
        {!compact && <BrandMark className="text-xl text-white" />}
        {!compact && (
          <div className="max-w-md space-y-4">
            <p className="text-3xl font-semibold leading-snug tracking-tight text-white xl:text-4xl">
              Make time for the people who matter.
            </p>
            <p className="text-base leading-relaxed text-white/80">
              A shared calendar for your circles — so friendship stays intentional, not accidental.
            </p>
          </div>
        )}
        <p
          className={
            compact
              ? "text-[10px] leading-relaxed text-white/65 sm:text-xs"
              : "max-w-sm text-xs leading-relaxed text-white/60"
          }
        >
          {unsplashCredit}
        </p>
      </div>
    </section>
  )
}