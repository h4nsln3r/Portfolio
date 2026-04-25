import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function useScrollAnimations() {
  const scopeRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = scopeRef.current
    if (!root || prefersReducedMotion) {
      const show = root?.querySelectorAll('[data-reveal], [data-hero-reveal]') ?? []
      gsap.set(show, { opacity: 1, y: 0 })
      const depth = root?.querySelector<HTMLElement>('[data-hero-phase-depth]')
      if (depth) depth.hidden = true
      return
    }

    const ctx = gsap.context(() => {
      const hero = root.querySelector('.hero')
      const heroMedia = root.querySelector('[data-hero-zoom]') as HTMLElement | null
      const heroLayerFar = root.querySelector('[data-hero-layer-far]') as HTMLElement | null
      const heroLayerNear = root.querySelector('[data-hero-layer-near]') as HTMLElement | null
      const heroTunnel = root.querySelector('[data-hero-tunnel]') as HTMLElement | null
      const heroPhaseIntro = root.querySelector('[data-hero-phase-intro]') as HTMLElement | null
      const heroPhaseDepth = root.querySelector('[data-hero-phase-depth]') as HTMLElement | null
      const vignette = hero?.querySelector('.hero__bg-vignette') as HTMLElement | null

      const heroLines = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-hero-reveal]'))
      if (heroLines.length) {
        gsap.set(heroLines, { opacity: 0, y: 36 })
        gsap.to(heroLines, {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
        })
      }

      if (hero && heroMedia && heroPhaseIntro && heroPhaseDepth) {
        gsap.set(heroMedia, {
          force3D: true,
          transformOrigin: '50% 40%',
          scale: 1,
          z: 0,
          rotationX: 3,
        })
        if (heroLayerFar) gsap.set(heroLayerFar, { scale: 1, yPercent: 0 })
        if (heroLayerNear) gsap.set(heroLayerNear, { scale: 1, yPercent: 0 })
        if (heroTunnel) gsap.set(heroTunnel, { opacity: 0 })
        gsap.set(heroPhaseIntro, { opacity: 1, y: 0, z: 28, rotationX: 0, force3D: true })
        gsap.set(heroPhaseDepth, {
          autoAlpha: 0,
          y: 56,
          scale: 0.94,
          rotationX: -4,
          force3D: true,
        })
        if (vignette) gsap.set(vignette, { '--hero-vignette-soft': '58%' })

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: '+=185%',
            pin: true,
            scrub: 1.05,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              const p = st.progress
              const visible = p > 0.17 && p < 0.84
              heroPhaseDepth.setAttribute('aria-hidden', visible ? 'false' : 'true')
            },
          },
        })

        // Phase 1 — intro bort med zoom
        scrollTl.to(
          heroPhaseIntro,
          {
            autoAlpha: 0,
            y: -52,
            z: -140,
            scale: 0.85,
            rotationX: 8,
            duration: 0.22,
            ease: 'power3.in',
          },
          0,
        )

        // Phase 2 — nytt innehåll in mitt i resan, ut igen innan nästa sektion
        scrollTl.to(
          heroPhaseDepth,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 0.26,
            ease: 'power3.out',
          },
          0.15,
        )
        scrollTl.to(
          heroPhaseDepth,
          {
            autoAlpha: 0,
            y: -36,
            z: -100,
            scale: 0.94,
            rotationX: 4,
            duration: 0.2,
            ease: 'power3.in',
          },
          0.76,
        )

        scrollTl.to(
          heroMedia,
          {
            scale: 2.05,
            z: 320,
            rotationX: -9,
            duration: 1,
            ease: 'power3.in',
          },
          0,
        )

        if (heroLayerFar) {
          scrollTl.to(
            heroLayerFar,
            {
              scale: 1.1,
              yPercent: 3,
              duration: 1,
              ease: 'power2.in',
            },
            0,
          )
        }

        if (heroLayerNear) {
          scrollTl.to(
            heroLayerNear,
            {
              scale: 1.22,
              yPercent: -8,
              duration: 1,
              ease: 'power3.in',
            },
            0,
          )
        }

        if (heroTunnel) {
          scrollTl.fromTo(
            heroTunnel,
            { opacity: 0 },
            { opacity: 0.55, duration: 0.32, ease: 'power2.out' },
            0,
          )
          scrollTl.to(heroTunnel, { opacity: 0.08, duration: 0.55, ease: 'power2.in' }, 0.38)
        }

        if (vignette) {
          scrollTl.to(
            vignette,
            {
              '--hero-vignette-soft': '28%',
              duration: 1,
              ease: 'power3.in',
            },
            0,
          )
        }
      }

      const reveals = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-reveal]'))
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })

      const fleetVisual = root.querySelector('[data-fleet-visual] .fleet__code')
      const fleetPin = root.querySelector('.fleet__pin')

      if (fleetVisual && fleetPin) {
        gsap.fromTo(
          fleetVisual,
          { scale: 0.92, y: 24 },
          {
            scale: 1.06,
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: fleetPin,
              start: 'top 75%',
              end: 'bottom 25%',
              scrub: 1,
            },
          },
        )
      }

      ScrollTrigger.refresh()
    }, root)

    return () => ctx.revert()
  }, [])

  return scopeRef
}
