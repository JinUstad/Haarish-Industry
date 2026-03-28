'use client'

import { useEffect, useRef, useState } from 'react'
import { Package, Users, Clock, Users2 } from 'lucide-react'

const counters = [
  { icon: Package, value: 500, label: 'Machines Installed', suffix: '+' },
  { icon: Users, value: 300, label: 'Happy Clients', suffix: '+' },
  { icon: Clock, value: 10, label: 'Years Experience', suffix: '+' },
  { icon: Users2, value: 50, label: 'Expert Team Members', suffix: '+' },
]

const Counter = ({ icon: Icon, value, label, suffix }: typeof counters[0]) => {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let currentCount = 0

          const timer = setInterval(() => {
            currentCount += increment
            if (currentCount >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(currentCount))
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.1 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current)
      }
    }
  }, [value])

  return (
    <div
      ref={countRef}
      className="text-center group"
    >
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 group-hover:shadow-lg transition-all duration-300">
          <Icon className="w-8 h-8 text-primary" />
        </div>
      </div>
      <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
        {count}
        {suffix}
      </div>
      <p className="text-base sm:text-lg text-muted-foreground">{label}</p>
    </div>
  )
}

export default function CounterSection() {
  return (
    <section className="py-16 sm:py-24 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Achievements
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by industry leaders across the globe
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {counters.map((counter, index) => (
            <Counter key={index} {...counter} />
          ))}
        </div>
      </div>
    </section>
  )
}
