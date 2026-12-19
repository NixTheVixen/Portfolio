import { useEffect, useRef } from 'react'

// Pink dot cursor that follows the pointer (desktop / fine pointers only).
// Elements opt into states with data-cursor="pink" | "native" | "hover";
// links, buttons and [role="button"] get the default hover state.
// "native" hides the dot and brings back the system cursor (used on reels).
export default function CustomCursor() {
  const dotRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    // Hide on touch / coarse pointer
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    const dot = dotRef.current
    if (!dot) return undefined

    const root = document.documentElement
    let raf = 0
    let x = -100
    let y = -100
    let scale = 1

    const apply = () => {
      raf = 0
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
    }

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }

    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null
      const native = Boolean(el?.closest('[data-cursor="native"]'))
      const pink = !native && Boolean(el?.closest('[data-cursor="pink"]'))
      const hovering =
        !native &&
        (pink || Boolean(el?.closest('a, button, [role="button"], [data-cursor="hover"]')))
      scale = hovering ? 1.35 : 1
      dot.dataset.state = native ? 'hidden' : pink ? 'blue' : hovering ? 'hover' : 'idle'
      root.classList.toggle('is-over-native', native)
      if (!raf) raf = requestAnimationFrame(apply)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, true)
    root.classList.add('has-custom-cursor')
    apply()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver, true)
      root.classList.remove('has-custom-cursor', 'is-over-native')
    }
  }, [])

  return (
    <div
      ref={dotRef}
      data-custom-cursor
      data-state="idle"
      aria-hidden="true"
      style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      className="pointer-events-none fixed left-0 top-0 z-[10001] h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_4px_rgba(244,114,160,0.35)] transition-[background,box-shadow,opacity] duration-150 will-change-transform before:absolute before:left-1/2 before:top-1/2 before:h-5 before:w-5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-inherit before:opacity-[0.38] before:blur-[1.5px] before:content-[''] data-[state=hover]:shadow-[0_0_6px_rgba(244,114,160,0.55)] data-[state=blue]:bg-brand-blue data-[state=blue]:shadow-[0_0_6px_rgba(125,211,252,0.55)] data-[state=hidden]:opacity-0 motion-reduce:transition-none"
    />
  )
}
