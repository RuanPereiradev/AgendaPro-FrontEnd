import { Section } from "@/components/ui/section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Scissors, Briefcase, GraduationCap } from "lucide-react"

const professionals = [
  {
    icon: Stethoscope,
    title: "Profissionais de Saúde",
    description: "Médicos, dentistas, fisioterapeutas e outros profissionais da área de saúde.",
    color: "from-red-500/20 to-red-600/20",
    iconColor: "text-red-400",
  },
  {
    icon: Scissors,
    title: "Beleza e Estética",
    description: "Cabeleireiros, esteticistas, barbeiros e profissionais de beleza.",
    color: "from-pink-500/20 to-pink-600/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Briefcase,
    title: "Consultores e Coachs",
    description: "Consultores empresariais, coaches pessoais e profissionais de desenvolvimento.",
    color: "from-amber-500/20 to-amber-600/20",
    iconColor: "text-amber-400",
  },
  {
    icon: GraduationCap,
    title: "Educadores",
    description: "Professores particulares, tutores e profissionais de ensino.",
    color: "from-indigo-500/20 to-indigo-600/20",
    iconColor: "text-indigo-400",
  },
]

export function ForWhom() {
  return (
    <Section className="bg-background/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Para quem é
          </h2>
          <p className="text-lg text-muted-foreground">
            O AgendaPro é ideal para profissionais que precisam organizar e gerenciar agendamentos
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {professionals.map((prof, index) => {
            const Icon = prof.icon
            return (
              <Card 
                key={index} 
                className="border-border/50 hover-lift hover-glow bg-card/50 backdrop-blur-sm group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${prof.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${prof.iconColor} group-hover:rotate-12 transition-transform duration-300`} />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {prof.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {prof.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

