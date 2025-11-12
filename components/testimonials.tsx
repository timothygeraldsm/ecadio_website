import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc",
    content:
      "Ecadio transformed our online presence. The website they built is fast, beautiful, and has increased our leads by 40%. Highly recommended!",
    avatar: "👩‍💼",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Owner, Fashion Boutique",
    content:
      "Professional team, excellent communication, and outstanding results. Our online sales have doubled since launching the new website.",
    avatar: "👨‍💼",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Founder, Creative Agency",
    content:
      "Working with Ecadio was a breeze. They understood our vision and delivered a website that perfectly represents our brand.",
    avatar: "👩‍🎨",
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Client Testimonials</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See what our satisfied clients have to say about working with us
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-blue-600 text-blue-600" />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
