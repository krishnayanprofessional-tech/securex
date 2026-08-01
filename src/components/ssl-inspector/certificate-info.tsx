"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Calendar, 
  Shield, 
  Key, 
  Hash,
  Download
} from "lucide-react"
import { SSLCertificate, generateSSLReport } from "@/lib/ssl-inspector"
import { DonutChart } from "./donut-chart"

interface CertificateInfoProps {
  cert: SSLCertificate
}

export function CertificateInfo({ cert }: CertificateInfoProps) {
  const handleDownload = () => {
    const report = generateSSLReport(cert)
    const blob = new Blob([report], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ssl-report-${cert.domain}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Status Banner */}
      <Card className={cert.isValid ? "bg-[#0a0a0a] border-green-500/20" : "bg-[#0a0a0a] border-red-500/20"}>
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {cert.isValid ? (
                <CheckCircle className="w-8 h-8 text-[#22c55e]" />
              ) : (
                <XCircle className="w-8 h-8 text-red-400" />
              )}
              <div>
                <h2 className="text-xl font-bold text-white">{cert.domain}</h2>
                <p className="text-[#888]">
                  {cert.isValid
                    ? `Certificate is valid for ${cert.daysUntilExpiry} more days`
                    : "Certificate has expired!"
                  }
                </p>
              </div>
            </div>
            <Button onClick={handleDownload} variant="outline" size="sm" className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Donut Chart */}
        <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
          <CardHeader>
            <CardTitle className="text-lg text-white">Validity Period</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              remainingPercentage={cert.remainingPercentage}
              daysUntilExpiry={cert.daysUntilExpiry}
            />
            <div className="flex justify-center gap-8 mt-4">
              <div className="text-center">
                <div className="flex items-center gap-1 text-[#888] mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs">Valid From</span>
                </div>
                <span className="font-mono text-sm text-white">{cert.validFrom}</span>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-1 text-[#888] mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs">Valid To</span>
                </div>
                <span className="font-mono text-sm text-white">{cert.validTo}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certificate Details */}
        <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
          <CardHeader>
            <CardTitle className="text-lg text-white">Certificate Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-[#888] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-[#888]">Issuer</div>
                  <div className="text-sm font-medium text-white break-words">{cert.issuer}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Key className="w-4 h-4 text-[#888] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-[#888]">Public Key</div>
                  <div className="text-sm font-medium text-white break-words">{cert.publicKeyAlgorithm} ({cert.keySize})</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Hash className="w-4 h-4 text-[#888] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-[#888]">Serial Number</div>
                  <div className="text-sm font-mono text-white break-all">{cert.serialNumber}</div>
                </div>
              </div>
              <div>
                <Badge variant="outline" className="border-[#222] text-[#888]">{cert.signatureAlgorithm}</Badge>
              </div>
            </div>

            {/* Alternative Names */}
            <div>
              <div className="text-xs text-[#888] mb-2">Subject Alternative Names</div>
              <div className="flex flex-wrap gap-1">
                {cert.alternativeNames.map((name, index) => (
                  <Badge key={index} variant="secondary" className="text-xs bg-[#111] text-[#888]">
                    {name}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}