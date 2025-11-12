const projects = [
  {
    id: 1,
    title: "Fashion Retail Store",
    description: "Modern e-commerce platform for fashion brand with inventory management",
    image: "/elegant-fashion-retail-website.jpg",
  },
  {
    id: 2,
    title: "Tech Startup Landing Page",
    description: "High-converting landing page for SaaS product with lead capture forms",
    image: "/modern-tech-startup-website.jpg",
  },
  {
    id: 3,
    title: "Corporate Website",
    description: "Professional company website showcasing services and team",
    image: "/corporate-professional-website.jpg",
  },
  {
    id: 4,
    title: "Restaurant Website",
    description: "Full-featured website with menu, reservations, and online ordering",
    image: "/modern-restaurant-website.png",
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "Creative portfolio site for designer with project showcase",
    image: "/creative-portfolio-website.png",
  },
  {
    id: 6,
    title: "Travel Agency Website",
    description: "Responsive website with booking system and travel packages",
    image: "/travel-agency-website.png",
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Portfolio</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our recent projects and see how we can transform your online presence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-slate-200">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}
