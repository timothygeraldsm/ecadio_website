import Portfolio from "@/components/portfolio"

export const metadata = {
  title: "Our Portfolio - Ecadio",
  description: "View our showcase of successful web development projects and client case studies.",
}

export default function PortfolioPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Portfolio />
    </div>
  )
}
