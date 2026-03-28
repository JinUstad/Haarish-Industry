'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import Navbar from '@/components/navbar'
import HeroCarousel from '@/components/hero-carousel'
import OurMachines from '@/components/our-machines'
import AboutSection from '@/components/about-section'
import CounterSection from '@/components/counter-section'
import ImageSlider from '@/components/image-slider'
import OurInstallations from '@/components/our-installations'
import OurClients from '@/components/our-clients'
import Footer from '@/components/footer'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <div id="home">
        <HeroCarousel />
      </div>
      <div id="machines">
        <OurMachines />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <CounterSection />
      <ImageSlider />
      <div id="installations">
        <OurInstallations />
      </div>
      <div id="clients">
        <OurClients />
      </div>
      <div id="contact">
        <Footer />
      </div>
    </main>
  )
}
