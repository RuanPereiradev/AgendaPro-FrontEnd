import { Section } from "@/components/ui/section"
import { CheckCircle2, Clock, PhoneOff, Calendar, Bell, Zap, TrendingUp, BarChart3 } from "lucide-react"

const benefits = [
  {
    text: "Agendamentos 24/7, mesmo quando você não está disponível",
    icon: Clock,
    color: "text-blue-400",
  },
  {
    text: "Redução de ligações e mensagens desnecessárias",
    icon: PhoneOff,
    color: "text-green-400",
  },
  {
    text: "Organização automática da sua agenda",
    icon: Calendar,
    color: "text-purple-400",
  },
  {
    text: "Notificações em tempo real de novos agendamentos",
    icon: Bell,
    color: "text-yellow-400",
  },
  {
    text: "Interface simples e intuitiva para você e seus clientes",
    icon: Zap,
    color: "text-pink-400",
  },
  {
    text: "Economia de tempo e aumento de produtividade",
    icon: TrendingUp,
    color: "text-cyan-400",
  },
  {
    text: "Profissionalismo e credibilidade para seu negócio",
    icon: CheckCircle2,
    color: "text-emerald-400",
  },
  {
    text: "Relatórios e análises dos seus agendamentos",
    icon: BarChart3,
    color: "text-orange-400",
  },
]

export function Benefits() {
  return (
    <Section className="bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Benefícios
            </h2>
            <p className="text-lg text-muted-foreground">
              Descubra como o AgendaPro pode transformar sua rotina profissional
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-card/30 border border-border/50 hover:bg-card/50 hover:border-primary/30 hover-lift transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="p-2 rounded-lg bg-background/50 group-hover:bg-primary/10 transition-colors">
                    <Icon className={`w-5 h-5 ${benefit.color} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <p className="text-foreground text-base group-hover:text-primary transition-colors flex-1">
                    {benefit.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}

