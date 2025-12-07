import './style.css'
import { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder } from '@babylonjs/core'

// Get the canvas element
const canvas = document.getElementById('renderCanvas') as HTMLCanvasElement

// Create the BabylonJS engine
const engine = new Engine(canvas, true, {
  preserveDrawingBuffer: true,
  stencil: true
})

// Create the scene
const createScene = (): Scene => {
  const scene = new Scene(engine)
  
  // Create camera
  const camera = new ArcRotateCamera(
    'camera',
    -Math.PI / 2,
    Math.PI / 2.5,
    3,
    Vector3.Zero(),
    scene
  )
  camera.attachControl(canvas, true)
  
  // Create light
  const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene)
  light.intensity = 0.7
  
  // Create sphere
  const sphere = MeshBuilder.CreateSphere('sphere', { diameter: 1, segments: 32 }, scene)
  sphere.position.y = 1
  
  // Create ground
  MeshBuilder.CreateGround('ground', { width: 6, height: 6 }, scene)
  
  return scene
}

// Create scene
const scene = createScene()

// Run render loop
engine.runRenderLoop(() => {
  scene.render()
})

// Handle window resize
window.addEventListener('resize', () => {
  engine.resize()
})

// Handle app visibility changes (for mobile)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    engine.stopRenderLoop()
  } else {
    engine.runRenderLoop(() => {
      scene.render()
    })
  }
})

