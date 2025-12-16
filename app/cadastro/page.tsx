"use client"

import { useState, FormEvent } from "react"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, AlertCircle, User, Mail, Briefcase, Sparkles, Gift, HeadphonesIcon, Bell, Rocket } from "lucide-react"

interface FormData {
  name: string
  email: string
  profession: string
}

interface FormErrors {
  name?: string
  email?: string
  profession?: string
}

export default function CadastroPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    profession: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Nome deve ter pelo menos 2 caracteres"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email é obrigatório"
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email inválido"
    }

    if (!formData.profession.trim()) {
      newErrors.profession = "Profissão é obrigatória"
    } else if (formData.profession.trim().length < 2) {
      newErrors.profession = "Profissão deve ter pelo menos 2 caracteres"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulação de envio - aqui você integraria com a API
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      
      // TODO: Integrar com API do back-end
      // const response = await fetch('/api/cadastro', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // })
      
      setIsSuccess(true)
      setFormData({ name: "", email: "", profession: "" })
    } catch (error) {
      console.error("Erro ao enviar formulário:", error)
      setErrors({ email: "Erro ao enviar. Tente novamente." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Limpa erro do campo quando o usuário começa a digitar
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_50%)]"></div>
          <Card className="w-full max-w-md border-border/50 bg-card/50 backdrop-blur-sm relative z-10 animate-fade-in-up">
            <CardHeader className="text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <CardTitle className="text-2xl text-foreground">Cadastro realizado com sucesso!</CardTitle>
              <CardDescription className="text-base mt-2 text-muted-foreground">
                Em breve você receberá um email com mais informações sobre o acesso antecipado e o desconto especial.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild className="w-full hover-glow">
                <Link href="/">Voltar para a página inicial</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_50%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Acesso Antecipado</span>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Garanta seu desconto especial
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Seja um dos primeiros a transformar sua gestão de agendamentos com acesso antecipado e desconto exclusivo para early adopters.
              </p>
            </div>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover-glow animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <CardTitle className="text-2xl text-foreground flex items-center gap-2">
                  <User className="w-6 h-6 text-primary" />
                  Preencha seus dados
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Preencha o formulário abaixo e garanta seu desconto especial
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Nome completo <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}
                    />
                    {errors.name && (
                      <div className="flex items-center gap-2 text-sm text-red-400 animate-fade-in">
                        <AlertCircle className="w-4 h-4" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}
                    />
                    {errors.email && (
                      <div className="flex items-center gap-2 text-sm text-red-400 animate-fade-in">
                        <AlertCircle className="w-4 h-4" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="profession" className="text-foreground flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      Profissão <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="profession"
                      type="text"
                      placeholder="Ex: Médico, Dentista, Cabeleireiro..."
                      value={formData.profession}
                      onChange={(e) => handleChange("profession", e.target.value)}
                      className={errors.profession ? "border-red-500 focus-visible:ring-red-500" : ""}
                    />
                    {errors.profession && (
                      <div className="flex items-center gap-2 text-sm text-red-400 animate-fade-in">
                        <AlertCircle className="w-4 h-4" />
                        <span>{errors.profession}</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-lg p-5 hover:border-primary/30 transition-all duration-300">
                    <p className="text-sm text-foreground font-semibold mb-3 flex items-center gap-2">
                      <Gift className="w-5 h-5 text-primary" />
                      O que você recebe:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li className="flex items-start gap-2">
                        <Rocket className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Acesso antecipado ao AgendaPro</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Gift className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Desconto especial para early adopters</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <HeadphonesIcon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Suporte prioritário</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Bell className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Atualizações exclusivas sobre o lançamento</span>
                      </li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full hover-glow"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin">⏳</span>
                        Enviando...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Garantir acesso antecipado
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

