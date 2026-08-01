"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileCode, Key, CheckCircle, XCircle, HelpCircle, Zap } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { decodeJWT, JWTDecoded, generateSampleJWT } from "@/lib/jwt-decoder"
import { JSONViewer } from "@/components/jwt-decoder/json-viewer"
import { Badge } from "@/components/ui/badge"
import { addActivity } from "@/lib/activity-tracker"

export default function JWTDecoderPage() {
  const [token, setToken] = useState("")
  const [secret, setSecret] = useState("")
  const [loading, setLoading] = useState(false)
  const [decoded, setDecoded] = useState<JWTDecoded | null>(null)
  const [error, setError] = useState("")

  const handleDecode = async () => {
    if (!token.trim()) { setError("Please enter a JWT token"); return }
    setError("")
    setLoading(true)
    setDecoded(null)
    await new Promise(resolve => setTimeout(resolve, 300))
    try {
      const result = await decodeJWT(token, secret || undefined)
      setDecoded(result)
      addActivity("JWT decoded", "JWT Decoder")
      if (result.error) setError(result.error)
    } catch (err: any) {
      setError(err.message || "Failed to decode JWT")
    } finally {
      setLoading(false)
    }
  }

  const handleLoadSample = () => {
    const sample = generateSampleJWT()
    setToken(sample)
    setSecret("your-secret-key")
    setError("")
    setDecoded(null)
  }

  const getSignatureStatus = () => {
    if (decoded?.isValid === null) return { icon: HelpCircle, color: "text-yellow-400", text: "Not Verified" }
    if (decoded?.isValid) return { icon: CheckCircle, color: "text-[#22c55e]", text: "Valid Signature" }
    return { icon: XCircle, color: "text-red-400", text: "Invalid Signature" }
  }

  const status = decoded ? getSignatureStatus() : null
  const StatusIcon = status?.icon

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white">JWT Decoder</h1>
          <p className="text-[#888] mt-2">Decode and analyze JSON Web Tokens locally in your browser.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white"><FileCode className="w-5 h-5 text-[#22c55e]" />JWT Input</CardTitle>
              <CardDescription className="text-[#888]">Paste your JWT token below</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="jwt-token" className="text-[#aaa]">JWT Token</Label>
                <Textarea id="jwt-token" placeholder="eyJhbGciOiJIUzI1NiIs..." value={token}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => { setToken(e.target.value); setError("") }}
                  className="min-h-[100px] font-mono text-sm bg-[#111] border-[#222] text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jwt-secret" className="text-[#aaa]">Secret Key (Optional)</Label>
                <div className="relative">
                  <Input id="jwt-secret" type="password" placeholder="Enter secret to verify..." value={secret}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSecret(e.target.value)}
                    className="font-mono pr-10 bg-[#111] border-[#222] text-white" />
                  <Key className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleDecode} disabled={loading} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
                  <FileCode className="w-4 h-4 mr-2" />{loading ? "Decoding..." : "Decode JWT"}
                </Button>
                <Button variant="outline" onClick={handleLoadSample} className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">
                  <Zap className="w-4 h-4 mr-2" />Load Sample
                </Button>
              </div>
              {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-400">{error}</motion.p>}
            </CardContent>
          </Card>
        </motion.div>

        <AnimatePresence>
          {decoded && !error && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {status && (
                <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
                  <CardContent className="py-4">
                    <div className="flex items-center gap-3">
                      {StatusIcon && <StatusIcon className={`w-6 h-6 ${status.color}`} />}
                      <div>
                        <p className={`font-semibold ${status.color}`}>{status.text}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
                  <CardContent className="py-3 text-center">
                    <Badge variant="secondary" className="mb-2 bg-blue-500/10 text-blue-400">HEADER</Badge>
                    <p className="text-sm text-[#888]">Algorithm & Type</p>
                    <p className="text-lg font-mono font-bold text-white mt-1">{decoded.header.alg || 'N/A'}</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
                  <CardContent className="py-3 text-center">
                    <Badge variant="secondary" className="mb-2 bg-green-500/10 text-[#22c55e]">PAYLOAD</Badge>
                    <p className="text-sm text-[#888]">Claims & Data</p>
                    <p className="text-lg font-mono font-bold text-white mt-1">{Object.keys(decoded.payload).length} claims</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
                  <CardContent className="py-3 text-center">
                    <Badge variant="secondary" className="mb-2 bg-purple-500/10 text-purple-400">SIGNATURE</Badge>
                    <p className="text-sm text-[#888]">Verification</p>
                    <p className="text-lg font-mono font-bold text-white mt-1">{decoded.signature ? decoded.signature.substring(0, 16) + '...' : 'N/A'}</p>
                  </CardContent>
                </Card>
              </div>

              <JSONViewer data={decoded.header} title="Header" color="text-blue-400" bgColor="bg-blue-500/5" borderColor="border-blue-500/20" />
              <JSONViewer data={decoded.payload} title="Payload" color="text-[#22c55e]" bgColor="bg-green-500/5" borderColor="border-green-500/20" />
            </motion.div>
          )}
        </AnimatePresence>

        {!decoded && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
              <CardContent className="py-8 text-center">
                <FileCode className="w-12 h-12 text-[#333] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Ready to Decode</h3>
                <p className="text-[#555]">Paste a JWT token above or load the sample.</p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}