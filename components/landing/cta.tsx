import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { Sparkles, ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <Section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-card border-t border-border">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 animate-pulse">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-sm text-muted-foreground uppercase tracking-wider">Oportunidade Limitada</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground animate-fade-in-up">
            Pronto para transformar sua agenda?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Junte-se aos primeiros profissionais e garanta seu acesso antecipado com desconto especial.
          </p>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Button asChild size="lg" variant="default" className="text-lg px-8 py-6 hover-glow group">
              <Link href="/cadastro" className="flex items-center gap-2">
                Garantir acesso antecipado
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}

