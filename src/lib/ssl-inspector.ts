export interface SSLCertificate {
  domain: string
  issuer: string
  subject: string
  validFrom: string
  validTo: string
  daysUntilExpiry: number
  isValid: boolean
  serialNumber: string
  signatureAlgorithm: string
  publicKeyAlgorithm: string
  keySize: string
  alternativeNames: string[]
  remainingPercentage: number
}

// Mock SSL data for known domains
const mockSSLData: Record<string, Partial<SSLCertificate>> = {
  "google.com": {
    issuer: "Google Trust Services",
    subject: "*.google.com",
    validFrom: "2020-01-15",
    validTo: "2030-04-15",
    serialNumber: "AB:CD:EF:12:34:56:78:90",
    signatureAlgorithm: "SHA256withRSA",
    publicKeyAlgorithm: "RSA",
    keySize: "2048-bit",
    alternativeNames: ["google.com", "*.google.com", "*.google.co.in"]
  },
  "github.com": {
    issuer: "DigiCert TLS RSA SHA256 2020 CA1",
    subject: "github.com",
    validFrom: "2021-02-01",
    validTo: "2032-05-01",
    serialNumber: "0A:1B:2C:3D:4E:5F:6A:7B",
    signatureAlgorithm: "SHA256withRSA",
    publicKeyAlgorithm: "RSA",
    keySize: "2048-bit",
    alternativeNames: ["github.com", "*.github.com", "www.github.com"]
  },
  "expired-site.com": {
    issuer: "Let's Encrypt Authority X3",
    subject: "expired-site.com",
    validFrom: "2023-01-01",
    validTo: "2023-04-01",
    serialNumber: "DE:AD:BE:EF:00:00:00:01",
    signatureAlgorithm: "SHA256withRSA",
    publicKeyAlgorithm: "RSA",
    keySize: "2048-bit",
    alternativeNames: ["expired-site.com"]
  },
  "krishnayan.netlify.app": {
    issuer: "DigiCert TLS RSA SHA256 2020 CA1",
    subject: "krishnayan.netlify.app",
    validFrom: "2024-02-01",
    validTo: "2032-05-01",
    serialNumber: "0A:1B:2C:3D:4E:5F:6A:7B",
    signatureAlgorithm: "SHA256withRSA",
    publicKeyAlgorithm: "RSA",
    keySize: "2048-bit",
    alternativeNames: ["https://krishnayan.netlify.app"]
  },
}

// Hash function for consistent results
function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash)
}

export function inspectSSL(domain: string): SSLCertificate {
  const hash = hashString(domain)
  const now = new Date()

  // Check mock database first
  if (mockSSLData[domain]) {
    const data = mockSSLData[domain]
    
    // Parse dates properly
    const validFrom = new Date(data.validFrom!)
    const validTo = new Date(data.validTo!)
    
    // Calculate days
    const daysUntilExpiry = Math.ceil((validTo.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    const totalDays = Math.ceil((validTo.getTime() - validFrom.getTime()) / (1000 * 60 * 60 * 24))
    
    // Calculate remaining percentage based on total validity period
    const remainingPercentage = Math.max(0, Math.min(100, 
      Math.round((daysUntilExpiry / totalDays) * 100)
    ))

    return {
      domain,
      issuer: data.issuer || "Unknown CA",
      subject: data.subject || domain,
      validFrom: data.validFrom || "2024-01-01",
      validTo: data.validTo || "2025-01-01",
      daysUntilExpiry,
      isValid: daysUntilExpiry > 0,
      serialNumber: data.serialNumber || "XX:XX:XX:XX",
      signatureAlgorithm: data.signatureAlgorithm || "SHA256withRSA",
      publicKeyAlgorithm: data.publicKeyAlgorithm || "RSA",
      keySize: data.keySize || "2048-bit",
      alternativeNames: data.alternativeNames || [domain],
      remainingPercentage
    }
  }

  // Generate consistent mock data for unknown domains
  const validFromDate = new Date(now)
  validFromDate.setMonth(validFromDate.getMonth() - 6) // 6 months ago

  const validToDate = new Date(now)
  // Most domains get valid future dates
  const monthsToAdd = (hash % 12) + 3 // 3-15 months from now
  validToDate.setMonth(validToDate.getMonth() + monthsToAdd)

  // Small chance of expired cert (only for unknown domains, about 1 in 10)
  const isExpired = hash % 10 === 0
  if (isExpired) {
    validToDate.setMonth(validToDate.getMonth() - 8) // Expired
  }

  const daysUntilExpiry = Math.ceil((validToDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  const totalDays = Math.ceil((validToDate.getTime() - validFromDate.getTime()) / (1000 * 60 * 60 * 24))
  const remainingPercentage = Math.max(0, Math.min(100, 
    Math.round((Math.max(0, daysUntilExpiry) / totalDays) * 100)
  ))

  const issuers = [
    "DigiCert TLS RSA SHA256 2020 CA1",
    "Let's Encrypt Authority X3",
    "Sectigo RSA Domain Validation",
    "Cloudflare Inc ECC CA-3",
    "Amazon RSA 2048 M02"
  ]

  const keySizes = ["2048-bit", "4096-bit", "256-bit ECC", "384-bit ECC"]

  return {
    domain,
    issuer: issuers[hash % issuers.length],
    subject: domain,
    validFrom: validFromDate.toISOString().split("T")[0],
    validTo: validToDate.toISOString().split("T")[0],
    daysUntilExpiry,
    isValid: daysUntilExpiry > 0,
    serialNumber: Array.from({ length: 8 }, (_, i) => 
      (hash * (i + 1)).toString(16).padStart(2, "0").toUpperCase()
    ).join(":"),
    signatureAlgorithm: hash % 3 === 0 ? "SHA256withECDSA" : "SHA256withRSA",
    publicKeyAlgorithm: hash % 3 === 0 ? "ECDSA" : "RSA",
    keySize: keySizes[hash % keySizes.length],
    alternativeNames: [domain, `*.${domain}`, `www.${domain}`],
    remainingPercentage
  }
}

export function generateSSLReport(cert: SSLCertificate): string {
  return `
=================================
   SSL CERTIFICATE REPORT
=================================

Domain: ${cert.domain}
Issuer: ${cert.issuer}
Subject: ${cert.subject}

Validity Period:
  Valid From: ${cert.validFrom}
  Valid To:   ${cert.validTo}
  Status:     ${cert.isValid ? "VALID" : "EXPIRED"}
  Days Left:  ${cert.daysUntilExpiry} days

Certificate Details:
  Serial Number:      ${cert.serialNumber}
  Signature Algorithm: ${cert.signatureAlgorithm}
  Public Key:         ${cert.publicKeyAlgorithm}
  Key Size:           ${cert.keySize}

Subject Alternative Names:
${cert.alternativeNames.map(name => `  - ${name}`).join("\n")}

Remaining Validity: ${cert.remainingPercentage}%

=================================
Generated by SecureX
${new Date().toISOString()}
=================================
  `.trim()
}