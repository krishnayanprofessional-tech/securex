"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Globe, Search, Loader2, Shield } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { scanHeaders, SecurityHeadersResult } from "@/lib/security-headers"
import { GradeBadge } from "@/components/security-headers/grade-badge"
import { HeadersTable } from "@/components/security-headers/headers-table"
import { addActivity } from "@/lib/activity-tracker"

export default function SecurityHeadersPage() {
  const [domain, setDomain] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SecurityHeadersResult | null>(null)
  const [error, setError] = useState("")

  const handleScan = async () => {
    if (!domain.trim()) { setError("Please enter a domain name"); return }
    setError("")
    setLoading(true)
    setResult(null)
    await new Promise(resolve => setTimeout(resolve, 1500))
    try {
      const scanResult = scanHeaders(domain)
      setResult(scanResult)
      addActivity("Security headers scanned", "Security Headers", `Grade: ${scanResult.grade}`)
    } catch (err) {
      setError("Failed to scan headers. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === "Enter") handleScan() }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">Security Headers Scanner</h1>
          <p className="text-[#888] mt-2">Scan a domain for security headers and get recommendations.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Globe className="w-5 h-5 text-[#22c55e]" />
                Scan Domain
              </CardTitle>
              <CardDescription className="text-[#888]">Enter a domain name to check its security headers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="domain" className="text-[#aaa]">Domain Name</Label>
                <div className="flex gap-2">
                  <Input id="domain" placeholder="e.g., google.com" value={domain}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setDomain(e.target.value); setError("") }}
                    onKeyDown={handleKeyDown} className="flex-1 bg-[#111] border-[#222] text-white" />
                  <Button onClick={handleScan} disabled={loading} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
                    {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                    {loading ? "Scanning..." : "Scan"}
                  </Button>
                </div>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-400">{error}</motion.p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-[#555]">Try these:</span>
                {["google.com", "github.com", "example-phishing.com"].map((d) => (
                  <Button key={d} variant="outline" size="sm" onClick={() => { setDomain(d); setError(""); setResult(null) }}
                    className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">{d}</Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-white"><Shield className="w-5 h-5 text-[#22c55e]" />{result.domain}</CardTitle>
                      <CardDescription className="text-[#888]">Security Headers Analysis</CardDescription>
                    </div>
                    <GradeBadge grade={result.grade} score={result.score} />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-[#888]">{result.summary}</p>
                </CardContent>
              </Card>
              <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
                <CardHeader>
                  <CardTitle className="text-white">Header Details</CardTitle>
                  <CardDescription className="text-[#888]">Complete list of security headers and their status</CardDescription>
                </CardHeader>
                <CardContent><HeadersTable headers={result.headers} /></CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {!result && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
              <CardContent className="py-8 text-center">
                <Globe className="w-12 h-12 text-[#333] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Ready to Scan</h3>
                <p className="text-[#555]">Enter a domain name above to scan its security headers.</p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}