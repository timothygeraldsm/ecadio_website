"use client"

import { useEffect, useState } from "react"

const stats = [
  { value: "50+", label: "Projects Completed", icon: "🚀" },
  { value: "10+", label: "Years Experience", icon: "⭐" },
  { value: "98%", label: "Client Satisfaction", icon: "😊" },
  { value: "24/7", label: "Support Available", icon: "💬" },
]

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center text-white transition-all duration-500 transform ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <p className="text-4xl font-bold mb-2">{stat.value}</p>
              <p className="text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
