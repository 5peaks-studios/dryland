import {
  Color,
  DirectionalLight,
  Fog,
  GridHelper,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  TorusKnotGeometry,
  WebGLRenderer,
} from 'three'

export function startScene(canvas: HTMLCanvasElement): () => void {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  const scene = new Scene()
  scene.background = new Color('#101923')
  scene.fog = new Fog('#101923', 9, 23)

  const camera = new PerspectiveCamera(45, 1, 0.1, 50)
  camera.position.set(4, 3, 6)
  camera.lookAt(0, 1.1, 0)

  const geometry = new TorusKnotGeometry(0.85, 0.24, 120, 20)
  const material = new MeshStandardMaterial({ color: '#54d9c8', roughness: 0.35 })
  const sculpture = new Mesh(geometry, material)
  sculpture.position.y = 1.45
  scene.add(sculpture)

  const grid = new GridHelper(24, 24, '#457682', '#243945')
  const sky = new HemisphereLight('#daf6ff', '#294251', 2)
  const sun = new DirectionalLight('#ffd1a0', 2.5)
  sun.position.set(4, 6, 1)
  scene.add(grid, sky, sun)

  function resize() {
    const width = Math.max(1, canvas.clientWidth)
    const height = Math.max(1, canvas.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  resize()

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let previousTime: number | undefined
  renderer.setAnimationLoop((time) => {
    const delta = Math.min((time - (previousTime ?? time)) / 1000, 0.05)
    previousTime = time

    if (!reducedMotion.matches) {
      sculpture.rotation.y += delta * 0.65
      sculpture.rotation.x += delta * 0.25
    }

    renderer.render(scene, camera)
  })

  return () => {
    renderer.setAnimationLoop(null)
    resizeObserver.disconnect()
    geometry.dispose()
    material.dispose()
    grid.dispose()
    renderer.dispose()
  }
}
