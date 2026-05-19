'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from 'next-themes'

function FloatingShape({
  geometry,
  color,
  position,
  scale = 1,
  speed = 1,
  distort = 0.3,
}: {
  geometry: THREE.BufferGeometry
  color: string
  position: [number, number, number]
  scale?: number
  speed?: number
  distort?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5
  })

  return (
    <Float speed={speed * 0.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <primitive object={geometry} />
        <MeshDistortMaterial
          color={color}
          roughness={0.2}
          metalness={0.1}
          distort={distort}
          speed={speed * 0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  )
}

function Scene({ isDark }: { isDark: boolean }) {
  const shapes = useMemo(() => {
    const colors = isDark
      ? ['#6366f1', '#8b5cf6', '#3b82f6', '#06b6d4', '#a855f7']
      : ['#4f46e5', '#7c3aed', '#2563eb', '#0891b2', '#9333ea']

    return [
      {
        geometry: new THREE.TorusKnotGeometry(1, 0.3, 128, 16),
        color: colors[0],
        position: [-7, 3, -5] as [number, number, number],
        scale: 1.5,
        speed: 0.8,
        distort: 0.4,
      },
      {
        geometry: new THREE.IcosahedronGeometry(0.8, 0),
        color: colors[1],
        position: [6, -2, -8] as [number, number, number],
        scale: 1.8,
        speed: 0.6,
        distort: 0.3,
      },
      {
        geometry: new THREE.OctahedronGeometry(0.7),
        color: colors[2],
        position: [5, 4, -10] as [number, number, number],
        scale: 1.4,
        speed: 1,
        distort: 0.5,
      },
      {
        geometry: new THREE.TorusGeometry(0.8, 0.25, 32, 64),
        color: colors[3],
        position: [-5, -3, -12] as [number, number, number],
        scale: 2,
        speed: 0.7,
        distort: 0.2,
      },
      {
        geometry: new THREE.DodecahedronGeometry(0.6),
        color: colors[4],
        position: [0, -4, -15] as [number, number, number],
        scale: 2.2,
        speed: 0.5,
        distort: 0.35,
      },
      {
        geometry: new THREE.TorusKnotGeometry(0.5, 0.15, 64, 8),
        color: colors[0],
        position: [-8, -1, -18] as [number, number, number],
        scale: 2.5,
        speed: 0.9,
        distort: 0.3,
      },
    ]
  }, [isDark])

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} />
      <pointLight position={[0, 0, 0]} intensity={0.5} color={isDark ? '#6366f1' : '#4f46e5'} />

      {shapes.map((s, i) => (
        <FloatingShape key={i} {...s} />
      ))}
    </>
  )
}

function SceneLoader() {
  const { resolvedTheme } = useTheme()

  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="pointer-events-none"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    >
      <Scene isDark={resolvedTheme === 'dark'} />
    </Canvas>
  )
}

export default SceneLoader
