import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import mambaImg from '../assets/works/mamba.jpg'
import thomasianTailsImg from '../assets/works/thomasian tails.png'
import vocalVibeImg from '../assets/works/vocalvibe.png'
import xceedImg from '../assets/works/xceed.png'

const Works = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const originalText = "FEATURED WORK ↗"

  useEffect(() => {
    if (sectionRef.current) {
      // Set initial state immediately to prevent flash
      gsap.set(sectionRef.current, { y: 50, opacity: 0 })
      
      // Then animate
      gsap.to(sectionRef.current, { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power2.out", 
        delay: 0.5 
      })
    }

    const header = headerRef.current
    if (header) {
      const chars = "!@#$%^&*()_+{}[]<>?/abcdefghijklmnopqrstuvwxyz".split("")
      let interval

      const shuffleText = () => {
        let i = 0
        interval = setInterval(() => {
          const scrambled = originalText
            .split("")
            .map((char, idx) => {
              if (char === " ") return " " // keep spaces
              return idx < i ? originalText[idx] : chars[Math.floor(Math.random() * chars.length)]
            })
            .join("")
          header.textContent = scrambled

          if (i >= originalText.length) {
            clearInterval(interval)
            header.textContent = originalText
          }
          i++
        }, 50) // speed of shuffle
      }

      header.addEventListener("mouseenter", shuffleText)
      header.addEventListener("mouseleave", () => {
        clearInterval(interval)
        header.textContent = originalText
      })

      return () => {
        clearInterval(interval)
        header.removeEventListener("mouseenter", shuffleText)
        header.removeEventListener("mouseleave", () => {})
      }
    }
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="h-fit border-b px-4 md:px-9"
      style={{ 
        borderBottomColor: 'var(--color-secondary)',
        backgroundColor: 'var(--color-primary)',
        opacity: 0 // Initial CSS opacity to prevent flash
      }}
    >
      <div className="h-full flex flex-col pt-8 pb-32">
        {/* Title */}
        <div className="w-full flex items-start justify-start mb-12">
          <div className="flex items-center">
            <h2 
              ref={headerRef}
              className="font-main text-3xl md:text-6xl font-medium cursor-enlarge"
              style={{ color: 'var(--color-background)', cursor: 'pointer' }}
            >
              FEATURED WORK ↗
            </h2>
          </div>
        </div>

        {/* Projects Grid - Full Width */}
        <div className="w-full flex flex-col items-start justify-start gap-12 md:gap-16">
          {/* Project 1 - VocalVibe - Image Left */}
          <div className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="w-full aspect-video rounded-sm overflow-hidden">
              <img 
                src={vocalVibeImg} 
                alt="VocalVibe Project" 
                className="w-full h-full object-cover transition-all duration-300 group-hover:opacity-80 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-main text-xs md:text-sm font-medium mb-2" style={{ color: '#ffffff', opacity: 0.7 }}>
                React Native • Supabase • NativeWind
              </p>
              <p className="font-main text-2xl md:text-4xl font-medium mb-3" style={{ color: '#ffffff' }}>
                VOCALVIBE
              </p>
              <p className="font-main text-base md:text-lg leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                Mobile speech coach for confidence building
              </p>
            </div>
          </div>
          
          {/* Project 2 - Xceed - Image Right */}
          <div className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="flex flex-col justify-center md:order-1">
              <p className="font-main text-xs md:text-sm font-medium mb-2" style={{ color: '#ffffff', opacity: 0.7 }}>
                TanStack Tree & Router • React • Tailwind
              </p>
              <p className="font-main text-2xl md:text-4xl font-medium mb-3" style={{ color: '#ffffff' }}>
                XCEED
              </p>
              <p className="font-main text-base md:text-lg leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                Turning Xceed Real Estate's spreadsheet-based workflow into a digital system
              </p>
            </div>
            <div className="w-full aspect-video rounded-sm overflow-hidden md:order-2">
              <img 
                src={xceedImg} 
                alt="Xceed Project" 
                className="w-full h-full object-cover transition-all duration-300 group-hover:opacity-80 group-hover:scale-105"
              />
            </div>
          </div>
          
          {/* Project 3 - Mamba MNL Fitness - Image Left */}
          <div className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="w-full aspect-video rounded-sm overflow-hidden">
              <img 
                src={mambaImg} 
                alt="Mamba MNL Fitness Project" 
                className="w-full h-full object-cover transition-all duration-300 group-hover:opacity-80 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="font-main text-xs md:text-sm font-medium mb-2" style={{ color: '#ffffff', opacity: 0.7 }}>
                .NET • Angular • MariaDB
              </p>
              <p className="font-main text-2xl md:text-4xl font-medium mb-3" style={{ color: '#ffffff' }}>
                MAMBA MNL FITNESS
              </p>
              <p className="font-main text-base md:text-lg leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                Turning paper-based membership management into a digital system
              </p>
            </div>
          </div>
          
          {/* Project 4 - Thomasian Tails - Image Right */}
          <div className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="flex flex-col justify-center md:order-1">
              <p className="font-main text-xs md:text-sm font-medium mb-2" style={{ color: '#ffffff', opacity: 0.7 }}>
                React • TailwindCSS • Interesting
              </p>
              <p className="font-main text-2xl md:text-4xl font-medium mb-3" style={{ color: '#ffffff' }}>
                THOMASIAN TAILS
              </p>
              <p className="font-main text-base md:text-lg leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                Adoption website for cats of UST
              </p>
            </div>
            <div className="w-full aspect-video rounded-sm overflow-hidden md:order-2">
              <img 
                src={thomasianTailsImg} 
                alt="Thomasian Tails Project" 
                className="w-full h-full object-cover transition-all duration-300 group-hover:opacity-80 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Works