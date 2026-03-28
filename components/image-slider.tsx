'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const images = [
  { src: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop', alt: 'Machine 1' },
  { src: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&h=300&fit=crop', alt: 'Machine 2' },
  { src: 'https://images.unsplash.com/photo-1581092162562-40038f56c539?w=400&h=300&fit=crop', alt: 'Machine 3' },
  { src: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop', alt: 'Machine 4' },
  { src: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&h=300&fit=crop', alt: 'Machine 5' },
]

export default function ImageSlider() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length)
    setAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length)
    setAutoPlay(false)
  }

  const getVisibleImages = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      visible.push(images[(current + i) % images.length])
    }
    return visible
  }

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-center mb-12 text-balance">
          Our Machine Gallery
        </h2>

        <div className="relative">
          {/* Gallery Container */}
          <div className="flex gap-4 overflow-x-auto pb-4 px-4 sm:px-0">
            {getVisibleImages().map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 group cursor-pointer transition-transform duration-300 hover:scale-105"
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg h-64 sm:h-72">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prev}
            onMouseEnter={() => setAutoPlay(false)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 z-10 bg-primary hover:bg-primary/90 text-white p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={next}
            onMouseEnter={() => setAutoPlay(false)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 z-10 bg-primary hover:bg-primary/90 text-white p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrent(index)
                setAutoPlay(false)
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current ? 'bg-primary w-8' : 'bg-muted w-2 hover:bg-primary/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
