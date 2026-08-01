import { Shield } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a] flex-shrink-0">
      <div className="px-6 py-3">
        <div className="flex flex-col items-center justify-center gap-1 text-center">
          <div className="flex items-center gap-1.5 text-[11px] text-[#555]">
            <Shield className="w-3 h-3 text-[#22c55e]" />
            <span>&copy; {new Date().getFullYear()} SecureX. All rights reserved.</span>
          </div>
          
          <p className="text-[11px] text-[#555]">
            Programmed by{" "}
            <a 
              href="https://krishnayan.netlify.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#22c55e] hover:text-[#16a34a] transition-colors"
            >
              Krishnayan
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}