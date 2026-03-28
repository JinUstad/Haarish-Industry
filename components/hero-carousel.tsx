'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const slides = [
  {
    title: 'Advanced Industrial Solutions',
    description: 'State-of-the-art machinery for modern manufacturing',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop',
  },
  {
    title: 'Precision Engineering Excellence',
    description: 'Engineered for reliability and performance',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1200&h=600&fit=crop',
  },
  {
    title: 'Trusted by Industry Leaders',
    description: 'Serving global manufacturing excellence',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop',
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
    setAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
    setAutoPlay(false)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-foreground/5">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center text-center text-white px-4">
            <div className="max-w-3xl animate-slide-in-up">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-pretty">
                {slide.title}
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-white/90 text-balance">
                {slide.description}
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-lg inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300">
                Explore Machines
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        onMouseEnter={() => setAutoPlay(false)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-primary text-white p-2 rounded-full transition-all duration-300 hover:shadow-lg"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={next}
        onMouseEnter={() => setAutoPlay(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-primary text-white p-2 rounded-full transition-all duration-300 hover:shadow-lg"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrent(index)
              setAutoPlay(false)
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? 'bg-primary w-8' : 'bg-white/40 w-2 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
