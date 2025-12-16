import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-foreground flex items-center gap-2 hover:text-primary transition-colors group">
            <Calendar className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
            <span>AgendaPro</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#como-funciona" className="text-muted-foreground hover:text-foreground transition-colors relative group">
              Como funciona
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="#para-quem" className="text-muted-foreground hover:text-foreground transition-colors relative group">
              Para quem é
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="#beneficios" className="text-muted-foreground hover:text-foreground transition-colors relative group">
              Benefícios
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>
          <Button asChild variant="outline" className="hidden md:inline-flex hover-glow">
            <Link href="/cadastro">Acesso antecipado</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

