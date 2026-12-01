import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function ReflectionEnvironment() {
  const { gl, scene } = useThree()
  const environment = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const texture = pmrem.fromScene(room, 0.04).texture
    room.dispose()
    pmrem.dispose()
    return texture
  }, [gl])

  useEffect(() => {
    scene.environment = environment
    return () => {
      if (scene.environment === environment) scene.environment = null
      environment.dispose()
    }
  }, [environment, scene])

  return null
}

function useSceneVisibility(containerRef) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let intersectsViewport = false
    const updateVisibility = () => {
      setIsVisible(intersectsViewport && !document.hidden)
    }
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        intersectsViewport = entry.isIntersecting
        updateVisibility()
      }, { rootMargin: '120px 0px' })
      : null
    const handleVisibilityChange = () => updateVisibility()

    if (observer) observer.observe(container)
    else intersectsViewport = true
    document.addEventListener('visibilitychange', handleVisibilityChange)
    updateVisibility()

    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [containerRef])

  return isVisible
}

function AmbientParticles() {
  const points = useRef(null)
  const positions = useMemo(() => {
    const count = 34
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const progress = (index + 0.5) / count
      const angle = index * Math.PI * (3 - Math.sqrt(5))
      const radius = 2.7 * Math.sqrt(1 - (2 * progress - 1) ** 2)
      values[index * 3] = Math.cos(angle) * radius
      values[index * 3 + 1] = (2 * progress - 1) * 2.7
      values[index * 3 + 2] = Math.sin(angle) * radius
    }
    return values
  }, [])

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += Math.min(delta, 0.05) * 0.008
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#dce2e9"
        size={0.015}
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function Sculpture() {
  const sculpture = useRef(null)
  const orbit = useRef(null)
  const keyLight = useRef(null)
  const elapsed = useRef(0)

  useFrame((state, delta) => {
    if (!sculpture.current) return
    const frameDelta = Math.min(delta, 0.05)
    elapsed.current += frameDelta
    const time = elapsed.current
    const pointerX = state.pointer.x * 0.14
    const pointerY = state.pointer.y * 0.1
    const idleTurn = Math.sin(time * 0.18) * 0.035

    sculpture.current.rotation.y = THREE.MathUtils.damp(
      sculpture.current.rotation.y,
      -0.42 + pointerX + idleTurn,
      1.8,
      frameDelta,
    )
    sculpture.current.rotation.x = THREE.MathUtils.damp(
      sculpture.current.rotation.x,
      0.18 - pointerY + Math.sin(time * 0.14) * 0.018,
      1.8,
      frameDelta,
    )
    sculpture.current.rotation.z = THREE.MathUtils.damp(
      sculpture.current.rotation.z,
      0.06 + Math.cos(time * 0.15) * 0.012,
      1.8,
      frameDelta,
    )
    sculpture.current.position.y = THREE.MathUtils.damp(
      sculpture.current.position.y,
      Math.sin(time * 0.26) * 0.035,
      1.6,
      frameDelta,
    )
    if (orbit.current) orbit.current.rotation.z += frameDelta * 0.018
    if (keyLight.current) {
      keyLight.current.position.x = THREE.MathUtils.damp(
        keyLight.current.position.x,
        2.8 + pointerX * 1.2,
        1.7,
        frameDelta,
      )
      keyLight.current.position.y = THREE.MathUtils.damp(
        keyLight.current.position.y,
        3.2 + pointerY,
        1.7,
        frameDelta,
      )
    }
  })

  return (
    <>
      <ReflectionEnvironment />
      <CinematicCamera />
      <ambientLight intensity={0.3} />
      <hemisphereLight args={['#e1e4e6', '#30343a', 0.28]} />
      <directionalLight ref={keyLight} position={[2.8, 3.2, 5]} intensity={1} color="#f4f4f1" />
      <pointLight position={[-4, -2, 2]} intensity={3} color="#8292a8" />
      <pointLight position={[2, -3, -3]} intensity={2.4} color="#ffffff" />
      <group ref={sculpture} rotation={[0.18, -0.42, 0.06]} scale={0.88}>
        <mesh>
          <torusKnotGeometry args={[0.92, 0.29, 220, 32, 2, 3]} />
          <meshStandardMaterial
            color="#b4b8bc"
            metalness={0.88}
            roughness={0.32}
            envMapIntensity={0.72}
          />
        </mesh>
        <mesh scale={0.58}>
          <icosahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#9ba2a8"
            metalness={0.72}
            roughness={0.29}
            clearcoat={0.45}
            clearcoatRoughness={0.24}
            envMapIntensity={0.7}
          />
        </mesh>
        <mesh rotation={[0.85, 0.3, 0.6]} scale={0.88}>
          <torusGeometry args={[1.42, 0.018, 12, 144]} />
          <meshStandardMaterial color="#aeb6bf" metalness={0.82} roughness={0.38} envMapIntensity={0.72} />
        </mesh>
        <mesh rotation={[1.25, 0.15, -0.25]} scale={0.72}>
          <torusGeometry args={[1.56, 0.012, 10, 144]} />
          <meshStandardMaterial color="#7f8994" metalness={0.8} roughness={0.42} envMapIntensity={0.68} />
        </mesh>
      </group>
      <group ref={orbit} rotation={[0.16, 0.2, 0.38]} scale={1.08}>
        {[0.4, 1.0, 1.8].map((offset) => (
          <mesh key={offset} position={[Math.cos(offset) * 1.6, Math.sin(offset) * 0.18, offset - 0.9]}>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshStandardMaterial color="#eef1f3" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
      </group>
      <AmbientParticles />
    </>
  )
}

function CinematicCamera() {
  const { camera } = useThree()

  useFrame((state, delta) => {
    const frameDelta = Math.min(delta, 0.05)
    camera.position.x = THREE.MathUtils.damp(camera.position.x, state.pointer.x * 0.06, 1.4, frameDelta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, state.pointer.y * 0.04, 1.4, frameDelta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 5, 1.2, frameDelta)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function StaticSculpture() {
  return <div className="sculpture-fallback" aria-hidden="true"><span /></div>
}

export default function MetallicSculpture() {
  const sceneRef = useRef(null)
  const isVisible = useSceneVisibility(sceneRef)

  return (
    <div className="sculpture-scene" ref={sceneRef}>
      <Canvas
        className="sculpture-canvas"
        camera={{ position: [0, 0, 5], fov: 40 }}
        dpr={[1, 1.4]}
        frameloop={isVisible ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<StaticSculpture />}
      >
        <Sculpture />
      </Canvas>
    </div>
  )
}
