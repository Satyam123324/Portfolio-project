import { useEffect, useRef, useState } from 'react'

// Counts up to a number when scrolled into view. Preserves suffix like "+".
export default function CountUp({ value, duration = 1400 }) {
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const suffix = match ? match[2] : ''
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0

  const [n, setN] = useState(0)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !match) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        const start = performance.now()
        const tick = (t) => {
          const p = Math.min((t - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setN(target * eased)
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration, match])

  if (!match) return <span ref={ref}>{value}</span>
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>
}
