import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { MeshStandardMaterial } from 'three'
import { Font } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import fontData from '../../../assets/landing-v3/fonts/instrument-serif.typeface.json'
import { useLetters } from '../hooks/useLetters'

const font = new Font(fontData)
const DEPTH = 0.24
const GRAVITY = 22

// One gold material and one marble material for the whole scene
const gold = new MeshStandardMaterial({ color: '#efc15e', metalness: 1, roughness: 0.2, envMapIntensity: 1.25 })
const marble = new MeshStandardMaterial({ color: '#f3efe6', metalness: 0, roughness: 0.28 })

// Letter shapes are built once per character and reused. Each is centred on its own x/z so it
// tumbles around its middle; `cx` puts it back in place, `ha` is how far the next letter starts.
const glyphCache = new Map()
function glyph(ch) {
  if (glyphCache.has(ch)) return glyphCache.get(ch)
  const data = fontData.glyphs[ch]
  let entry = null
  if (data) {
    const ha = data.ha / fontData.resolution
    if (ch.trim()) {
      const geo = new TextGeometry(ch, {
        font,
        size: 1,
        depth: DEPTH,
        curveSegments: 10,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.016,
        bevelSegments: 3,
      })
      geo.computeBoundingBox()
      const bb = geo.boundingBox
      const cx = (bb.min.x + bb.max.x) / 2
      geo.translate(-cx, 0, -DEPTH / 2)
      entry = { geo, cx, ha }
    } else {
      entry = { geo: null, cx: 0, ha }
    }
  }
  glyphCache.set(ch, entry)
  return entry
}

// The 3D stage: transparent canvas, so the section's paper colour shows through
function GoldNameScene({ name, active }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 2]}
      camera={{ position: [0, 1.5, 6.6], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0.45, 0)}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 6, 4]} intensity={1.2} />
      <Studio />
      <Word name={name} />
      <ContactShadows position={[0, -0.36, 0]} opacity={0.32} scale={16} blur={2.6} far={2.5} color="#5a4520" />
    </Canvas>
  )
}

// Soft studio lights the gold reflects. The top strip slowly sweeps sideways for a moving glint.
function Studio() {
  const sweep = useRef(null)
  useFrame(({ clock }) => {
    if (sweep.current) sweep.current.position.x = Math.sin(clock.elapsedTime * 0.6) * 6
  })
  return (
    <Environment resolution={256} frames={Infinity}>
      <color attach="background" args={['#7a6440']} />
      <Lightformer form="rect" intensity={3} color="#fff6e0" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[12, 3, 1]} />
      <Lightformer ref={sweep} form="rect" intensity={6} color="#ffffff" position={[0, 2, 6]} scale={[1.2, 8, 1]} />
      <Lightformer form="rect" intensity={1.5} color="#ffd9a0" position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
      <Lightformer form="rect" intensity={1.5} color="#ffe7c2" position={[6, 1, 0]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
      <Lightformer form="ring" intensity={2} color="#ffb85c" position={[0, -3, 4]} scale={4} />
    </Environment>
  )
}

// The name: letters side by side on a marble slab. The whole piece leans toward the pointer
// and shrinks to fit narrow screens.
function Word({ name }) {
  const { letters, gone } = useLetters(name)
  const group = useRef(null)
  const slab = useRef(null)
  const width = useThree((s) => s.viewport.width)

  // Where each letter should stand (leaving letters keep their last spot)
  const layout = useMemo(() => {
    const live = letters.filter((l) => !l.leaving && glyph(l.ch))
    const total = live.reduce((w, l) => w + glyph(l.ch).ha, 0)
    let pen = -total / 2
    const xs = {}
    for (const l of live) {
      const g = glyph(l.ch)
      xs[l.id] = pen + g.cx
      pen += g.ha
    }
    return { xs, total }
  }, [letters])

  useFrame(({ pointer, clock }, dt) => {
    const k = Math.min(1, dt * 4)
    const g = group.current
    const fit = Math.min(1, (width * 0.82) / Math.max(layout.total + 1, 3))
    g.scale.setScalar(g.scale.x + (fit - g.scale.x) * k)
    g.rotation.y += (pointer.x * 0.45 + Math.sin(clock.elapsedTime * 0.5) * 0.06 - g.rotation.y) * k
    g.rotation.x += (-pointer.y * 0.08 - g.rotation.x) * k
    const s = slab.current
    s.scale.x += (Math.max(layout.total + 1.2, 3) - s.scale.x) * k
  })

  return (
    <group ref={group}>
      {/* Marble slab with a thin gold inlay along the front */}
      <group ref={slab} scale-x={3}>
        <RoundedBox args={[1, 0.34, 1.6]} radius={0.04} smoothness={3} position-y={-0.17} material={marble} />
        <mesh position={[0, -0.17, 0.805]} material={gold}>
          <boxGeometry args={[0.96, 0.03, 0.01]} />
        </mesh>
      </group>
      {letters.map((l) => (
        <Letter key={l.id} letter={l} x={layout.xs[l.id]} onGone={gone} />
      ))}
    </group>
  )
}

