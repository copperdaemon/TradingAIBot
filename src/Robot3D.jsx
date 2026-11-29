import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'

const SCALE = 48

const STOP_GAP = 50
const FACE_LEFT = -Math.PI / 2 + 0.6
const FACE_RIGHT = Math.PI / 2 - 0.6

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
const smooth = (k) => k * k * (3 - 2 * k)
const lerp = (a, b, k) => a + (b - a) * k
const raiseAmt = (t, s, e) =>
  clamp((t - s) / 0.25, 0, 1) * (1 - clamp((t - (e - 0.25)) / 0.25, 0, 1))
const pokeAmt = (t, s, e) =>
  t >= s && t < e ? Math.abs(Math.sin(((t - s) / (e - s)) * Math.PI * 2)) : 0

function Robot({ anchor, onStatusTap, onProfitTap, onDone }) {
  const { size } = useThree()
  const root = useRef()
  const body = useRef()
  const legL = useRef()
  const legR = useRef()
  const armL = useRef()
  const armR = useRef()
  const tappedStatus = useRef(false)
  const tappedProfit = useRef(false)
  const startTime = useRef(null)
  const done = useRef(false)

  useFrame((state) => {
    if (done.current) return
    if (startTime.current === null) startTime.current = state.clock.elapsedTime
    const t = state.clock.elapsedTime - startTime.current
    const stopX = anchor.right + STOP_GAP
    const startX = size.width + 120
    const yStatus = anchor.statusBottom + 6
    const yProfit = anchor.profitBottom + 6

    if (t >= 13.5) {
      done.current = true
      onDone()
      return
    }

    let x = startX
    let y = yStatus
    let face = FACE_LEFT
    let walking = false

    if (t < 3.5) {
      x = lerp(startX, stopX, t / 3.5)
      walking = true
    } else if (t < 5.5) {
      x = stopX
    } else if (t < 7.5) {
      x = stopX
      y = lerp(yStatus, yProfit, (t - 5.5) / 2)
      walking = true
      if (t < 6) face = lerp(FACE_LEFT, 0, smooth((t - 5.5) / 0.5))
      else if (t < 7) face = 0
      else face = lerp(0, FACE_LEFT, smooth((t - 7) / 0.5))
    } else if (t < 9.3) {
      x = stopX
      y = yProfit
    } else if (t < 9.9) {
      x = stopX
      y = yProfit
      face = lerp(FACE_LEFT, FACE_RIGHT, smooth((t - 9.3) / 0.6))
    } else if (t < 13.4) {
      x = lerp(stopX, startX, (t - 9.9) / 3.5)
      y = yProfit
      face = FACE_RIGHT
      walking = true
    } else {
      x = startX
      y = yProfit
      face = FACE_RIGHT
    }

    const raise = Math.max(raiseAmt(t, 3.5, 5.2), raiseAmt(t, 7.5, 9.2))
    const poke = Math.max(pokeAmt(t, 3.9, 4.9), pokeAmt(t, 7.9, 8.9))

    if (t >= 4.15 && !tappedStatus.current) {
      tappedStatus.current = true
      onStatusTap()
    }
    if (t >= 8.15 && !tappedProfit.current) {
      tappedProfit.current = true
      onProfitTap()
    }

    const w = state.clock.elapsedTime * 9
    const swing = walking ? Math.sin(w) : 0

    legL.current.rotation.x = swing * 0.7
    legR.current.rotation.x = -swing * 0.7
    armR.current.rotation.x = -swing * 0.5
    armL.current.rotation.x = walking ? swing * 0.5 : (-Math.PI / 2) * raise
    armL.current.position.z = 0.3 * poke
    body.current.position.y = walking ? Math.abs(Math.sin(w)) * 0.05 : 0

    root.current.position.set(x - size.width / 2, size.height / 2 - y, 0)
    root.current.rotation.y = face
  })

  return (
    <group ref={root} scale={SCALE}>
      <group ref={body}>
        <mesh position={[0, 0.85, 0]}>
          <capsuleGeometry args={[0.38, 0.3, 8, 16]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.35} />
        </mesh>
        <RoundedBox args={[0.5, 0.12, 0.05]} radius={0.05} smoothness={4} position={[0, 0.85, 0.37]}>
          <meshStandardMaterial color="#0EA5E9" />
        </RoundedBox>

        <RoundedBox args={[1.1, 0.85, 0.9]} radius={0.28} smoothness={6} position={[0, 1.8, 0]}>
          <meshStandardMaterial color="#E0F2FE" roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.9, 0.55, 0.06]} radius={0.1} smoothness={4} position={[0, 1.8, 0.43]}>
          <meshStandardMaterial color="#0B2A5B" roughness={0.2} />
        </RoundedBox>
        <mesh position={[-0.2, 1.85, 0.47]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#7DD3FC" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0.2, 1.85, 0.47]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#7DD3FC" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0, 1.72, 0.47]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.1, 0.02, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#7DD3FC" emissiveIntensity={0.8} />
        </mesh>

        <mesh position={[0.58, 1.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>
        <mesh position={[-0.58, 1.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>

        <mesh position={[0, 2.35, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.25, 8]} />
          <meshStandardMaterial color="#7DD3FC" />
        </mesh>
        <mesh position={[0, 2.55, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#7DD3FC" emissiveIntensity={1} />
        </mesh>

        <group ref={armL} position={[0.55, 1.05, 0]}>
          <mesh position={[0, -0.31, 0]}>
            <capsuleGeometry args={[0.11, 0.4, 6, 12]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.66, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#E0F2FE" />
          </mesh>
        </group>
        <group ref={armR} position={[-0.55, 1.05, 0]}>
          <mesh position={[0, -0.31, 0]}>
            <capsuleGeometry args={[0.11, 0.4, 6, 12]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.66, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#E0F2FE" />
          </mesh>
        </group>

        <group ref={legL} position={[0.2, 0.4, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.1, 0.2, 6, 12]} />
            <meshStandardMaterial color="#E0F2FE" />
          </mesh>
        </group>
        <group ref={legR} position={[-0.2, 0.4, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.1, 0.2, 6, 12]} />
            <meshStandardMaterial color="#E0F2FE" />
          </mesh>
        </group>
      </group>
    </group>
  )
}

export default function Robot3D({ anchor, onStatusTap, onProfitTap, onDone }) {
  return (
    <Canvas
      orthographic
      camera={{ zoom: 1, position: [0, 0, 1000], near: 0.1, far: 5000 }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[200, 400, 600]} intensity={2.4} />
      <Robot
        anchor={anchor}
        onStatusTap={onStatusTap}
        onProfitTap={onProfitTap}
        onDone={onDone}
      />
    </Canvas>
  )
}