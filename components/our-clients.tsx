'use client'

import { useEffect, useRef } from 'react'

const clientLogos = [
  { name: 'Client 1', initials: 'C1' },
  { name: 'Client 2', initials: 'C2' },
  { name: 'Client 3', initials: 'C3' },
  { name: 'Client 4', initials: 'C4' },
  { name: 'Client 5', initials: 'C5' },
  { name: 'Client 6', initials: 'C6' },
]

export default function OurClients() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollPos = 0
    const scroll = () => {
      scrollPos += 1
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollPos = 0
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 1
      }
    }

    const interval = setInterval(scroll, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Trusted Clients
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Proudly serving leading companies worldwide
          </p>
        </div>

        {/* Scrolling Client Logos */}
        <div className="relative overflow-hidden bg-card rounded-lg border border-border py-8 sm:py-12">
          {/* Mask gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-card to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-card to-transparent z-10"></div>

          {/* Scrolling container */}
          <div
            ref={scrollRef}
            className="flex gap-6 sm:gap-8 overflow-x-hidden px-4 sm:px-8"
          >
            {/* Duplicate clients for infinite scroll effect */}
            {[...clientLogos, ...clientLogos].map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors duration-300 cursor-pointer border border-primary/20 hover:border-primary/50"
              >
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">
                    {client.initials}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {client.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
