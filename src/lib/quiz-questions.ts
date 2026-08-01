export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  category: string
}

const questionBank: QuizQuestion[] = [
  {
    id: 1,
    question: "What is a common sign of a phishing email?",
    options: ["It comes from a known contact", "It creates urgency and asks you to click a link immediately", "It has proper grammar and spelling", "It addresses you by your full name"],
    correctAnswer: 1,
    explanation: "Phishing emails often create a false sense of urgency to pressure victims into clicking malicious links without thinking.",
    category: "Social Engineering"
  },
  {
    id: 2,
    question: "Which protocol ensures encrypted communication between a browser and a website?",
    options: ["HTTP", "FTP", "HTTPS (TLS/SSL)", "SMTP"],
    correctAnswer: 2,
    explanation: "HTTPS uses TLS/SSL to encrypt data between your browser and the web server.",
    category: "Network Security"
  },
  {
    id: 3,
    question: "What does Two-Factor Authentication (2FA) add to your login process?",
    options: ["A second password", "A second verification step like a phone code", "A backup email", "A security question"],
    correctAnswer: 1,
    explanation: "2FA requires something you have (like a phone) in addition to your password.",
    category: "Authentication"
  },
  {
    id: 4,
    question: "What is a Brute Force attack?",
    options: ["Breaking into a data center", "Trying every possible password combination", "Sending a virus via email", "Stealing browser cookies"],
    correctAnswer: 1,
    explanation: "A brute force attack systematically tries all possible password combinations.",
    category: "Attacks"
  },
  {
    id: 5,
    question: "What is the purpose of a firewall?",
    options: ["Speed up internet", "Filter network traffic based on security rules", "Store backups", "Encrypt files"],
    correctAnswer: 1,
    explanation: "A firewall acts as a barrier between trusted and untrusted networks.",
    category: "Network Security"
  },
  {
    id: 6,
    question: "What should you do if you've used the same password on multiple sites?",
    options: ["Keep using it", "Change each site to a unique strong password", "Add '1' at the end", "Delete all accounts"],
    correctAnswer: 1,
    explanation: "Unique passwords prevent one breach from compromising all your accounts.",
    category: "Password Security"
  },
  {
    id: 7,
    question: "What is social engineering in cybersecurity?",
    options: ["Building social platforms", "Manipulating people into revealing confidential info", "Engineering device connections", "Creating fake profiles"],
    correctAnswer: 1,
    explanation: "Social engineering exploits human psychology rather than technical flaws.",
    category: "Social Engineering"
  },
  {
    id: 8,
    question: "What does end-to-end encryption mean?",
    options: ["Only sender encrypted", "Only receiver encrypted", "Encrypted on sender, only decrypted on receiver", "ISP encrypts data"],
    correctAnswer: 2,
    explanation: "Even the service provider cannot read end-to-end encrypted messages.",
    category: "Encryption"
  },
  {
    id: 9,
    question: "Which is NOT a good cybersecurity practice?",
    options: ["Keeping software updated", "Using public Wi-Fi without VPN for banking", "Enabling 2FA", "Regular backups"],
    correctAnswer: 1,
    explanation: "Public Wi-Fi is often unencrypted. Always use a VPN for sensitive transactions.",
    category: "Best Practices"
  },
  {
    id: 10,
    question: "What is a zero-day exploit?",
    options: ["Fixed in zero days", "Exploits vulnerability before vendor patch", "Happens at midnight", "Zero impact attack"],
    correctAnswer: 1,
    explanation: "Zero-day exploits target unknown vulnerabilities with no available patch.",
    category: "Vulnerabilities"
  },
  {
    id: 11,
    question: "What is ransomware?",
    options: ["Software that speeds up PC", "Malware that encrypts files for ransom", "Antivirus software", "File compression tool"],
    correctAnswer: 1,
    explanation: "Ransomware encrypts your files and demands payment for the decryption key.",
    category: "Malware"
  },
  {
    id: 12,
    question: "What does VPN stand for?",
    options: ["Very Private Network", "Virtual Private Network", "Verified Personal Node", "Virtual Protection Net"],
    correctAnswer: 1,
    explanation: "A VPN creates an encrypted tunnel for secure communication over public networks.",
    category: "Network Security"
  },
  {
    id: 13,
    question: "What is the best defense against ransomware?",
    options: ["Paying the ransom", "Regular offline backups", "Installing more antivirus", "Using a faster computer"],
    correctAnswer: 1,
    explanation: "Regular backups ensure you can restore files without paying ransom.",
    category: "Malware"
  },
  {
    id: 14,
    question: "What is a DDoS attack?",
    options: ["Stealing data", "Overwhelming a server with traffic", "Encrypting files", "Phishing emails"],
    correctAnswer: 1,
    explanation: "DDoS floods a server with traffic from multiple sources to make it unavailable.",
    category: "Attacks"
  },
  {
    id: 15,
    question: "What makes a password strong?",
    options: ["Using your birthday", "Length, complexity, and uniqueness", "Using 'password123'", "Your pet's name"],
    correctAnswer: 1,
    explanation: "Strong passwords are long, use mixed characters, and are unique per account.",
    category: "Password Security"
  },
  {
    id: 16,
    question: "What is SQL injection?",
    options: ["Injecting medicine", "Inserting malicious SQL code into a query", "A type of vaccine", "Network monitoring"],
    correctAnswer: 1,
    explanation: "SQL injection exploits vulnerable input fields to manipulate database queries.",
    category: "Attacks"
  },
  {
    id: 17,
    question: "What should you do with suspicious email attachments?",
    options: ["Open immediately", "Delete or report without opening", "Forward to colleagues", "Reply asking about it"],
    correctAnswer: 1,
    explanation: "Never open suspicious attachments. Report them to IT security.",
    category: "Email Security"
  },
  {
    id: 18,
    question: "What is the 'principle of least privilege'?",
    options: ["Everyone is admin", "Users get minimum access needed", "Only managers have access", "All users same permissions"],
    correctAnswer: 1,
    explanation: "Users should only have the minimum access necessary to perform their job.",
    category: "Access Control"
  },
  {
    id: 19,
    question: "What is a man-in-the-middle attack?",
    options: ["Physical theft", "Intercepting communication between two parties", "Middle management hack", "Server downtime"],
    correctAnswer: 1,
    explanation: "Attackers secretly relay and possibly alter communication between two parties.",
    category: "Attacks"
  },
  {
    id: 20,
    question: "How often should you update your software?",
    options: ["Never", "As soon as updates are available", "Once a year", "Only major versions"],
    correctAnswer: 1,
    explanation: "Install updates promptly as they often patch critical security vulnerabilities.",
    category: "Best Practices"
  },
  {
    id: 21,
    question: "What is multi-factor authentication (MFA)?",
    options: ["Multiple passwords", "Two or more verification methods", "Multiple accounts", "Password manager"],
    correctAnswer: 1,
    explanation: "MFA requires multiple forms of verification before granting access.",
    category: "Authentication"
  },
  {
    id: 22,
    question: "What is a botnet?",
    options: ["Robot network for good", "Network of infected computers controlled remotely", "Bot chat group", "Internet speed booster"],
    correctAnswer: 1,
    explanation: "Botnets are networks of compromised devices used for malicious purposes like DDoS.",
    category: "Malware"
  },
  {
    id: 23,
    question: "What does SSL stand for?",
    options: ["Secure Socket Layer", "Safe Server Link", "System Security Lock", "Simple Safe Login"],
    correctAnswer: 0,
    explanation: "SSL (Secure Socket Layer) is the predecessor to TLS, both encrypt web traffic.",
    category: "Encryption"
  },
  {
    id: 24,
    question: "What is the safest way to store passwords?",
    options: ["Text file on desktop", "Password manager with master password", "Sticky note on monitor", "Same password everywhere"],
    correctAnswer: 1,
    explanation: "Password managers encrypt and store all your passwords behind one strong master password.",
    category: "Password Security"
  },
  {
    id: 25,
    question: "What is a honeypot in cybersecurity?",
    options: ["Sweet treat for hackers", "Decoy system to detect attacks", "Password storage", "Encryption method"],
    correctAnswer: 1,
    explanation: "A honeypot is a decoy designed to lure attackers and study their methods.",
    category: "Defense"
  }
]

export function getRandomQuestions(count: number = 10): QuizQuestion[] {
  const shuffled = [...questionBank].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export const quizQuestions = getRandomQuestions(10)