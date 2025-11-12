export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left image */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl"></div>
              <div className="absolute inset-8 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-6xl">🚀</span>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">About Ecadio</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Ecadio is a team of experienced web developers and designers dedicated to creating beautiful, functional,
              and high-performing websites. We combine creative design with robust development to deliver digital
              solutions that drive results.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our mission is to help small businesses and startups establish a strong online presence. We believe in
              transparent communication, attention to detail, and delivering projects that exceed expectations.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">50+</div>
                <p className="text-slate-600 font-medium">Projects Completed</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">30+</div>
                <p className="text-slate-600 font-medium">Happy Clients</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">8+</div>
                <p className="text-slate-600 font-medium">Years Experience</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">24/7</div>
                <p className="text-slate-600 font-medium">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
