import { useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'

export interface PointerTarget {
  x: number
  y: number
}

export interface StarFieldProps {
  /** Shared pointer ref. Values in -1..1 normalized device coords. */
  pointer?: MutableRefObject<PointerTarget>
  /** Inner bright-points count. */
  innerCount?: number
  /** Outer drei Stars count. */
  outerCount?: number
  /** Disable rotation/parallax (e.g., reduced motion). */
  staticMode?: boolean
}

function generateInnerPoints(count: number): Float32Array {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    // uniform sphere via rejection sampling on cube of radius 35
    let x: number, y: number, z: number, r: number
    do {
      x = (Math.random() * 2 - 1) * 35
      y = (Math.random() * 2 - 1) * 35
      z = (Math.random() * 2 - 1) * 35
      r = Math.sqrt(x * x + y * y + z * z)
    } while (r > 35 || r < 8)
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
  }
  return positions
}

export function StarField({
  pointer,
  innerCount = 800,
  outerCount = 5000,
  staticMode = false,
}: StarFieldProps) {
  const groupRef = useRef<THREE.Group>(null)

  const innerGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry()
    geom.setAttribute(
      'position',
      new THREE.BufferAttribute(generateInnerPoints(innerCount), 3),
    )
    return geom
  }, [innerCount])

  useFrame((_, delta) => {
    const g = groupRef.current
    if (!g || staticMode) return

    // Slow drift on Y
    g.rotation.y += delta * 0.02

    // Mouse parallax — lerp toward target rotation, never re-render
    if (pointer) {
      const targetX = pointer.current.y * 0.08
      const targetY = pointer.current.x * 0.08
      const k = 1 - Math.exp(-delta * 3) // frame-rate independent lerp
      g.rotation.x += (targetX - g.rotation.x) * k
      // Add small parallax offset to base Y rotation
      g.rotation.z += (targetY * 0.3 - g.rotation.z) * k
    }
  })

  return (
    <group ref={groupRef}>
      <Stars
        radius={100}
        depth={50}
        count={outerCount}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
      <points geometry={innerGeometry}>
        <pointsMaterial
          size={0.18}
          sizeAttenuation
          transparent
          opacity={0.95}
          color={'#ffffff'}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  )
}
