import { useEffect, useRef, useState } from 'react'

/** Counts from 0 up to `value` the first time it scrolls into view. */
export function CountUp({
  value,
  decimals = 0,
  duration = 1400,
}: {
  value: number
  decimals?: number
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      setN(value)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration)
          setN(value * (1 - Math.pow(1 - p, 3))) // ease-out
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
    </span>
  )
}

/** Animates the leading number in a label like "2.5 years" or "100K+". */
export function CountText({ text }: { text: string }) {
  const m = text.match(/^(\d+(?:\.\d+)?)([\s\S]*)$/)
  if (!m) return <>{text}</>
  const decimals = m[1].includes('.') ? m[1].split('.')[1].length : 0
  return (
    <>
      <CountUp value={parseFloat(m[1])} decimals={decimals} />
      {m[2]}
    </>
  )
}
