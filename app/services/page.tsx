import Services from "@/components/services"

export const metadata = {
  title: "Our Services - Ecadio",
  description: "Explore our comprehensive web development and design services tailored to your business needs.",
}

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Services />
    </div>
  )
}
