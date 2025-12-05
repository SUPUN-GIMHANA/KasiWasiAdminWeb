"use client"

import * as React from "react"

export default function StatusIcon({ status }: { status: string }) {
  const s = String(status || "").toLowerCase()

  if (s.includes("success") || s.includes("complete") || s.includes("completed")) {
    return (
      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-green-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    )
  }

  if (s.includes("fail") || s.includes("unsuccess")) {
    return (
      <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-red-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    )
  }

  if (s.includes("flag")) {
    return (
      <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-orange-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* triangle */}
          <path d="M6 1.2L11 10.2H1L6 1.2Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" />
          {/* exclamation line */}
          <path d="M6 4.2V7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          {/* exclamation dot */}
          <circle cx="6" cy="8.5" r="0.35" fill="currentColor" />
        </svg>
      </div>
    )
  }

  if (s.includes("pend")) {
    return (
      <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-orange-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 3V6L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    )
  }

  return null
}
