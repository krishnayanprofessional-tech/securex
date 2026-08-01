"use client"

import { Button } from "@/components/ui/button"
import { Shield, RotateCcw } from "lucide-react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <div className="min-h-screen bg-background flex items-center justify-center p-8">
          <div className="text-center space-y-6">
            <Shield className="w-24 h-24 text-destructive mx-auto" />
            <h1 className="text-4xl font-bold">Critical Error</h1>
            <p className="text-muted-foreground max-w-md">
              A critical error occurred. Please try again or contact support
              if the problem persists.
            </p>
            <Button onClick={reset} size="lg">
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </body>
    </html>
  )
}