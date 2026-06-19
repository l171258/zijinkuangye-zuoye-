<template>
  <div class="particle-container">
    <canvas ref="canvasRef" class="particle-canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvasRef = ref(null)
let animationId = null
let particles = []
let orbits = []
let spherePoints = []

const createSpherePoints = (radius, segments) => {
  const points = []
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI
    for (let j = 0; j < segments; j++) {
      const phi = (j / segments) * Math.PI * 2
      points.push({
        x: radius * Math.sin(theta) * Math.cos(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(theta)
      })
    }
  }
  return points
}

const createParticles = (width, height) => {
  const centerX = width / 2
  const centerY = height / 2
  const baseRadius = Math.min(width, height) * 0.25
  
  particles = []
  const particleCount = 150
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2
    const orbitRadius = baseRadius * (0.8 + Math.random() * 0.4)
    const heightOffset = (Math.random() - 0.5) * baseRadius * 0.3
    particles.push({
      angle: angle,
      orbitRadius: orbitRadius,
      heightOffset: heightOffset,
      speed: (0.5 + Math.random() * 0.5) * 0.005,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3
    })
  }
  
  orbits = []
  const orbitCount = 6
  for (let i = 0; i < orbitCount; i++) {
    orbits.push({
      radius: baseRadius * (0.6 + i * 0.1),
      tilt: (i % 2 === 0 ? 1 : -1) * (0.3 + Math.random() * 0.2),
      speed: (0.8 + Math.random() * 0.4) * 0.003,
      rotation: Math.random() * Math.PI * 2
    })
  }
  
  spherePoints = createSpherePoints(baseRadius * 0.5, 12)
}

const project3D = (x, y, z, centerX, centerY, rotationX, rotationY) => {
  const cosX = Math.cos(rotationX)
  const sinX = Math.sin(rotationX)
  const cosY = Math.cos(rotationY)
  const sinY = Math.sin(rotationY)
  
  const y1 = y * cosX - z * sinX
  const z1 = y * sinX + z * cosX
  
  const x2 = x * cosY + z1 * sinY
  const z2 = -x * sinY + z1 * cosY
  
  const scale = 300 / (300 + z2)
  
  return {
    x: centerX + x2 * scale,
    y: centerY + y1 * scale,
    z: z2,
    scale: scale
  }
}

