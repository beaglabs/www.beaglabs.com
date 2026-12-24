"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy, Mail } from "lucide-react"

const email = "agent@concierge.beaglabs.com"

export function ConciergeEmail({ compact = false, subject }: { compact?: boolean; subject?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus("idle"), 3500)
  }

  const Icon = status === "copied" ? Check : Copy
  const mailto = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
  const mailLink = <a className="font-semibold underline underline-offset-4" href={mailto}>open a new email</a>

  if (compact) {
    return (
      <div className="relative mt-6 inline-flex max-w-full items-center rounded-full border-2 bg-[#fffaf4] shadow-[3px_3px_0_#1a1714]">
        <a href={mailto} className="flex min-w-0 items-center gap-2 rounded-l-full px-3 py-3 font-mono text-[clamp(.72rem,3.35vw,.9rem)] font-medium hover:underline">
          <Mail size={16} className="shrink-0" /><span className="[overflow-wrap:anywhere]">{email}</span>
        </a>
        <button type="button" onClick={copy} aria-label={`Copy ${email}`} title="Copy email address"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-r-full border-l-2 bg-[#f7c995] transition hover:bg-[#e5632f]">
          <Icon size={17} />
        </button>
        <span role="status" className="absolute inset-x-0 top-full mt-2 text-sm font-semibold">
          {status === "failed" ? "Copy unavailable. Select the address above." : status === "copied" ? "Email address copied." : ""}
        </span>
      </div>
    )
  }

  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between gap-3 rounded-md border-2 bg-[#fffaf4] p-3 shadow-[4px_4px_0_#1a1714] sm:p-5">
        <code className="select-all text-sm font-medium [overflow-wrap:anywhere] lg:text-lg">{email}</code>
        <button type="button" aria-label="Copy the concierge email address" onClick={copy}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded border-2 bg-[#fde3c8] hover:bg-[#f7c995]">
          <Icon size={20} />
        </button>
      </div>
      <p className="mt-4 text-sm" role="status">{status === "copied" ? "Copied." : status === "failed" ? "Copy unavailable." : "Paste the address into your mail app."} You can also {mailLink}.</p>
    </div>
  )
}
