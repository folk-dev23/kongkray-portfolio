import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'

export default function HangingBadge({ t }: { t: (text: string) => string }) {
  const badge = useRef<HTMLButtonElement>(null)
  const motion = useRef({ angle: 0, velocity: 0, frame: 0, dragging: false, startX: 0, startAngle: 0, lastX: 0, lastTime: 0 })
  const [dragging, setDragging] = useState(false)
  const paint = useCallback(() => {
    if (badge.current) badge.current.style.setProperty('--swing', motion.current.angle + 'deg')
  }, [])
  const settle = useCallback(() => {
    const m = motion.current
    cancelAnimationFrame(m.frame)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      m.angle = m.velocity = 0
      paint()
      return
    }
    let previous = 0
    const tick = (time: number) => {
      if (m.dragging) return
      const dt = previous ? Math.min(2, (time - previous) / 16.67) : 1
      previous = time
      m.velocity = (m.velocity - m.angle * 0.035 * dt) * Math.pow(0.91, dt)
      m.angle += m.velocity * dt
      if (Math.abs(m.angle) < 0.025 && Math.abs(m.velocity) < 0.025) {
        m.angle = m.velocity = 0
        paint()
        return
      }
      paint()
      m.frame = requestAnimationFrame(tick)
    }
    m.frame = requestAnimationFrame(tick)
  }, [paint])
  useEffect(() => () => cancelAnimationFrame(motion.current.frame), [])
  function start(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    const m = motion.current
    cancelAnimationFrame(m.frame)
    m.dragging = true
    m.startX = m.lastX = event.clientX
    m.lastTime = event.timeStamp
    m.startAngle = m.angle
    m.velocity = 0
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const m = motion.current
    if (!m.dragging) return
    m.angle = Math.max(-24, Math.min(24, m.startAngle - (event.clientX - m.startX) * 0.14))
    m.velocity = Math.max(-3, Math.min(3, -(event.clientX - m.lastX) * 0.14 * 16.67 / Math.max(8, event.timeStamp - m.lastTime)))
    m.lastX = event.clientX
    m.lastTime = event.timeStamp
    paint()
  }
  function end() {
    if (!motion.current.dragging) return
    motion.current.dragging = false
    setDragging(false)
    settle()
  }
  return <div className="portrait-stage">
    <svg className="lanyard" viewBox="0 0 300 84" preserveAspectRatio="none" aria-hidden="true">
      <path d="M83 -5 145 74 M217 -5 155 74" fill="none" stroke="#594b35" strokeWidth="13" />
      <path d="M83 -5 145 74 M217 -5 155 74" fill="none" stroke="#a58a5a" strokeWidth="9" />
      <path d="M83 -5 145 74 M217 -5 155 74" fill="none" stroke="#e3c994" strokeWidth="1" strokeDasharray="2 3" />
    </svg>
    <button ref={badge} className={'portrait-badge' + (dragging ? ' is-dragging' : '')} type="button"
      aria-label={t('Swing the portfolio badge')} onPointerDown={start} onPointerMove={move}
      onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onClick={event => { if (event.detail === 0) { motion.current.angle = 12; paint(); settle() } }}>
      <span className="badge-clip" aria-hidden="true" />
      <span className="portrait-frame">
        <span className="portrait-image"><img src="./portrait.jpg" alt={t('Portrait of Kongkray Wongmorn')} draggable={false} width="850" height="1062" /></span>
        <span className="portrait-caption"><span><b>Kongkray Wongmorn</b><small>{t('Network Engineering')}</small></span><span className="portrait-monogram" aria-hidden="true">KW</span></span>
      </span>
    </button>
    <span className="drag-hint">{t('Drag the badge')}</span>
  </div>
}
