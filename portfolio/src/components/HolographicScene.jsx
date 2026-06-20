import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/* ── Rotating Wireframe Icosahedron ── */
function WireframeIcosahedron() {
  const meshRef = useRef()
  const edgesRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.08
      meshRef.current.rotation.y = t * 0.12
    }
    if (edgesRef.current) {
      edgesRef.current.rotation.x = t * 0.08
      edgesRef.current.rotation.y = t * 0.12
    }
  })

  const geo = useMemo(() => new THREE.IcosahedronGeometry(2.2, 1), [])
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  return (
    <group>
      <mesh ref={meshRef} geometry={geo}>
        <meshBasicMaterial color="#081229" transparent opacity={0.3} />
      </mesh>
      <lineSegments ref={edgesRef} geometry={edgesGeo}>
        <lineBasicMaterial color="#00D9FF" transparent opacity={0.35} />
      </lineSegments>
    </group>
  )
}

/* ── Smaller Rotating Wireframe Ring ── */
function WireframeRing({ position, rotationSpeed = 0.05, size = 1.2 }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.x = t * rotationSpeed * 1.5
      ref.current.rotation.z = t * rotationSpeed
    }
  })

  const geo = useMemo(() => new THREE.TorusGeometry(size, 0.02, 8, 40), [size])
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  return (
    <lineSegments ref={ref} geometry={edgesGeo} position={position}>
      <lineBasicMaterial color="#00D9FF" transparent opacity={0.15} />
    </lineSegments>
  )
}

/* ── Galaxy Particle System (Faux Spiral Galaxy) ── */
function GalaxyParticles({ count = 800 }) {
  const ref = useRef()

  // Generate particles arranged in a slight spiral galaxy structure
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const arms = 2
    const radius = 10

    for (let i = 0; i < count; i++) {
      // Distance from center
      const r = Math.random() * radius
      
      // Spiral arm math
      const armAngle = ((i % arms) * 2 * Math.PI) / arms
      const spiralAngle = r * 0.8 // How tight the spiral winds
      const angle = armAngle + spiralAngle + (Math.random() - 0.5) * 0.4
      
      // Convert polar to cartesian coordinates with random noise
      pos[i * 3] = Math.cos(angle) * r + (Math.random() - 0.5) * 0.4
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.8 // Flattened galaxy disk
      pos[i * 3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * 0.4
    }
    return pos
  }, [count])

  // Slow rotation and tilt to give a realistic cosmic feel
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.y = t * 0.03
    }
  })

  return (
    <points ref={ref} rotation={[0.4, 0, 0.2]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00D9FF"
        size={0.025}
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ── Scanning Grid Plane ── */
function ScanGrid() {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.position.y = -3 + Math.sin(t * 0.3) * 0.3
    }
  })

  return (
    <group ref={ref}>
      <gridHelper
        args={[20, 20, '#00D9FF', '#00D9FF']}
        position={[0, 0, 0]}
        material-opacity={0.06}
        material-transparent={true}
      />
    </group>
  )
}

/* ── Main Scene Export ── */
export default function HolographicScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00D9FF" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#00D9FF" />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <WireframeIcosahedron />
      </Float>

      <WireframeRing position={[0, 0, 0]} rotationSpeed={0.03} size={3.5} />
      <WireframeRing position={[0, 0, 0]} rotationSpeed={-0.02} size={4.2} />

      <GalaxyParticles count={600} />
      <ScanGrid />
    </Canvas>
  )
}
