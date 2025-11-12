import About from "@/components/about"
import Testimonials from "@/components/testimonials"

export const metadata = {
  title: "About Us - Ecadio",
  description: "Learn about Ecadio, our mission, team, and what makes us different.",
}

export default function AboutPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <About />
      </div>
      <Testimonials />
    </>
  )
}
