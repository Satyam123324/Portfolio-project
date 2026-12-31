import { useRef } from 'react'

// Makes a button gently pull toward the cursor (magnetic micro-interaction).
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'translate(0, 0)'
  }
  return { ref, bind: { onMouseMove: onMove, onMouseLeave: onLeave } }
}
