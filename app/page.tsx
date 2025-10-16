import { WorkshopHero } from "@/components/workshop-hero"
import { WorkshopFeatures } from "@/components/workshop-features"
import { InterestForm } from "@/components/interest-form"

export default function Home() {
  return (
    <main className="min-h-screen">
      <WorkshopHero />
      <WorkshopFeatures />
      <InterestForm />
    </main>
  )
}
