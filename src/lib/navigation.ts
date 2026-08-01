import { 
  Shield, 
  Key, 
  Link, 
  Globe, 
  Lock, 
  Hash, 
  Mail, 
  FileCode, 
  HelpCircle,
  Home
} from "lucide-react"

export interface NavItem {
  title: string
  href: string
  icon: any
  description?: string
}

export const navigationItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: Home,
    description: "Overview and summary"
  },
  {
    title: "Password Strength",
    href: "/password-strength",
    icon: Shield,
    description: "Analyze password security"
  },
  {
    title: "Password Generator",
    href: "/password-generator",
    icon: Key,
    description: "Generate secure passwords"
  },
  {
    title: "URL Safety",
    href: "/url-safety",
    icon: Link,
    description: "Check URL reputation"
  },
  {
    title: "Security Headers",
    href: "/security-headers",
    icon: Globe,
    description: "Scan HTTP headers"
  },
  {
    title: "SSL Inspector",
    href: "/ssl-inspector",
    icon: Lock,
    description: "Check certificates"
  },
  {
    title: "Hash Generator",
    href: "/hash-generator",
    icon: Hash,
    description: "Generate hashes"
  },
  {
    title: "Data Breach",
    href: "/data-breach",
    icon: Mail,
    description: "Check email breaches"
  },
  {
    title: "JWT Decoder",
    href: "/jwt-decoder",
    icon: FileCode,
    description: "Decode JWT tokens"
  },
  {
    title: "Security Quiz",
    href: "/security-quiz",
    icon: HelpCircle,
    description: "Test your knowledge"
  }
]