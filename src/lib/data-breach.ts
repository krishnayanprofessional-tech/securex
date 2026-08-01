export interface Breach {
  name: string
  domain: string
  breachDate: string
  addedDate: string
  description: string
  dataClasses: string[]
  pwnCount: number
  logoPath: string
  severity: "critical" | "high" | "medium" | "low"
}

export interface BreachResult {
  email: string
  breaches: Breach[]
  totalBreaches: number
  isPwned: boolean
  lastChecked: string
}

// Mock breach database
const mockBreaches: Breach[] = [
  {
    name: "Adobe",
    domain: "adobe.com",
    breachDate: "2013-10-04",
    addedDate: "2013-12-04",
    description: "In October 2013, 153 million Adobe accounts were breached with each containing an internal ID, username, email, encrypted password and a password hint in plain text.",
    dataClasses: ["Email addresses", "Password hints", "Passwords", "Usernames"],
    pwnCount: 152445165,
    logoPath: "adobe.png",
    severity: "high"
  },
  {
    name: "LinkedIn",
    domain: "linkedin.com",
    breachDate: "2012-05-05",
    addedDate: "2012-05-05",
    description: "In May 2016, LinkedIn had 164 million email addresses and passwords exposed. The passwords were stored as SHA-1 hashes without salt.",
    dataClasses: ["Email addresses", "Passwords"],
    pwnCount: 164611595,
    logoPath: "linkedin.png",
    severity: "critical"
  },
  {
    name: "Canva",
    domain: "canva.com",
    breachDate: "2019-05-24",
    addedDate: "2019-05-24",
    description: "In May 2019, 137 million user accounts from Canva were breached. The data included names, usernames, email addresses, and password hashes.",
    dataClasses: ["Email addresses", "Names", "Passwords", "Usernames", "Geographic locations"],
    pwnCount: 137272116,
    logoPath: "canva.png",
    severity: "high"
  },
  {
    name: "Dropbox",
    domain: "dropbox.com",
    breachDate: "2012-07-01",
    addedDate: "2016-08-31",
    description: "In 2012, Dropbox suffered a data breach which exposed the email addresses and salted hashes of passwords of 68 million users.",
    dataClasses: ["Email addresses", "Passwords"],
    pwnCount: 68648009,
    logoPath: "dropbox.png",
    severity: "high"
  },
  {
    name: "MySpace",
    domain: "myspace.com",
    breachDate: "2008-07-01",
    addedDate: "2016-05-31",
    description: "In approximately 2008, MySpace suffered a data breach that exposed almost 360 million accounts with email addresses, usernames and weakly hashed passwords.",
    dataClasses: ["Email addresses", "Passwords", "Usernames"],
    pwnCount: 359420698,
    logoPath: "myspace.png",
    severity: "medium"
  },
  {
    name: "Collection #1",
    domain: "unknown",
    breachDate: "2019-01-07",
    addedDate: "2019-01-17",
    description: "Collection #1 was a set of email addresses and passwords from various sources totaling 773 million unique email addresses.",
    dataClasses: ["Email addresses", "Passwords"],
    pwnCount: 772904991,
    logoPath: "collection1.png",
    severity: "critical"
  }
]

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

export function checkBreach(email: string): BreachResult {
  const hash = hashString(email.toLowerCase().trim())
  
  // Some well-known emails always return breaches for demo
  const demoEmails: Record<string, Breach[]> = {
    "user@example.com": [mockBreaches[0], mockBreaches[1], mockBreaches[2]],
    "admin@test.com": [mockBreaches[3], mockBreaches[4]],
    "john@domain.com": [mockBreaches[0]],
    "secure@email.com": [] // No breaches
  }

  const normalizedEmail = email.toLowerCase().trim()
  
  if (demoEmails[normalizedEmail] !== undefined) {
    const breaches = demoEmails[normalizedEmail]
    return {
      email: normalizedEmail,
      breaches,
      totalBreaches: breaches.length,
      isPwned: breaches.length > 0,
      lastChecked: new Date().toISOString()
    }
  }

  // For other emails, generate consistent results based on hash
  const breachCount = hash % 100 === 0 ? (hash % 3) + 1 : 0
  const selectedBreaches: Breach[] = []
  
  if (breachCount > 0) {
    const usedIndices = new Set<number>()
    for (let i = 0; i < breachCount; i++) {
      const index = (hash + i * 7) % mockBreaches.length
      if (!usedIndices.has(index)) {
        selectedBreaches.push(mockBreaches[index])
        usedIndices.add(index)
      }
    }
  }

  return {
    email: normalizedEmail,
    breaches: selectedBreaches,
    totalBreaches: selectedBreaches.length,
    isPwned: selectedBreaches.length > 0,
    lastChecked: new Date().toISOString()
  }
}