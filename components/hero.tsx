"use client"

import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden relative"
    >
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div
            className={`space-y-6 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Welcome to Ecadio
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-slate-900 leading-tight">
              We Help Your Business{" "}
              <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                Stand Out Online
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              Modern, fast, and fully customized websites for your needs. We create digital experiences that transform
              businesses and captivate your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition transform hover:scale-105 font-semibold flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl">
                Start Your Consultation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
              </button>
              <button className="border-2 border-slate-300 text-slate-900 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition font-semibold hover:bg-blue-50">
                View Our Work
              </button>
            </div>
            <div className="flex gap-8 pt-8">
              <div>
                <p className="text-3xl font-bold text-blue-600">50+</p>
                <p className="text-slate-600">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">98%</p>
                <p className="text-slate-600">Client Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right visual element */}
          <div
            className={`hidden md:flex items-center justify-center transition-all duration-1000 delay-300 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-transparent rounded-2xl opacity-50 animate-pulse"></div>
              <div className="absolute inset-8 bg-white rounded-2xl shadow-2xl p-8 border border-blue-100 backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 bg-gradient-to-r from-blue-200 to-blue-100 rounded w-3/4 animate-pulse"></div>
                    <div className="h-3 bg-gradient-to-r from-blue-200 to-blue-100 rounded w-4/5 animate-pulse animation-delay-300"></div>
                    <div className="h-3 bg-gradient-to-r from-blue-200 to-blue-100 rounded w-2/3 animate-pulse animation-delay-600"></div>
                  </div>
                  <div className="pt-4 space-y-2">
                    <div className="h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg opacity-80"></div>
                    <div className="h-2 bg-slate-200 rounded w-1/3"></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500 rounded-lg opacity-10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
