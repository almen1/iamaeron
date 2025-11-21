import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import mambaImg from '../assets/works/mamba.jpg'
import thomasianTailsImg from '../assets/works/thomasian tails.png'
import vocalVibeImg from '../assets/works/vocalvibe.png'
import xceedImg from '../assets/works/xceed.png'

gsap.registerPlugin(ScrollTrigger)

const Works = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const projectsRef = useRef([])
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

    // Animate projects on scroll
    projectsRef.current.forEach((project, index) => {
      if (project) {
        gsap.fromTo(
          project,
          {
            opacity: 0,
            y: 60,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: project,
              start: "top 80%",
              end: "top 50%",
              toggleActions: "play none none none",
            },
          }
        )
      }
    })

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
        <div className="w-full flex flex-col items-start justify-start gap-32 md:gap-48">
          {/* Project 1 - VocalVibe - Image Left */}
          <div 
            ref={(el) => (projectsRef.current[0] = el)}
            className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center relative"
          >
            {/* Project Number */}
            <div className="absolute -top-6 left-0 font-main text-6xl md:text-8xl font-medium" style={{ color: '#ffffff', opacity: 0.05 }}>
              01
            </div>
            
            <div className="w-full aspect-video rounded-lg overflow-hidden relative">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
              <img 
                src={vocalVibeImg} 
                alt="VocalVibe Project" 
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
              />
            </div>
            
            <div className="flex flex-col justify-center space-y-3">
              <p className="font-main text-xs md:text-sm font-medium" style={{ color: '#ffffff', opacity: 0.6 }}>
                React Native • Supabase • NativeWind
              </p>
              <h3 className="font-main text-3xl md:text-4xl font-medium" style={{ color: '#ffffff' }}>
                VOCALVIBE
              </h3>
              <p className="font-main text-sm md:text-base leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                A mobile application designed to help users build confidence in public speaking through AI-powered speech analysis and personalized coaching sessions.
              </p>
            </div>
          </div>
          
          {/* Project 2 - Xceed - Image Right */}
          <div 
            ref={(el) => (projectsRef.current[1] = el)}
            className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center relative"
          >
            {/* Project Number */}
            <div className="absolute -top-6 right-0 font-main text-6xl md:text-8xl font-medium" style={{ color: '#ffffff', opacity: 0.05 }}>
              02
            </div>
            
            <div className="flex flex-col justify-center space-y-3 md:order-1">
              <p className="font-main text-xs md:text-sm font-medium" style={{ color: '#ffffff', opacity: 0.6 }}>
                TanStack Tree & Router • React • Tailwind
              </p>
              <h3 className="font-main text-3xl md:text-4xl font-medium" style={{ color: '#ffffff' }}>
                XCEED
              </h3>
              <p className="font-main text-sm md:text-base leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                A comprehensive real estate management platform that modernizes Xceed's operations by transforming their spreadsheet-based workflows into an efficient, scalable digital system.
              </p>
            </div>
            
            <div className="w-full aspect-video rounded-lg overflow-hidden relative md:order-2">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
              <img 
                src={xceedImg} 
                alt="Xceed Project" 
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>
          
          {/* Project 3 - Mamba MNL Fitness - Image Left */}
          <div 
            ref={(el) => (projectsRef.current[2] = el)}
            className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center relative"
          >
            {/* Project Number */}
            <div className="absolute -top-6 left-0 font-main text-6xl md:text-8xl font-medium" style={{ color: '#ffffff', opacity: 0.05 }}>
              03
            </div>
            
            <div className="w-full aspect-video rounded-lg overflow-hidden relative">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
              <img 
                src={mambaImg} 
                alt="Mamba MNL Fitness Project" 
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
              />
            </div>
            
            <div className="flex flex-col justify-center space-y-3">
              <p className="font-main text-xs md:text-sm font-medium" style={{ color: '#ffffff', opacity: 0.6 }}>
                .NET • Angular • MariaDB
              </p>
              <h3 className="font-main text-3xl md:text-4xl font-medium" style={{ color: '#ffffff' }}>
                MAMBA MNL FITNESS
              </h3>
              <p className="font-main text-sm md:text-base leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                A modern fitness management system that digitizes membership tracking, class scheduling, and payment processing, replacing traditional paper-based workflows with streamlined automation.
              </p>
            </div>
          </div>
          
          {/* Project 4 - Thomasian Tails - Image Right */}
          <div 
            ref={(el) => (projectsRef.current[3] = el)}
            className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center relative"
          >
            {/* Project Number */}
            <div className="absolute -top-6 right-0 font-main text-6xl md:text-8xl font-medium" style={{ color: '#ffffff', opacity: 0.05 }}>
              04
            </div>
            
            <div className="flex flex-col justify-center space-y-3 md:order-1">
              <p className="font-main text-xs md:text-sm font-medium" style={{ color: '#ffffff', opacity: 0.6 }}>
                React • TailwindCSS • Interesting
              </p>
              <h3 className="font-main text-3xl md:text-4xl font-medium" style={{ color: '#ffffff' }}>
                THOMASIAN TAILS
              </h3>
              <p className="font-main text-sm md:text-base leading-relaxed" style={{ color: '#ffffff', opacity: 0.8 }}>
                A heartwarming adoption platform connecting University of Santo Tomas cats with loving families, featuring detailed profiles and streamlined adoption processes to help these feline friends find their forever homes.
              </p>
            </div>
            
            <div className="w-full aspect-video rounded-lg overflow-hidden relative md:order-2">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
              <img 
                src={thomasianTailsImg} 
                alt="Thomasian Tails Project" 
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Works