import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import * as THREE from 'three'
import { buildTree } from '../animations/buildTree'
import { spin, entrance } from '../animations/treeAnimation'

export default function ChristmasTree({ ready }) {
  const mount = useRef(null)
  const readyRef = useRef(ready)
  const reduced = useReducedMotion()
  readyRef.current = ready

  useEffect(() => {
    const box = mount.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      box.textContent = '🎄'
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    box.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    const sun = new THREE.DirectionalLight('#fff1d6', 2.5)
    sun.position.set(4, 5, 8)
    const { tree, lights } = buildTree()
    scene.add(new THREE.HemisphereLight('#ffffff', '#1d4030', 2), sun, tree)

    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = box
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.set(0, 1, 12 * Math.max(1, 0.75 / camera.aspect))
      camera.lookAt(0, 0, 0)
      camera.updateProjectionMatrix()
    })
    resize.observe(box)

    let last = 0, waited = 0
    renderer.setAnimationLoop(time => {
      const delta = Math.min((time - last) / 1000, 0.05)
      last = time
      if (readyRef.current && !reduced) {
        waited += delta
        if (waited > spin.delay) tree.rotation.y += delta * spin.speed
        lights.forEach((m, i) => m.material.color.setHSL(0.11, 1, 0.65 + 0.25 * Math.sin(time / 300 + i * Math.PI)))
      }
      renderer.render(scene, camera)
    })

    return () => {
      renderer.setAnimationLoop(null)
      resize.disconnect()
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose() })
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [reduced])

  return <motion.div ref={mount} className="tree" role="img" aria-label="Árbol de Navidad"
    variants={entrance} initial="hidden" animate={ready ? 'show' : 'hidden'} />
}
