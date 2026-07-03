import { useEffect, useRef, useState } from 'react'

function parseValue(value) {
  const match = String(value).match(/^([\d.]+)(.*)$/)
  if (!match) return { number: 0, suffix: value }
  return { number: parseFloat(match[1]), suffix: match[2] }
}

export function useCountUp(value, { duration = 1400, startOnView = true } = {}) {
  const ref = useRef(null)
  const [display, setDisplay] = useState('0')
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const raw = String(value)
    if (raw.includes('K') || raw.includes('CGPA') || raw.includes('.')) {
      setDisplay(raw)
      hasAnimated.current = true
      return
    }

    const { number, suffix } = parseValue(value)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const run = () => {
      if (hasAnimated.current) return
      hasAnimated.current = true

      if (prefersReduced || number === 0) {
        setDisplay(`${value}`)
        return
      }

      const start = performance.now()

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = number * eased

        setDisplay(
          Number.isInteger(number)
            ? `${Math.round(current)}${suffix}`
            : `${current.toFixed(1)}${suffix}`
        )

        if (progress < 1) requestAnimationFrame(tick)
      }

      requestAnimationFrame(tick)
    }

    if (!startOnView) {
      run()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration, startOnView])

  return { ref, display }
}
