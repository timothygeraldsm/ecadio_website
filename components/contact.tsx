"use client"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Get In Touch</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to start your project? Contact us today for a free consultation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-50 p-8 rounded-xl text-center hover:shadow-lg transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={28} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Email</h3>
            <a href="mailto:ecadio.website@gmail.com" className="text-blue-600 hover:underline">
              ecadio.website@gmail.com
            </a>
          </div>

          <div className="bg-slate-50 p-8 rounded-xl text-center hover:shadow-lg transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone size={28} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">WhatsApp</h3>
            <a
              href="https://wa.me/6285260778001"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              +62 852-6077-8001
            </a>
          </div>

          <div className="bg-slate-50 p-8 rounded-xl text-center hover:shadow-lg transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={28} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Follow Us</h3>
            <a
              href="https://instagram.com/ecadiowebsite"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              @ecadiowebsite
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
