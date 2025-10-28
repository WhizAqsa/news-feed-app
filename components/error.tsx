"use client"

import { AlertCircle } from "lucide-react"

interface ErrorProps {
  message: string
}

export default function Error({ message }: ErrorProps) {
  return (
    <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-6 flex items-start gap-3">
      <AlertCircle className="text-destructive flex-shrink-0 mt-0.5" size={20} />
      <div>
        <h3 className="font-semibold text-destructive mb-1">Error Loading News</h3>
        <p className="text-sm text-destructive/80">{message}</p>
        <p className="text-xs text-muted-foreground mt-2">
          Make sure you have a valid NewsAPI key set in your environment variables.
        </p>
      </div>
    </div>
  )
}
