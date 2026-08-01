"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Lock, Search, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { inspectSSL, SSLCertificate } from "@/lib/ssl-inspector"
import { CertificateInfo } from "@/components/ssl-inspector/certificate-info"
import { addActivity } from "@/lib/activity-tracker"

export default function SSLInspectorPage() {
  const [domain, setDomain] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SSLCertificate | null>(null)
  const [error, setError] = useState("")

  const handleInspect = async () => {
    if (!domain.trim()) { setError("Please enter a domain name"); return }
    setError("")
    setLoading(true)
    setResult(null)
    await new Promise(resolve => setTimeout(resolve, 1500))
    try {
      const sslData = inspectSSL(domain)
      setResult(sslData)
      addActivity("SSL certificate inspected", "SSL Inspector", `${sslData.daysUntilExpiry} days remaining`)
    } catch (err) {
      setError("Failed to inspect SSL certificate.")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === "Enter") handleInspect() }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">SSL Certificate Inspector</h1>
          <p className="text-[#888] mt-2">Inspect SSL/TLS certificates for any domain.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white"><Lock className="w-5 h-5 text-[#22c55e]" />Inspect Certificate</CardTitle>
              <CardDescription className="text-[#888]">Enter a domain name to inspect its SSL/TLS certificate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ssl-domain" className="text-[#aaa]">Domain Name</Label>
                <div className="flex gap-2">
                  <Input id="ssl-domain" placeholder="e.g., google.com" value={domain}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setDomain(e.target.value); setError("") }}
                    onKeyDown={handleKeyDown} className="flex-1 bg-[#111] border-[#222] text-white" />
                  <Button onClick={handleInspect} disabled={loading} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
                    {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                    {loading ? "Inspecting..." : "Inspect"}
                  </Button>
                </div>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-400">{error}</motion.p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-[#555]">Try these:</span>
                {["google.com", "github.com", "expired-site.com"].map((d) => (
                  <Button key={d} variant="outline" size="sm" onClick={() => { setDomain(d); setError(""); setResult(null) }}
                    className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">{d}</Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <AnimatePresence>{result && <CertificateInfo cert={result} />}</AnimatePresence>

        {!result && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
              <CardContent className="py-8 text-center">
                <Lock className="w-12 h-12 text-[#333] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Ready to Inspect</h3>
                <p className="text-[#555]">Enter a domain name above to inspect its SSL/TLS certificate.</p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}