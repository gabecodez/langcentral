const glyphs = Array.from('ABCDEFGHJKLMNPRSTUVWXYZäöüßàéœñãçêøæñβΓΔπΩψжяБфЖשאבמשלוםابتكل字中学日語あカひアकनअम')
const goldenAngle = Math.PI * (3 - Math.sqrt(5))
const tilt = .23

export function makeGlobe(count = 146) {
  return {
    angle: .2,
    spin: 0,
    points: Array.from({ length: count }, (_, index) => {
      const y = 1 - 2 * (index + .5) / count
      const ring = Math.sqrt(1 - y * y)
      const angle = index * goldenAngle
      return {
        glyph: glyphs[(index * 29 + Math.floor(index / glyphs.length)) % glyphs.length],
        colorIndex: index % 4,
        x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring,
        dx: 0, dy: 0, vx: 0, vy: 0, sx: 0, sy: 0, depth: 0,
      }
    }),
  }
}

export function stepGlobe(globe, delta, pointer) {
  globe.angle += (.34 + globe.spin) * delta
  globe.spin *= Math.exp(-3 * delta)
  const cos = Math.cos(globe.angle)
  const sin = Math.sin(globe.angle)
  const cosTilt = Math.cos(tilt)
  const sinTilt = Math.sin(tilt)
  const smooth = 1 - Math.exp(-10 * delta)
  for (const point of globe.points) {
    const x = point.x * cos + point.z * sin
    const z = point.z * cos - point.x * sin
    const y = point.y * cosTilt - z * sinTilt
    point.depth = point.y * sinTilt + z * cosTilt
    const perspective = 1 / (1 - point.depth * .17)
    const sx = x * perspective
    const sy = y * perspective
    let repelX = 0
    let repelY = 0
    if (pointer) {
      const awayX = sx - pointer.x
      const awayY = sy - pointer.y
      const distance = Math.hypot(awayX, awayY)
      if (distance < .52 && distance > .001) {
        const strength = (.52 - distance) * .95 / distance
        repelX = awayX * strength
        repelY = awayY * strength
      }
    }
    point.vx += (repelX - point.dx) * 24 * delta
    point.vy += (repelY - point.dy) * 24 * delta
    point.vx *= Math.exp(-4.6 * delta)
    point.vy *= Math.exp(-4.6 * delta)
    point.dx += point.vx * delta
    point.dy += point.vy * delta
    point.sx = delta === 0 ? sx : point.sx + (sx - point.sx) * smooth
    point.sy = delta === 0 ? sy : point.sy + (sy - point.sy) * smooth
  }
}

export function scatterGlobe(globe, random = Math.random) {
  globe.spin = Math.min(6, globe.spin + 3.8)
  for (const point of globe.points) {
    const angle = Math.atan2(point.sy, point.sx) + (random() - .5) * 1.3
    const speed = 2.1 + random() * 2
    point.vx += Math.cos(angle) * speed
    point.vy += Math.sin(angle) * speed
  }
}
