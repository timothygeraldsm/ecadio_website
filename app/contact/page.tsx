import Contact from "@/components/contact"

export const metadata = {
  title: "Contact Us - Ecadio",
  description: "Get in touch with Ecadio. We're ready to discuss your next web project.",
}

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Contact />
    </div>
  )
}
