import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { BackSide, FrontSide, MeshStandardMaterial, PlaneGeometry } from 'three'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V3_PAGES, askMessage } from '../constants/catalogueContent'
import { UNITS, leafTurn, openPage } from '../constants/catalogueTimeline'
import { usePageTextures } from '../hooks/usePageTextures'

const W = 1.65 // page width (page textures are drawn at the same shape: 990 × 1200)
const H = 2 // page height
const SEG = 36 // slices across the page, for the curl
const GAP = 0.004 // paper thickness between stacked leaves
const COVER = 1.035 // the cover is slightly bigger than the pages

const ease = (t) => t * t * (3 - 2 * t)
const clamp01 = (v) => Math.min(1, Math.max(0, v))

// Phones show one page at a time, big enough to read: the camera starts on the photo (left page),
// slides over to the details (right page), then follows the turning page back to the next photo.
function phonePan(p) {
  const u = clamp01(p) * UNITS
  const n = Math.floor(u)
  const f = u - n
  const half = W / 2
  if (n === 0) return f < 0.5 ? 0 : -half * ease((f - 0.5) / 0.5) // cover: centred, then open
  if (f < 0.5) return -half + 2 * half * ease(clamp01((f - 0.06) / 0.2)) // photo → details
  return half - 2 * half * ease((f - 0.5) / 0.5) // page turns, back to the new photo
}

// The catalogue book, facing the camera straight on so the pages read like a page on screen.
// `progress` is the (smoothed) scroll motion value; each leaf reads its own
// turn from it every frame. A leaf bends while it turns: its far edge lags behind, like paper.
function BookScene({ progress, active }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      flat
    >
      <hemisphereLight args={['#fffdf8', '#e6dcc8', 2.5]} />
      <directionalLight position={[-1, 1.5, 6]} intensity={1.3} />
      <Book progress={progress} />
    </Canvas>
  )
}

function Book({ progress }) {
  const anisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy())
  const leaves = usePageTextures(Math.min(8, anisotropy))
  const group = useRef(null)

  useFrame(({ camera, size }, dt) => {
    const g = group.current
    if (!g) return
    const k = Math.min(1, dt * 4)
    // Closed book sits centred; it slides right-to-centre as the cover opens
    const open = leafTurn(progress.get(), 0)
    g.position.x += (-(W / 2) * (1 - open) - g.position.x) * k
    g.rotation.set(0, 0, 0) // always square to the camera
    // The book faces the camera straight on, as big as the screen allows
    const aspect = size.width / size.height
    const tan = Math.tan((camera.fov * Math.PI) / 360)
    const phone = aspect < 0.9
    const halfWidth = phone ? (W / 2) * 1.08 : W * 1.04 // one page on phones, the spread elsewhere
    const dist = Math.max(halfWidth / (tan * aspect), (H * 0.525) / tan)
    const x = phone ? phonePan(progress.get()) : 0
    camera.position.set(
      camera.position.x + (x - camera.position.x) * Math.min(1, dt * 8),
      0,
      camera.position.z + (dist - camera.position.z) * k,
    )
    camera.lookAt(camera.position.x, 0, 0)
  })

  if (!leaves) return null
  const n = leaves.length

  return (
    <group ref={group}>
      {/* Back board under the right-hand stack */}
      <mesh position={[(W * COVER) / 2, 0, -0.012]}>
        <planeGeometry args={[W * COVER, H * COVER]} />
        <meshStandardMaterial color="#2a2620" roughness={0.7} />
      </mesh>
      {leaves.map((tex, j) => (
        <Leaf key={j} index={j} count={n} tex={tex} progress={progress} cover={j === 0} />
      ))}
    </group>
  )
}

// One leaf (two sides of paper). Its shape is rebuilt only while it is turning.
function Leaf({ index, count, tex, progress, cover }) {
  const w = cover ? W * COVER : W
  const h = cover ? H * COVER : H
  const geo = useMemo(() => {
    const g = new PlaneGeometry(w, h, SEG, 1)
    g.translate(w / 2, 0, 0)
    return g
  }, [w, h])
  const front = useMemo(
    () => new MeshStandardMaterial({ map: tex.front, roughness: cover ? 0.55 : 0.92, side: FrontSide }),
    [tex.front, cover],
  )
  const back = useMemo(() => new MeshStandardMaterial({ map: tex.back, roughness: 0.92, side: BackSide }), [tex.back])
  const last = useRef({ t: -1, geo: null })
  const mesh = useRef(null)

  useFrame(() => {
    const t = leafTurn(progress.get(), index)
    const g = mesh.current.geometry
    // Skip when nothing moved (rebuild if the geometry itself is new)
    if (Math.abs(t - last.current.t) < 1e-4 && last.current.geo === g) return
    last.current = { t, geo: g }
    // Stack height: unturned leaves pile on the right (cover on top), turned ones on the left
    const z0 = (count - 1 - index) * GAP * (1 - t) + index * GAP * t
    const theta = t * Math.PI
    const bend = cover ? 0 : Math.sin(t * Math.PI) * 1.1
    const pos = g.attributes.position
    const ds = w / SEG
    let x = 0
    let z = 0
    const xs = [0]
    const zs = [0]
    for (let s = 0; s < SEG; s++) {
      const a = theta - bend * ((s + 0.5) / SEG) ** 2
      x += Math.cos(a) * ds
      z += Math.sin(a) * ds
      xs.push(x)
      zs.push(z)
    }
    for (let v = 0; v < pos.count; v++) {
      const s = v % (SEG + 1)
      pos.setX(v, xs[s])
      pos.setZ(v, zs[s] + z0)
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingSphere()
  })

  // The open right-hand page is a button: it asks about its product on WhatsApp
  const isOpenPage = () => {
    const p = progress.get()
    return index >= 1 && openPage(p) === index - 1 && leafTurn(p, index) === 0
  }
  const onClick = (e) => {
    if (!isOpenPage()) return
    e.stopPropagation()
    window.open(whatsappLink(askMessage(V3_PAGES[index - 1])), '_blank', 'noopener,noreferrer')
  }
  const onOver = () => {
    if (isOpenPage()) document.body.style.cursor = 'pointer'
  }
  const onOut = () => (document.body.style.cursor = '')

  return (
    <group>
      <mesh
        ref={mesh}
        geometry={geo}
        material={front}
        frustumCulled={false}
        onClick={onClick}
        onPointerOver={onOver}
        onPointerMove={onOver}
        onPointerOut={onOut}
      />
      <mesh geometry={geo} material={back} frustumCulled={false} />
    </group>
  )
}

export default BookScene
