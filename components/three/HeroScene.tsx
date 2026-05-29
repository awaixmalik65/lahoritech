'use client'
import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 200
const CONNECT_DIST_SQ = 16
const MAX_LINES = 800

function ParticleField() {
  const groupRef   = useRef<THREE.Group>(null)
  const lineGeoRef = useRef<THREE.BufferGeometry>(null)
  const mouse      = useRef({ x: 0, y: 0 })
  const { camera } = useThree()

  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return arr
  }, [])

  const lineBuf = useMemo(() => new Float32Array(MAX_LINES * 6), [])

  useEffect(() => {
    if (!lineGeoRef.current) return
    const attr = new THREE.BufferAttribute(lineBuf, 3)
    attr.setUsage(THREE.DynamicDrawUsage)
    lineGeoRef.current.setAttribute('position', attr)

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [lineBuf])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.04
      groupRef.current.rotation.x += delta * 0.01
    }

    camera.position.x += (mouse.current.x  * 1.5 - camera.position.x) * 0.04
    camera.position.y += (-mouse.current.y * 1.5 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)

    if (!lineGeoRef.current?.attributes.position) return
    let lineIdx = 0
    for (let i = 0; i < PARTICLE_COUNT && lineIdx < MAX_LINES; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT && lineIdx < MAX_LINES; j++) {
        const dx = positions[i*3]   - positions[j*3]
        const dy = positions[i*3+1] - positions[j*3+1]
        const dz = positions[i*3+2] - positions[j*3+2]
        if (dx*dx + dy*dy + dz*dz < CONNECT_DIST_SQ) {
          lineBuf[lineIdx*6]   = positions[i*3];   lineBuf[lineIdx*6+1] = positions[i*3+1]; lineBuf[lineIdx*6+2] = positions[i*3+2]
          lineBuf[lineIdx*6+3] = positions[j*3];   lineBuf[lineIdx*6+4] = positions[j*3+1]; lineBuf[lineIdx*6+5] = positions[j*3+2]
          lineIdx++
        }
      }
    }
    const posAttr = lineGeoRef.current.attributes.position as THREE.BufferAttribute
    posAttr.needsUpdate = true
    lineGeoRef.current.setDrawRange(0, lineIdx * 2)
  })

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={positions} count={PARTICLE_COUNT} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#C9A84C" sizeAttenuation transparent opacity={0.85} />
      </points>
      <lineSegments>
        <bufferGeometry ref={lineGeoRef} />
        <lineBasicMaterial color="#C9A84C" transparent opacity={0.15} />
      </lineSegments>
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: false, alpha: true }}
    >
      <ParticleField />
    </Canvas>
  )
}
