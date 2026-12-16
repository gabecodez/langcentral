import { makeGlobe, scatterGlobe, stepGlobe } from './globe-motion.js'

const figure = document.querySelector('[data-globe]')
const canvas = figure?.querySelector('canvas')
const context = canvas?.getContext('2d')
if (context) mountGlobe(figure, canvas, context)

function mountGlobe(figure, canvas, context) {
  const surface = figure.querySelector('[data-globe-surface]')
  const toggle = figure.querySelector('[data-globe-toggle]')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const globe = makeGlobe()
  let playing = !reduced.matches
  let visible = true
  let frame = 0
  let previous = null
  let pointer = null
  let width = 0
  let height = 0
  let radius = 1
  const colors = ['#003380', '#43599a', '#7565a1', '#2d5086']

  function paint() {
    context.clearRect(0, 0, width, height)
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    const ordered = [...globe.points].sort((a, b) => a.depth - b.depth)
    for (const point of ordered) {
      const depth = (point.depth + 1) / 2
      context.globalAlpha = .29 + depth * .65
      context.fillStyle = colors[point.colorIndex]
      context.font = '600 ' + (radius * (.077 + depth * .064)) + 'px "DM Sans", system-ui, sans-serif'
      context.fillText(point.glyph, width / 2 + (point.sx + point.dx) * radius,
        height / 2 + (point.sy + point.dy) * radius)
    }
    context.globalAlpha = 1
  }

  function tick(now) {
    if (!playing || !visible) return
    const delta = previous === null ? 0 : Math.min((now - previous) / 1000, .032)
    previous = now
    stepGlobe(globe, delta, pointer)
    paint()
    frame = requestAnimationFrame(tick)
  }

  function schedule() {
    cancelAnimationFrame(frame)
    previous = null
    if (playing && visible) frame = requestAnimationFrame(tick)
  }

  function resize() {
    const box = surface.getBoundingClientRect()
    if (!box.width || !box.height) return
    width = box.width
    height = box.height
    radius = .337 * Math.min(width, height)
    const scale = Math.min(devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    context.setTransform(scale, 0, 0, scale, 0, 0)
    paint()
  }

  function setPlaying(value) {
    playing = value
    pointer = null
    toggle.textContent = playing ? 'Pause globe' : 'Play globe'
    surface.setAttribute('aria-label', playing ? 'Scatter the letters' : 'Turn the globe')
    schedule()
  }

  surface.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || !playing) return
    const box = canvas.getBoundingClientRect()
    pointer = { x: (event.clientX - box.left - width / 2) / radius, y: (event.clientY - box.top - height / 2) / radius }
  })
  surface.addEventListener('pointerleave', () => { pointer = null })
  surface.addEventListener('click', () => {
    if (playing) {
      scatterGlobe(globe)
    } else {
      globe.angle += .65
      stepGlobe(globe, 0, null)
      paint()
    }
  })
  toggle.addEventListener('click', () => setPlaying(!playing))
  reduced.addEventListener('change', event => setPlaying(!event.matches))
  new ResizeObserver(resize).observe(surface)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }).observe(figure)

  surface.disabled = false
  figure.classList.add('letter-globe--ready')
  figure.querySelector('[data-globe-controls]').hidden = false
  stepGlobe(globe, 0, null)
  resize()
  document.fonts.ready.then(paint)
  setPlaying(playing)
}
