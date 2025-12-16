import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AgendaPro - Sua agenda profissional online",
  description: "Sistema de agendamento profissional que conecta profissionais aos seus clientes. Organize horários, gerencie agendamentos online e simplifique sua agenda profissional.",
  keywords: ["agendamento online", "agenda profissional", "sistema de agendamento", "gestão de horários"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

