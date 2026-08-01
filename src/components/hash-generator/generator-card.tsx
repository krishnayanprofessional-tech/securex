"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Hash, Copy, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { generateHash, hashAlgorithms, HashAlgorithm } from "@/lib/hash-generator"
import { useToast } from "@/components/ui/use-toast"
import { addActivity } from "@/lib/activity-tracker"

export function GeneratorCard() {
  const [text, setText] = useState("")
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA-256")
  const [hmacKey, setHmacKey] = useState("")
  const [hash, setHash] = useState("")
  const [copied, setCopied] = useState(false)
  const [useHMAC, setUseHMAC] = useState(false)
  const { toast } = useToast()

  const updateHash = useCallback(async () => {
    if (text) {
      const result = await generateHash({ text, algorithm, hmacKey: useHMAC ? hmacKey : undefined })
      setHash(result)
    } else {
      setHash("")
    }
  }, [text, algorithm, hmacKey, useHMAC])

  useEffect(() => {
    const timer = setTimeout(() => { updateHash() }, 300)
    return () => clearTimeout(timer)
  }, [updateHash])

  const handleCopy = async () => {
    if (hash) {
      await navigator.clipboard.writeText(hash)
      setCopied(true)
      toast({ title: "Copied!", description: "Hash copied to clipboard" })
      addActivity("Hash copied", "Hash Generator", algorithm)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white"><Hash className="w-5 h-5 text-[#22c55e]" />Hash Generator</CardTitle>
        <CardDescription className="text-[#888]">Generate cryptographic hashes. All processing is done locally.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="text-[#aaa]">Algorithm</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {hashAlgorithms.map((algo) => (
              <Button key={algo.value} variant={algorithm === algo.value ? "default" : "outline"} size="sm"
                onClick={() => { setAlgorithm(algo.value); if (text) addActivity("Hash generated", "Hash Generator", algo.value) }}
                className={`flex flex-col items-center py-3 h-auto ${algorithm === algo.value ? "bg-[#22c55e] hover:bg-[#16a34a] text-black" : "border-[#222] text-[#888] hover:bg-[#111] hover:text-white"}`}>
                <span className="font-mono font-bold">{algo.label}</span>
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="hash-text" className="text-[#aaa]">Text to Hash</Label>
          <Textarea id="hash-text" placeholder="Enter text to generate hash..." value={text}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)}
            className="min-h-[100px] font-mono bg-[#111] border-[#222] text-white" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="use-hmac" checked={useHMAC} onChange={(e) => setUseHMAC(e.target.checked)} className="rounded border-[#333]" />
            <Label htmlFor="use-hmac" className="cursor-pointer text-[#aaa]">Use HMAC</Label>
          </div>
          {useHMAC && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              <Input placeholder="Enter secret key for HMAC..." value={hmacKey}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setHmacKey(e.target.value)}
                type="password" className="font-mono bg-[#111] border-[#222] text-white" />
            </motion.div>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-[#aaa]">Generated Hash</Label>
          <div className="relative">
            <div className="p-4 rounded-lg bg-[#111] font-mono text-sm break-all min-h-[50px] flex items-center text-[#22c55e]">
              {hash || <span className="text-[#555]">{text ? "Generating..." : "Enter text to generate hash"}</span>}
            </div>
            {hash && (
              <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={handleCopy}>
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Check className="h-4 w-4 text-[#22c55e]" />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Copy className="h-4 w-4 text-[#888]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}