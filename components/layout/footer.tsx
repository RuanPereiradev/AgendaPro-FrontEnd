import Link from "next/link"
import { Calendar } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="w-4 h-4" />
            <span>© {new Date().getFullYear()} AgendaPro. Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
              Termos de Uso
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
              Política de Privacidade
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
              Contato
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

