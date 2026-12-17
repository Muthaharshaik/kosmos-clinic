import { useEffect } from 'react'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Treatments } from '../components/Treatments'
import {
  Process, Doctors, Testimonials, Faq, Appointment, Contact, Footer, WhatsAppFab,
} from '../components/Sections'

// Fade/slide elements with the "reveal" class in as they enter the viewport
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('reveal--in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export const Home = () => {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Treatments />
        <Process />
        <Doctors />
        <Testimonials />
        <Faq />
        <Appointment />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
