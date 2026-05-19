'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapFadeIn(delay: number = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(
      el,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [delay])

  return ref
}

export function useGsapStagger(
  selector: string,
  staggerAmount: number = 0.1,
  fromVars: gsap.TweenVars = { y: 40, opacity: 0 }
) {
  const ref = useRef<HTMLDivElement>(null)

  const varsStr = JSON.stringify(fromVars)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = el.querySelectorAll(selector)
    if (!targets.length) return

    const fromVarsParsed = JSON.parse(varsStr)

    gsap.fromTo(
      targets,
      fromVarsParsed,
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: staggerAmount,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [selector, staggerAmount, varsStr])

  return ref
}
