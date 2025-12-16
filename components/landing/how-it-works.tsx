import { Section } from "@/components/ui/section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Users, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    title: "Configure sua agenda",
    description: "Defina seus horários disponíveis, dias de trabalho e períodos de atendimento de forma simples e intuitiva.",
    color: "from-blue-500/20 to-blue-600/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Users,
    title: "Compartilhe com clientes",
    description: "Seus clientes acessam sua agenda online e escolhem o melhor horário para agendar, sem necessidade de ligações ou mensagens.",
    color: "from-purple-500/20 to-purple-600/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Clock,
    title: "Gerencie seus agendamentos",
    description: "Receba notificações, confirme ou cancele agendamentos e mantenha tudo organizado em um só lugar.",
    color: "from-green-500/20 to-green-600/20",
    iconColor: "text-green-400",
  },
]

export function HowItWorks() {
  return (
    <Section className="bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Como funciona
          </h2>
          <p className="text-lg text-muted-foreground">
            Três passos simples para transformar sua gestão de agendamentos
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card 
                key={index} 
                className="border-border/50 hover-lift hover-glow bg-card/50 backdrop-blur-sm group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${step.iconColor} group-hover:rotate-6 transition-transform duration-300`} />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {step.description}
                  </CardDescription>
                  <div className="mt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-sm font-medium">Saiba mais</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

