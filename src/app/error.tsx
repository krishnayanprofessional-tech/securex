"use client"

import { Button } from "@/components/ui/button"
import { Shield, RotateCcw } from "lucide-react"
import { motion } from "framer-motion"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <Shield className="w-24 h-24 text-destructive mx-auto" />
        <h1 className="text-4xl font-bold">Something went wrong!</h1>
        <p className="text-muted-foreground max-w-md">
          An unexpected error occurred. Don't worry, your data is safe.
          Try refreshing the page.
        </p>
        <Button onClick={reset} size="lg">
          <RotateCcw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      </motion.div>
    </div>
  )
}