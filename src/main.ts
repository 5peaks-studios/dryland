import './styles.css'
import { startScene } from './scene'

const canvas = document.querySelector<HTMLCanvasElement>('#scene')!
const errorMessage = document.querySelector<HTMLParagraphElement>('#scene-error')!

try {
  const dispose = startScene(canvas)
  errorMessage.hidden = true

  if (import.meta.hot) {
    import.meta.hot.accept()
    import.meta.hot.dispose(dispose)
  }
} catch (error) {
  console.error(error)
  errorMessage.textContent = 'The 3D scene could not start. Check that WebGL 2 is enabled in your browser.'
  errorMessage.hidden = false
}
