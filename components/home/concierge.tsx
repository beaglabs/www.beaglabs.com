"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy, Mail } from "lucide-react"

const email = "agent@concierge.beaglabs.com"

export function ConciergeEmail({ compact = false }: { compact?: boolean }) {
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
  const mailLink = <a className="font-semibold underline underline-offset-4" href={`mailto:${email}`}>open a new email</a>

  if (compact) {
    return (
      <div className="flex min-w-0 flex-wrap items-center justify-center gap-3 font-semibold">
        Message us at
        <button type="button" onClick={copy} aria-label={`Copy ${email}`}
          className="inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full border-2 bg-[#fffaf4] px-3 py-2 font-mono text-[clamp(.7rem,3.3vw,.9rem)] font-medium shadow-[3px_3px_0_#1a1714] transition hover:-translate-y-px active:translate-y-px">
          <Mail size={16} className="shrink-0" /><span className="[overflow-wrap:anywhere]">{email}</span><Icon size={16} className="shrink-0" />
        </button>
        <span role="status" className={status === "failed" ? "w-full text-sm" : "sr-only"}>
          {status === "failed" ? <>Can’t copy here. Please {mailLink}.</> : status === "copied" ? "Copied." : ""}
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
