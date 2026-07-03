import { useCallback, useEffect, useRef } from 'react'

const COLORS = ['#6D4CFF', '#FF6B57', '#FFC93C', '#0EA472']

export function useConfetti() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animatingRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const tick = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particlesRef.current = particlesRef.current.filter((p) => p.life > 0)
    particlesRef.current.forEach((p) => {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.35
      p.rot += p.vr
      p.life -= 1

      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate((p.rot * Math.PI) / 180)
      ctx.fillStyle = p.color
      ctx.globalAlpha = Math.max(p.life / 100, 0)
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
      ctx.restore()
    })

    if (particlesRef.current.length > 0) {
      requestAnimationFrame(tick)
    } else {
      animatingRef.current = false
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [])

  const burst = useCallback(
    (x, y) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      for (let i = 0; i < 70; i++) {
        particlesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 1.4) * 10,
          size: Math.random() * 7 + 4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rot: Math.random() * 360,
          vr: (Math.random() - 0.5) * 12,
          life: 100,
        })
      }

      if (!animatingRef.current) {
        animatingRef.current = true
        requestAnimationFrame(tick)
      }
    },
    [tick]
  )

  return { canvasRef, burst }
}
