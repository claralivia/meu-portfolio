import { onBeforeUnmount, onMounted } from 'vue'

/**
 * Plays with the browser tab. The favicon is the C. mark with a thin bar along
 * its bottom edge that fills as you scroll the page, and the title calls you
 * back when you switch to another tab. Both are cosmetic: without JavaScript,
 * or with reduced motion, the static favicon from index.html stays as it is.
 */

const ABSENT_TITLE = 'Volta aqui 👋 · Clara Lívia'

const draw = (ctx: CanvasRenderingContext2D, progress: number) => {
  const s = 64
  ctx.clearRect(0, 0, s, s)

  ctx.save()
  ctx.beginPath()
  ctx.roundRect(0, 0, s, s, 16)
  ctx.clip()

  // Same shapes as public/favicon.svg, so the live icon matches the static one.
  ctx.fillStyle = '#14171c'
  ctx.fillRect(0, 0, s, s)

  ctx.lineCap = 'round'
  ctx.lineWidth = 7
  ctx.strokeStyle = '#f7f5f1'
  ctx.stroke(new Path2D('M40.5 22.2A14 14 0 1 0 40.5 41.8'))

  ctx.fillStyle = '#ff8f52'
  ctx.beginPath()
  ctx.arc(47.5, 42.5, 4.6, 0, Math.PI * 2)
  ctx.fill()

  // Scroll progress: a bar along the bottom edge, clipped by the rounded tile.
  if (progress > 0.01) {
    ctx.fillStyle = '#ff8f52'
    ctx.fillRect(0, s - 7, s * progress, 7)
  }
  ctx.restore()
}

export function useBrandTab() {
  let cleanup: (() => void) | null = null

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 64
    const ctx = canvas.getContext('2d')
    if (!ctx || typeof ctx.roundRect !== 'function') return

    // One dynamic icon replaces the static ones for this tab.
    document.querySelectorAll('link[rel="icon"]').forEach((el) => el.remove())
    const link = document.createElement('link')
    link.rel = 'icon'
    link.type = 'image/png'
    document.head.appendChild(link)

    let lastStep = -1
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      const step = Math.round(progress * 40) // 2.5% steps: no need to redraw more often
      if (step === lastStep) return
      lastStep = step
      draw(ctx, step / 40)
      link.href = canvas.toDataURL('image/png')
    }
    paint()

    let timer = 0
    const onScroll = () => {
      if (timer) return
      timer = window.setTimeout(() => {
        timer = 0
        paint()
      }, 140)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    let realTitle = ''
    const onVisibility = () => {
      if (document.hidden) {
        realTitle = document.title
        document.title = ABSENT_TITLE
      } else if (realTitle) {
        document.title = realTitle
        realTitle = ''
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    cleanup = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearTimeout(timer)
    }
  })

  onBeforeUnmount(() => cleanup?.())
}
