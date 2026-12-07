import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { CanvasTexture, MathUtils, Object3D, SRGBColorSpace } from 'three'

const palette = { light: '#e9ddd1', clay: '#a65b49', ink: '#382820', metal: '#b3a298', black: '#29211d' }
const lines = [
  ['#db9d87', 'export function'], ['#f1e3d7', ' build() {'],
  ['#bea495', '  // Turning ideas into experiences'],
  ['#e9c5a3', '  const stack = ['],
  ['#f1e3d7', "    'React', 'FastAPI', 'MySQL'"],
  ['#e9c5a3', '  ]'],
  ['#db9d87', '  return'], ['#f1e3d7', ' create(stack)'],
]

function screenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 472
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#28201d'
  ctx.fillRect(0, 0, 768, 472)
  ctx.fillStyle = '#352922'
  ctx.fillRect(0, 0, 768, 53)
  for (const [i, color] of ['#b9725c', '#e0b999', '#c6b3a4'].entries()) {
    ctx.beginPath()
    ctx.fillStyle = color
    ctx.arc(26 + i * 21, 26, 5, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.fillStyle = '#e9ddd1'
  ctx.font = '19px monospace'
  ctx.fillText('workspace.jsx', 291, 32)
  let x = 84
  let row = 0
  ctx.font = '22px monospace'
  for (const [index, [color, text]] of lines.entries()) {
    if (index !== 1 && index !== 7) { row += 1; x = 84 }
    ctx.fillStyle = color
    ctx.fillText(text, x, 91 + row * 42)
    x += ctx.measureText(text).width
  }
  ctx.fillStyle = '#837063'
  for (let i = 1; i <= 7; i += 1) ctx.fillText(String(i).padStart(2, '0'), 27, 91 + i * 42)
  ctx.fillStyle = '#403128'
  ctx.fillRect(0, 424, 768, 48)
  ctx.fillStyle = '#e4b49d'
  ctx.font = '18px monospace'
  ctx.fillText('main', 23, 453)
  ctx.fillText('JavaScript', 625, 453)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function Box({ size, position, color, metalness = 0.12, roughness = 0.65 }) {
  return <mesh position={position}><boxGeometry args={size} /><meshStandardMaterial color={color} metalness={metalness} roughness={roughness} /></mesh>
}

function Keybed({ width, depth, rows = 5, columns = 12 }) {
  const instances = useRef(null)
  useLayoutEffect(() => {
    const transform = new Object3D()
    for (let index = 0; index < rows * columns; index += 1) {
      const x = index % columns
      const z = Math.floor(index / columns)
      transform.position.set((x / (columns - 1) - .5) * width, .055, (z / (rows - 1) - .5) * depth)
      transform.updateMatrix()
      instances.current.setMatrixAt(index, transform.matrix)
    }
    instances.current.instanceMatrix.needsUpdate = true
    instances.current.computeBoundingSphere()
  }, [width, depth, rows, columns])

  return (
    <instancedMesh ref={instances} args={[null, null, rows * columns]}>
      <boxGeometry args={[width / columns * .88, .028, depth / rows * .83]} />
      <meshStandardMaterial color={palette.black} roughness={.7} />
    </instancedMesh>
  )
}

function Display({ texture, width, height, blink = false }) {
  const cursor = useRef(null)
  useFrame(({ clock }) => {
    if (blink && cursor.current) cursor.current.opacity = .58 + Math.sin(clock.elapsedTime * 2.7) * .24
  })
  return (
    <group>
      <Box size={[width + .16, height + .16, .095]} color={palette.black} />
      <mesh position={[0, 0, .051]}><planeGeometry args={[width, height]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
      {blink && <mesh position={[-width * .35, -height * .36, .053]}><planeGeometry args={[.028, .105]} /><meshBasicMaterial ref={cursor} color="#db9d87" transparent opacity={.65} /></mesh>}
      <Box size={[.033, .018, .005]} position={[0, height / 2 + .043, .05]} color={palette.metal} />
    </group>
  )
}

function Laptop({ texture, blink }) {
  return (
    <group>
      <Box size={[3.28, .11, 2.10]} color={palette.metal} metalness={.65} />
      <Box size={[1.04, .01, .53]} position={[0, .059, .64]} color="#9d8a7f" metalness={.45} />
      <group position={[0, .017, -.28]}><Keybed width={2.8} depth={.91} /></group>
      <Box size={[2.64, .11, .10]} position={[0, .06, -.96]} color={palette.ink} />
      <group position={[0, .11, -.97]} rotation={[-.22, 0, 0]}>
        <group position={[0, 1.02, 0]}><Display texture={texture} width={3.08} height={1.86} blink={blink} /></group>
      </group>
    </group>
  )
}

function Monitor({ texture }) {
  return (
    <group>
      <Box size={[1.00, .08, .65]} position={[0, .04, -.14]} color={palette.metal} />
      <Box size={[.19, .43, .13]} position={[0, .30, -.28]} color={palette.metal} />
      <group position={[0, 1.0, -.21]}><Display texture={texture} width={1.92} height={1.15} /></group>
    </group>
  )
}

function Keyboard() {
  return (
    <group>
      <Box size={[1.71, .065, .62]} color={palette.metal} />
      <Keybed width={1.46} depth={.43} rows={4} columns={10} />
    </group>
  )
}

function FloatingTile({ position, color, shape }) {
  return (
    <mesh position={position} rotation={[.35, .48, .22]}>
      {shape === 'ring' ? <torusGeometry args={[.17, .044, 10, 32]} /> : <icosahedronGeometry args={[.18, 0]} />}
      <meshStandardMaterial color={color} metalness={.22} roughness={.42} />
    </mesh>
  )
}

function fitCamera(camera, width, height, isDesk) {
  camera.zoom = Math.min(width / (isDesk ? 5.6 : 5.3), height / (isDesk ? 3.85 : 4.18))
  camera.updateProjectionMatrix()
}

function Workspace({ variant, animated, pointer, selected, onSelect, onContextLost }) {
  const about = variant === 'about'
  const rig = useRef(null)
  const group = useRef(null)
  const texture = useMemo(() => screenTexture(), [])
  const { gl, camera, size, invalidate } = useThree()

  useLayoutEffect(() => {
    fitCamera(camera, size.width, size.height, about)
    invalidate()
  }, [about, camera, invalidate, size.width, size.height])

  useEffect(() => () => texture.dispose(), [texture])
  useEffect(() => {
    const onLost = (event) => { event.preventDefault(); onContextLost() }
    const node = gl.domElement
    node.addEventListener('webglcontextlost', onLost)
    return () => node.removeEventListener('webglcontextlost', onLost)
  }, [gl, onContextLost])

  useFrame(({ clock }, delta) => {
    if (!animated || !rig.current || !group.current) return
    const interpolation = Math.min(1, delta * 3.2)
    rig.current.rotation.y = MathUtils.lerp(rig.current.rotation.y, pointer.current.x * .27, interpolation)
    rig.current.rotation.x = MathUtils.lerp(rig.current.rotation.x, pointer.current.y * .13, interpolation)
    if (!about) group.current.position.y = Math.sin(clock.elapsedTime * 1.4) * .085
  })

  function clickPart(part, event) {
    event.stopPropagation()
    onSelect?.(part)
  }

  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[-3, 6, 5]} intensity={3.2} color="#fff4e4" />
      <directionalLight position={[4, 2, -4]} intensity={1.7} color="#edaa8d" />
      <group ref={rig} position={[0, about ? 0 : -.42, 0]}>
        {about ? (
          <group ref={group} position={[0, -.55, 0]}>
            <Box position={[0, -.09, 0]} size={[4.17, .14, 2.48]} color="#c19b85" />
            <group position={[-.86, 0, -.63]} onClick={(event) => clickPart('monitor', event)}><Monitor texture={texture} /></group>
            <group position={[.97, .05, -.05]} scale={.54} rotation={[0, -.26, 0]} onClick={(event) => clickPart('laptop', event)}><Laptop texture={texture} /></group>
            <group position={[-.75, .1, .63]} rotation={[0, -.08, 0]} onClick={(event) => clickPart('keyboard', event)}><Keyboard /></group>
            <mesh position={selected === 'monitor' ? [-.86, .015, -.63] : selected === 'laptop' ? [.97, .015, -.05] : [-.75, .015, .63]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[.83, .86, 42]} /><meshBasicMaterial color="#f5dfcf" />
            </mesh>
          </group>
        ) : (
          <group ref={group}>
            <group position={[0, -.37, 0]}><Laptop texture={texture} blink={animated} /></group>
            <FloatingTile position={[-2.03, .63, -.51]} color={palette.clay} shape="ring" />
            <FloatingTile position={[1.91, .99, -.85]} color="#b1816a" shape="solid" />
            <FloatingTile position={[1.93, -.01, .64]} color="#d0a594" shape="ring" />
          </group>
        )}
      </group>
    </>
  )
}

export default function WorkspaceScene({ variant, animated, ...props }) {
  const about = variant === 'about'
  return (
    <Canvas
      aria-hidden="true"
      orthographic
      camera={{ position: about ? [4.0, 3.7, 6.6] : [3.7, 3.05, 6.7], zoom: about ? 61 : 85, near: .1, far: 40 }}
      frameloop={animated ? 'always' : 'demand'}
      dpr={[1, 1.25]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      fallback={null}
    >
      <Workspace variant={variant} animated={animated} {...props} />
    </Canvas>
  )
}
