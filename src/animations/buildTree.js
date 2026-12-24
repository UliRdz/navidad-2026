import * as THREE from 'three'

const rand = (a, b) => a + Math.random() * (b - a)
const up = new THREE.Vector3(0, 1, 0)

function instances(group, geometry, material, items) {
  const mesh = new THREE.InstancedMesh(geometry, material, items.length)
  const dummy = new THREE.Object3D()
  items.forEach(({ position, rotation, quaternion, scale, color }, i) => {
    dummy.position.copy(position)
    dummy.rotation.set(...(rotation || [0, 0, 0]))
    if (quaternion) dummy.quaternion.copy(quaternion)
    dummy.scale.set(...(scale || [1, 1, 1]))
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    if (color) mesh.setColorAt(i, new THREE.Color(color))
  })
  group.add(mesh)
  return mesh
}

export function buildTree() {
  const tree = new THREE.Group()
  const wood = new THREE.MeshLambertMaterial({ color: '#5b3a22' })
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.3, 5.6, 10), wood)
  trunk.position.y = -0.4
  tree.add(trunk)

  const branches = [], needles = [], balls = [], bulbs = [[], []]
  const colors = ['#d1202f', '#f2c14e', '#e8eef2', '#2563c9']
  const tiers = 13
  for (let t = 0; t < tiers; t++) {
    const k = t / tiers
    const radius = 2.5 * Math.pow(1 - k, 0.75) + 0.2
    const count = Math.round(6 + radius * 5)
    for (let b = 0; b < count; b++) {
      const angle = (b / count) * Math.PI * 2 + t * 0.7 + rand(-0.1, 0.1)
      const r = radius * rand(0.85, 1.05)
      const y = -2.3 + t * 0.4
      const start = new THREE.Vector3(0, y + 0.4, 0)
      const end = new THREE.Vector3(Math.cos(angle) * r, y + rand(-0.15, 0.05), Math.sin(angle) * r)
      const dir = end.clone().sub(start)
      branches.push({
        position: start.clone().lerp(end, 0.5),
        quaternion: new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize()),
        scale: [1, dir.length(), 1],
      })
      for (let n = 0; n < 45; n++) {
        const s = rand(0.25, 1.02)
        const w = 0.22 * (1.15 - s * 0.6)
        needles.push({
          position: start.clone().lerp(end, s).add(new THREE.Vector3(rand(-w, w), rand(-w, w), rand(-w, w))),
          rotation: [rand(0, 6.3), rand(0, 6.3), rand(0, 6.3)],
          color: ['#14532d', '#1b6b3a', '#2a8049'][n % 3],
        })
      }
      if ((b + t) % 3 === 0) balls.push({ position: end.clone().add(new THREE.Vector3(0, -0.14, 0)), color: colors[balls.length % 4] })
      else bulbs[b % 2].push({ position: end.clone().add(new THREE.Vector3(0, 0.08, 0)) })
    }
  }
  instances(tree, new THREE.CylinderGeometry(0.015, 0.04, 1, 5), wood, branches)
  instances(tree, new THREE.ConeGeometry(0.035, 0.32, 3), new THREE.MeshLambertMaterial(), needles)
  instances(tree, new THREE.SphereGeometry(0.15, 20, 16), new THREE.MeshPhongMaterial({ shininess: 120, specular: '#ffffff' }), balls)
  const lights = bulbs.map(set => instances(tree, new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial(), set))

  const shape = new THREE.Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2
    const r = i % 2 ? 0.18 : 0.42
    shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r)
  }
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: false }),
    new THREE.MeshBasicMaterial({ color: '#ffd76a' }),
  )
  star.position.set(0, 2.9, -0.05)
  tree.add(star)
  return { tree, lights }
}
