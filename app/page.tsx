import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { ForWhom } from "@/components/landing/for-whom"
import { Benefits } from "@/components/landing/benefits"
import { CTA } from "@/components/landing/cta"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <div id="como-funciona">
          <HowItWorks />
        </div>
        <div id="para-quem">
          <ForWhom />
        </div>
        <div id="beneficios">
          <Benefits />
        </div>
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

