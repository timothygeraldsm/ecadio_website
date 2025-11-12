import { Globe, Store, Zap, Wrench } from "lucide-react"

const services = [
  {
    id: 1,
    icon: Globe,
    title: "Company Profile Website",
    description:
      "Establish your online presence with a professional company website that showcases your brand and expertise.",
  },
  {
    id: 2,
    icon: Store,
    title: "Online Store Website",
    description: "Build an engaging e-commerce platform to sell your products online with a seamless user experience.",
  },
  {
    id: 3,
    icon: Zap,
    title: "Product Landing Page",
    description:
      "Create high-converting landing pages designed to promote your products and capture leads effectively.",
  },
  {
    id: 4,
    icon: Wrench,
    title: "Website Maintenance & Optimization",
    description:
      "Keep your website running smoothly with regular updates, security patches, and performance optimization.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We offer comprehensive web development solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                className="group bg-slate-50 p-8 rounded-xl border border-slate-200 hover:border-blue-600 hover:shadow-lg transition duration-300 cursor-pointer"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">
                  <Icon size={28} className="text-blue-600 group-hover:text-white transition" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
