import { Component, lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react'

const Scene = lazy(() => import('./WorkspaceScene.jsx'))
const reducedQuery = '(prefers-reduced-motion: reduce)'

function subscribeReduced(callback) {
  const media = window.matchMedia(reducedQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function readReduced() {
  return window.matchMedia(reducedQuery).matches
}

let graphicsAvailable
function supportsWebGL() {
  if (graphicsAvailable === undefined) {
    try {
      const context = document.createElement('canvas').getContext('webgl2')
      graphicsAvailable = Boolean(context)
      context?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      graphicsAvailable = false
    }
  }
  return graphicsAvailable
}

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function WorkspaceFallback() {
  return <div className="workspace-fallback" aria-hidden="true"><div><i /><i /><i /><i /><i /></div><span /></div>
}

export default function WorkspaceStage({ variant = 'hero', selected, onSelect }) {
  const stage = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [view, setView] = useState({ near: false, visible: false })
  const [lost, setLost] = useState(false)
  const [engaged, setEngaged] = useState(false)
  const settle = useRef(null)

  useEffect(() => () => clearTimeout(settle.current), [])
  const reduced = useSyncExternalStore(subscribeReduced, readReduced, () => true)

  useEffect(() => {
    const node = stage.current
    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setView({ near: true, visible: true }))
      return () => cancelAnimationFrame(frame)
    }
    const warmup = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setView((previous) => ({ ...previous, near: true }))
        warmup.disconnect()
      }
    }, { rootMargin: '180px 0px' })
    const visibility = new IntersectionObserver(([entry]) => {
      setView((previous) => ({ ...previous, visible: entry.isIntersecting }))
    })
    warmup.observe(node)
    visibility.observe(node)
    return () => { warmup.disconnect(); visibility.disconnect() }
  }, [])

  const fallback = <WorkspaceFallback />

  return (
    <div
      className={`workspace-stage workspace-stage--${variant}`}
      ref={stage}
      data-stage={variant}
      onPointerEnter={(event) => {
        if (variant !== 'about' || event.pointerType !== 'mouse') return
        clearTimeout(settle.current)
        setEngaged(true)
      }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        pointer.current.x = (event.clientX - rect.left) / rect.width * 2 - 1
        pointer.current.y = (event.clientY - rect.top) / rect.height * 2 - 1
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 }
        if (variant === 'about') {
          clearTimeout(settle.current)
          settle.current = setTimeout(() => setEngaged(false), 500)
        }
      }}
    >
      {view.near && !lost && supportsWebGL() ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Scene variant={variant} animated={view.visible && !reduced && (variant === 'hero' || engaged)} pointer={pointer} selected={selected} onSelect={onSelect} onContextLost={() => setLost(true)} />
          </Suspense>
        </SceneBoundary>
      ) : fallback}
    </div>
  )
}
