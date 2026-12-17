import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export default function HeroArt() {
  const holder = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = holder.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.32
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 9.6)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    const env = pmrem.fromScene(room, 0.05)
    scene.environment = env.texture
    room.dispose()
    pmrem.dispose()

    const group = new THREE.Group()
    scene.add(group)

    // Primary metallic/iridescent sculpture
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.41, 240, 40, 2, 3)
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xa4bbff,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      iridescence: 0.65,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.75,
    })
    const mesh = new THREE.Mesh(geometry, material)
    group.add(mesh)

    // Fine architectural halo ring orbiting the sculpture
    const ringGeo = new THREE.TorusGeometry(2.68, 0.012, 16, 160)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x99b3ff,
      transparent: true,
      opacity: 0.34,
    })
    const haloRing = new THREE.Mesh(ringGeo, ringMat)
    haloRing.rotation.x = Math.PI * 0.36
    haloRing.rotation.y = Math.PI * 0.14
    group.add(haloRing)

    // Second delicate tilted orbit ring
    const ringGeo2 = new THREE.TorusGeometry(3.05, 0.008, 12, 160)
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x7ee8af,
      transparent: true,
      opacity: 0.16,
    })
    const haloRing2 = new THREE.Mesh(ringGeo2, ringMat2)
    haloRing2.rotation.x = -Math.PI * 0.32
    haloRing2.rotation.z = Math.PI * 0.25
    group.add(haloRing2)

    // Softly glowing orbital dust particles
    const particleCount = 68
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const r = 2.5 + Math.random() * 1.55
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xcbd8ff,
      size: 0.048,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Dynamic luxury lighting rig
    const keyLight = new THREE.DirectionalLight(0xd4e2ff, 3.6)
    keyLight.position.set(3.4, 5.2, 5)
    scene.add(keyLight)

    const blueLight = new THREE.PointLight(0x526cff, 40, 15)
    blueLight.position.set(-3.2, -2.2, 3.2)
    scene.add(blueLight)

    const accentLight = new THREE.PointLight(0x88b4ff, 26, 12)
    accentLight.position.set(3.2, 2.1, -2.2)
    scene.add(accentLight)

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let frame = 0
    let active = true
    let visible = true
    const start = performance.now()

    const pointer = (e: PointerEvent) => {
      targetX = (e.clientX / innerWidth - 0.5) * 0.85
      targetY = (e.clientY / innerHeight - 0.5) * 0.7
    }

    const resize = () => {
      if (!el.clientWidth || !el.clientHeight) return
      camera.aspect = el.clientWidth / el.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(el.clientWidth, el.clientHeight, false)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(el)

    const draw = (now: number) => {
      if (!active) return
      if (visible && !document.hidden) {
        const t = (now - start) / 1000
        // Smooth inertial tracking for tactile luxury weight
        currentX += (targetX - currentX) * 0.055
        currentY += (targetY - currentY) * 0.055

        group.rotation.x = 0.28 + Math.sin(t * 0.36) * 0.18 + currentY
        group.rotation.y = t * 0.26 + currentX
        group.rotation.z = 0.26 + Math.sin(t * 0.26) * 0.16
        group.position.y = Math.sin(t * 0.52) * 0.15

        haloRing.rotation.z = t * 0.18
        haloRing2.rotation.y = -t * 0.14

        particles.rotation.y = -t * 0.09 + currentX * 0.35
        particles.rotation.x = Math.sin(t * 0.2) * 0.12 + currentY * 0.25

        blueLight.position.x = -3.2 + Math.sin(t * 0.6) * 0.7
        blueLight.position.y = -2.2 + Math.cos(t * 0.5) * 0.6

        renderer.render(scene, camera)
      }
      frame = requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', pointer, { passive: true })
    frame = requestAnimationFrame(draw)
    setReady(true)

    return () => {
      active = false
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', pointer)
      geometry.dispose()
      material.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      ringGeo2.dispose()
      ringMat2.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      env.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div className={'hero-art ' + (ready ? 'rendered' : '')} aria-hidden="true">
      <div className="art-orbit orbit-1" />
      <div className="art-orbit orbit-2" />
      <div className="art-core" />
      <div className="webgl" ref={holder} />
    </div>
  )
}
