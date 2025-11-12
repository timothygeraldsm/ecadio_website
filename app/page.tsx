import Hero from "@/components/hero"
import Services from "@/components/services"
import Stats from "@/components/stats"

export const metadata = {
  title: "Ecadio - Modern Web Development Services",
  description:
    "We help your business stand out online with modern, fast, and fully customized websites. Professional web design for startups and small businesses.",
  keywords: "web design, web development, website design, responsive website, custom website",
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
    </>
  )
}
