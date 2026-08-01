"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Mail, Search, Loader2, Shield, AlertTriangle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { checkBreach, BreachResult } from "@/lib/data-breach"
import { BreachCard } from "@/components/data-breach/breach-card"
import { addActivity } from "@/lib/activity-tracker"

export default function DataBreachPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<BreachResult | null>(null)
  const [error, setError] = useState("")

  const handleCheck = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.trim()) { setError("Please enter an email address"); return }
    if (!emailRegex.test(email)) { setError("Please enter a valid email address"); return }
    setError("")
    setLoading(true)
    setResult(null)
    await new Promise(resolve => setTimeout(resolve, 2000))
    try {
      const breachResult = checkBreach(email)
      setResult(breachResult)
      addActivity("Breach check performed", "Data Breach", `${breachResult.totalBreaches} breaches found`)
    } catch (err) {
      setError("Failed to check breaches.")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === "Enter") handleCheck() }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">Data Breach Checker</h1>
          <p className="text-[#888] mt-2">Check if your email address has been compromised in known data breaches.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white"><Mail className="w-5 h-5 text-[#22c55e]" />Check Email</CardTitle>
              <CardDescription className="text-[#888]">Enter your email to see if it appears in any known breaches</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#aaa]">Email Address</Label>
                <div className="flex gap-2">
                  <Input id="email" type="email" placeholder="e.g., user@example.com" value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setEmail(e.target.value); setError("") }}
                    onKeyDown={handleKeyDown} className="flex-1 bg-[#111] border-[#222] text-white" />
                  <Button onClick={handleCheck} disabled={loading} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
                    {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Search className="h-4 w-4 mr-2" />}
                    {loading ? "Checking..." : "Check"}
                  </Button>
                </div>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-400">{error}</motion.p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-[#555]">Try these:</span>
                {[{ email: "user@example.com", label: "Multiple breaches" }, { email: "secure@email.com", label: "No breaches" }].map((t) => (
                  <Button key={t.email} variant="outline" size="sm" onClick={() => { setEmail(t.email); setError(""); setResult(null) }}
                    className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">{t.label}</Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {result.isPwned ? (
                <Card className="border-red-500/20 bg-red-500/5">
                  <CardContent className="py-6">
                    <div className="flex items-center gap-4">
                      <AlertTriangle className="w-8 h-8 text-red-400" />
                      <div>
                        <h2 className="text-xl font-bold text-red-400">Breaches Found!</h2>
                        <p className="text-[#888]"><strong>{result.email}</strong> appears in <strong>{result.totalBreaches}</strong> breach{result.totalBreaches !== 1 ? "es" : ""}.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardContent className="py-6">
                    <div className="flex items-center gap-4">
                      <Shield className="w-8 h-8 text-[#22c55e]" />
                      <div>
                        <h2 className="text-xl font-bold text-[#22c55e]">No Breaches Found!</h2>
                        <p className="text-[#888]"><strong>{result.email}</strong> was not found in any known breaches.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              {result.breaches.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white">Breach Details</h3>
                  {result.breaches.map((breach, index) => <BreachCard key={breach.name} breach={breach} index={index} />)}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!result && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
              <CardContent className="py-8 text-center">
                <Mail className="w-12 h-12 text-[#333] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Ready to Check</h3>
                <p className="text-[#555]">Enter your email above to check for data breaches.</p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}