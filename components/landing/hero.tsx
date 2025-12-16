import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ui/section"
import { Calendar, Sparkles } from "lucide-react"
import { CalendarIllustration } from "@/components/ui/illustration"

export function Hero() {
  return (
    <Section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-card">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-6 animate-fade-in">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Acesso Antecipado</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 tracking-tight animate-fade-in-up">
                AgendaPro
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-light animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                Sua agenda profissional online
              </p>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                Conecte-se com seus clientes de forma simples e profissional. 
                Organize seus horários, gerencie agendamentos online e transforme 
                a forma como você trabalha.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <Button asChild size="lg" className="text-lg px-8 py-6 hover-glow">
                  <Link href="/cadastro">
                    Acesso antecipado com desconto
                  </Link>
                </Button>
              </div>
            </div>
            
            {/* Illustration */}
            <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-full blur-3xl"></div>
                <div className="relative text-primary/30">
                  <CalendarIllustration className="w-full h-auto max-w-md mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

