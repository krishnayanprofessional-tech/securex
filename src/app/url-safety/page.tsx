"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Link, Search, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { checkURLSafety, extractDomain, URLSafetyResult } from "@/lib/url-safety"
import { ResultCard } from "@/components/url-safety/result-card"
import { addActivity } from "@/lib/activity-tracker"

export default function URLSafetyPage() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<URLSafetyResult | null>(null)
  const [error, setError] = useState("")

  const handleCheck = async () => {
    if (!url.trim()) {
      setError("Please enter a URL")
      return
    }

    setError("")
    setLoading(true)
    setResult(null)

    await new Promise(resolve => setTimeout(resolve, 1500))

    try {
      const safetyResult = checkURLSafety(url)
      setResult(safetyResult)
      const domain = extractDomain(url)
      addActivity("URL safety checked", "URL Safety", `${domain} - ${safetyResult.status}`)
    } catch (err) {
      setError("Failed to check URL. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleCheck()
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">URL Safety Checker</h1>
          <p className="text-[#888] mt-2">
            Check if a URL is safe to visit. We analyze domain reputation, age, and security indicators.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Link className="w-5 h-5 text-[#22c55e]" />
                Check URL
              </CardTitle>
              <CardDescription className="text-[#888]">
                Enter a full URL or domain name to check its safety
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="url" className="text-[#aaa]">URL or Domain</Label>
                <div className="flex gap-2">
                  <Input
                    id="url"
                    placeholder="e.g., google.com or https://example.com"
                    value={url}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setUrl(e.target.value); setError("") }}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-[#111] border-[#222] text-white"
                  />
                  <Button onClick={handleCheck} disabled={loading} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
                    {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                    {loading ? "Checking..." : "Check URL"}
                  </Button>
                </div>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-400">{error}</motion.p>}
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-[#555]">Try these:</span>
                {["google.com", "github.com", "example-phishing.com", "suspicious-site.ru"].map((testUrl) => (
                  <Button key={testUrl} variant="outline" size="sm" onClick={() => { setUrl(testUrl); setError(""); setResult(null) }}
                    className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">
                    {testUrl}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <AnimatePresence>
          {result && <ResultCard result={result} />}
        </AnimatePresence>

        {!result && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
              <CardContent className="py-8 text-center">
                <Search className="w-12 h-12 text-[#333] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Ready to Check</h3>
                <p className="text-[#555]">
                  Enter a URL above to analyze its safety. We'll check domain reputation, age, SSL status, and more.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}