// One gold letter: drops from above with a bounce, slides when the word re-centres,
// jumps when tapped and flies off when deleted. A gold ring ripples where it lands.
function Letter({ letter, x, onGone }) {
  const g = glyph(letter.ch)
  const mesh = useRef(null)
  const ring = useRef(null)
  const s = useRef(null)

  useFrame((_, delta) => {
    const m = mesh.current
    if (!m) return
    // Start somewhere above the slab, tumbled
    if (!s.current) {
      s.current = {
        wait: letter.delay,
        x: x ?? 0,
        y: 4 + Math.random() * 1.5,
        vy: 0,
        rx: (Math.random() - 0.5) * 2.2,
        rz: (Math.random() - 0.5) * 1.4,
        spin: 0,
        scale: 1,
        ripple: 1,
        done: false,
      }
    }
    const st = s.current
    const dt = Math.min(delta, 1 / 30)
    if (st.wait > 0) {
      st.wait -= dt
      m.visible = false
      return
    }
    m.visible = true

    if (letter.leaving) {
      st.vy += 16 * dt
      st.y += st.vy * dt
      st.spin += dt * 9
      st.scale -= dt * 1.8
      if (st.scale <= 0 && !st.done) {
        st.done = true
        onGone(letter.id)
      }
    } else {
      st.vy -= GRAVITY * dt
      st.y += st.vy * dt
      if (st.y <= 0) {
        st.y = 0
        if (st.vy < -2) {
          if (st.vy < -5) st.ripple = 0 // a hard landing sends a ripple
          st.vy = -st.vy * 0.3
        } else st.vy = 0
      }
      const settle = Math.min(1, dt * (st.y > 0.05 ? 2.5 : 9))
      st.rx -= st.rx * settle
      st.rz -= st.rz * settle
      st.spin -= st.spin * settle
      st.x += ((x ?? st.x) - st.x) * Math.min(1, dt * 10)
    }

    m.position.set(st.x, st.y, 0)
    m.rotation.set(st.rx, st.spin, st.rz)
    m.scale.setScalar(Math.max(0.001, st.scale))

    if (ring.current) {
      st.ripple = Math.min(1, st.ripple + dt * 1.6)
      ring.current.position.x = st.x
      ring.current.scale.setScalar(0.2 + st.ripple * 1.1)
      ring.current.material.opacity = (1 - st.ripple) * 0.7
    }
  })

  if (!g?.geo) return null
  const jump = (e) => {
    e.stopPropagation()
    const st = s.current
    if (!st || letter.leaving) return
    st.vy = 7
    st.rx = (Math.random() - 0.5) * 1.2
    st.spin = Math.PI * 2 * (Math.random() < 0.5 ? -1 : 1)
  }

  return (
    <>
      <mesh
        ref={mesh}
        geometry={g.geo}
        material={gold}
        onPointerDown={jump}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = '')}
      />
      <mesh ref={ring} rotation-x={-Math.PI / 2} position-y={0.005}>
        <ringGeometry args={[0.28, 0.34, 40]} />
        <meshBasicMaterial color="#e2b14f" transparent opacity={0} depthWrite={false} />
      </mesh>
    </>
  )
}

export default GoldNameScene