const animate = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const width = canvas.width
  const height = canvas.height
  const centerX = width / 2
  const centerY = height / 2
  
  ctx.clearRect(0, 0, width, height)
  
  const time = Date.now() * 0.001
  const rotationX = Math.sin(time * 0.3) * 0.3 + 0.5
  const rotationY = time * 0.5
  
  orbits.forEach(orbit => {
    orbit.rotation += orbit.speed
    
    ctx.beginPath()
    for (let i = 0; i <= 100; i++) {
      const angle = (i / 100) * Math.PI * 2 + orbit.rotation
      const x = orbit.radius * Math.cos(angle)
      const y = orbit.radius * Math.sin(angle) * orbit.tilt
      const z = orbit.radius * Math.sin(angle) * Math.cos(Math.asin(orbit.tilt))
      
      const projected = project3D(x, y, z, centerX, centerY, rotationX, rotationY)
      
      if (i === 0) {
        ctx.moveTo(projected.x, projected.y)
      } else {
        ctx.lineTo(projected.x, projected.y)
      }
    }
    
    ctx.strokeStyle = 'hsla(45, 80%, 60%, 0.15)'
    ctx.lineWidth = 1
    ctx.stroke()
  })
  
  particles.sort((a, b) => {
    const x1 = a.orbitRadius * Math.cos(a.angle)
    const y1 = a.heightOffset
    const z1 = a.orbitRadius * Math.sin(a.angle)
    const x2 = b.orbitRadius * Math.cos(b.angle)
    const y2 = b.heightOffset
    const z2 = b.orbitRadius * Math.sin(b.angle)
    
    const p1 = project3D(x1, y1, z1, centerX, centerY, rotationX, rotationY)
    const p2 = project3D(x2, y2, z2, centerX, centerY, rotationX, rotationY)
    
    return p1.z - p2.z
  })
  
  particles.forEach(particle => {
    particle.angle += particle.speed
    
    const x = particle.orbitRadius * Math.cos(particle.angle)
    const y = particle.heightOffset + Math.sin(time * 2 + particle.angle) * 10
    const z = particle.orbitRadius * Math.sin(particle.angle)
    
    const projected = project3D(x, y, z, centerX, centerY, rotationX, rotationY)
    
    const pulse = Math.sin(time * 3 + particle.angle) * 0.3 + 0.7
    const currentOpacity = particle.opacity * pulse * projected.scale
    const currentSize = particle.size * projected.scale
    
    if (projected.z > -200) {
      const gradient = ctx.createRadialGradient(
        projected.x, projected.y, 0,
        projected.x, projected.y, currentSize * 4
      )
      gradient.addColorStop(0, `hsla(45, 90%, 65%, ${currentOpacity})`)
      gradient.addColorStop(0.5, `hsla(45, 80%, 55%, ${currentOpacity * 0.3})`)
      gradient.addColorStop(1, `hsla(45, 80%, 55%, 0)`)
      
      ctx.beginPath()
      ctx.arc(projected.x, projected.y, currentSize * 4, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()
      
      ctx.beginPath()
      ctx.arc(projected.x, projected.y, currentSize * 0.5, 0, Math.PI * 2)
      ctx.fillStyle = `hsla(45, 90%, 75%, ${currentOpacity})`
      ctx.fill()
    }
  })
  
  const sphereRadius = Math.min(width, height) * 0.12
  const spherePointsProjected = spherePoints.map(p => {
    return project3D(
      p.x * sphereRadius,
      p.y * sphereRadius,
      p.z * sphereRadius,
      centerX, centerY, rotationX, rotationY
    )
  })
  
  spherePointsProjected.sort((a, b) => a.z - b.z)
  
  spherePointsProjected.forEach((p, i) => {
    const opacity = Math.max(0.1, Math.min(0.6, (p.z + 100) / 200))
    
    if (p.z > -100) {
      const gradient = ctx.createRadialGradient(
        p.x, p.y, 0,
        p.x, p.y, p.scale * 8
      )
      gradient.addColorStop(0, `hsla(45, 90%, 70%, ${opacity})`)
      gradient.addColorStop(1, `hsla(45, 80%, 55%, 0)`)
      
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.scale * 8, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()
      
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.scale * 2, 0, Math.PI * 2)
      ctx.fillStyle = `hsla(45, 95%, 80%, ${opacity})`
      ctx.fill()
    }
  })
  
  for (let i = 0; i < spherePoints.length; i++) {
    for (let j = i + 1; j < spherePoints.length; j++) {
      const dx = spherePoints[i].x - spherePoints[j].x
      const dy = spherePoints[i].y - spherePoints[j].y
      const dz = spherePoints[i].z - spherePoints[j].z
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)
      
      if (distance < sphereRadius * 0.5) {
        const p1 = project3D(
          spherePoints[i].x * sphereRadius,
          spherePoints[i].y * sphereRadius,
          spherePoints[i].z * sphereRadius,
          centerX, centerY, rotationX, rotationY
        )
        const p2 = project3D(
          spherePoints[j].x * sphereRadius,
          spherePoints[j].y * sphereRadius,
          spherePoints[j].z * sphereRadius,
          centerX, centerY, rotationX, rotationY
        )
        
        if (p1.z > -100 && p2.z > -100) {
          const avgZ = (p1.z + p2.z) / 2
          const opacity = Math.max(0.05, Math.min(0.2, (avgZ + 100) / 200))
          
          ctx.beginPath()
          ctx.moveTo(p1.x, p1.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.strokeStyle = `hsla(45, 85%, 65%, ${opacity})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }
  }
  
  const centerGlow = ctx.createRadialGradient(
    centerX, centerY, 0,
    centerX, centerY, sphereRadius * 2
  )
  centerGlow.addColorStop(0, 'hsla(45, 90%, 70%, 0.3)')
  centerGlow.addColorStop(0.5, 'hsla(45, 80%, 55%, 0.1)')
  centerGlow.addColorStop(1, 'hsla(45, 80%, 55%, 0)')
  
  ctx.beginPath()
  ctx.arc(centerX, centerY, sphereRadius * 2, 0, Math.PI * 2)
  ctx.fillStyle = centerGlow
  ctx.fill()
  
  animationId = requestAnimationFrame(animate)
}

const handleResize = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  createParticles(canvas.width, canvas.height)
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  createParticles(canvas.width, canvas.height)
  animate()
  
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.particle-container {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.particle-canvas {
  position: absolute;
  inset: 0;
}
</style>