'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = ['Home', 'About', 'Machines', 'Installations', 'Clients', 'Contact']

  const scrollToSection = (sectionName: string) => {
    const id = sectionName.toLowerCase()
    const element = document.getElementById(id)
    if (element) {
      const navbarHeight = 64 // matches h-16
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - navbarHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      setIsOpen(false)
    }
  }
  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary">HaarisH</h1>
            <p className="text-xs text-muted-foreground">Industrial Solutions</p>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-accent/10 rounded-md transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right side - Theme Toggle and CTA */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button with Perfect Color Combination */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted hover:bg-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 group"
                aria-label="Toggle theme"
              >
                <div className="relative w-6 h-6 flex items-center justify-center">
                  {theme === 'dark' ? (
                    <Sun className="w-5 h-5 text-primary group-hover:text-primary/80 transition-all duration-300 rotate-0 group-hover:scale-110" />
                  ) : (
                    <Moon className="w-5 h-5 text-secondary group-hover:text-primary transition-all duration-300 rotate-0 group-hover:scale-110" />
                  )}
                </div>
                <span className="absolute inset-0 rounded-full bg-primary/10 animate-pulse group-hover:animate-none transition-all duration-300"></span>
              </button>
            )}

            {/* CTA Button */}
            <Button
              className="hidden sm:inline-block bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              Get Quote
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-accent/10 rounded-md transition-colors"
              >
                {item}
              </button>
            ))}
            <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-white font-semibold">
              Get Quote
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
