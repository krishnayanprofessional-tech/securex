# SecureX

A modern cybersecurity toolkit built with **Next.js 14** that provides a collection of security utilities through a clean, responsive interface.

All sensitive operations are performed locally in the browser whenever possible, ensuring that user data is not unnecessarily transmitted or stored.

**Live Demo:** https://securex-krishnayan.vercel.app

---

## Overview

SecureX brings together commonly used cybersecurity utilities into a single dashboard. The project focuses on usability, privacy, and performance while providing an intuitive interface for developers, students, and security enthusiasts.

## Features

### Password Strength Analyzer

- Real-time password analysis
- Entropy calculation
- Estimated password crack time
- Personalized security recommendations

### Password Generator

- Generate cryptographically secure passwords
- Adjustable length (8–128 characters)
- Support for uppercase, lowercase, numbers, and symbols
- Option to exclude ambiguous characters
- One-click copy to clipboard

### URL Safety Checker

- Analyze website URLs
- Trust score estimation
- Domain information
- Safety classification

### Security Headers Scanner

- Scan HTTP security headers
- Security grading (A–F)
- Identify missing headers
- Explanation of each security header

### SSL Certificate Inspector

- View SSL/TLS certificate details
- Certificate issuer
- Validity period
- Remaining certificate lifetime visualization

### Hash Generator

Supports:

- MD5
- SHA-1
- SHA-256
- SHA-512

Additional features:

- Optional HMAC generation
- Instant updates while typing

### Data Breach Checker

- Check whether an email address appears in known public breaches
- Display breach information
- Exposed data categories
- Breach severity

### JWT Decoder

- Decode JWT tokens locally
- Pretty-printed header and payload
- Signature verification
- Expiration validation

### Security Awareness Quiz

- Randomized quizzes
- Multiple cybersecurity topics
- Instant scoring
- Answer explanations
- Replay support

---

## Technology Stack

| Category | Technology |
|-----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Accessibility | Radix UI |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| State Management | React Hooks + localStorage |

---

## Project Structure

```text
securex/
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── ...
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Installation

### Prerequisites

- Node.js 18+
- npm 9+

### Clone the repository

```bash
git clone https://github.com/krishnayanprofessional-tech/securex.git
cd securex
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## Deployment

SecureX can be deployed directly to **Vercel** without additional configuration.

1. Push the project to GitHub
2. Import the repository into Vercel
3. Deploy

No environment variables are required.

---

## Privacy

SecureX is designed with privacy in mind.

Where possible, sensitive information such as passwords, JWTs, and generated hashes is processed entirely within the browser instead of being transmitted to a backend server.

Recent activity is stored only in the browser using `localStorage`.

---

## Dashboard Metrics

The dashboard provides several dynamic metrics, including:

- Security Score
- Scans Performed
- Threats Detected
- Recent Activity

These metrics are generated locally based on user interactions.

---

## Design

- Responsive layout
- Dark theme
- Collapsible sidebar
- Mobile-friendly navigation
- Accessible UI components
- Smooth animations

---

## Roadmap

Planned improvements include:

- Export scan results
- Additional security utilities
- More quiz questions
- Performance optimizations
- Progressive Web App (PWA) support
- Internationalization

---

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/my-feature
```

3. Commit your changes

```bash
git commit -m "Add my feature"
```

4. Push your branch

```bash
git push origin feature/my-feature
```

5. Open a Pull Request

---

## License

This project is licensed under the MIT License.

---

## Author

**Krishnayan**

Portfolio: https://krishnayan.netlify.app

GitHub: https://github.com/krishnayanprofessional-tech

---

If you find this project useful, consider giving it a ⭐ on GitHub.