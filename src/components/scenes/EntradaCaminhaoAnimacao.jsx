import { useEffect } from "react"
import gsap from "gsap"

export default function CameraAnimation({ cameraRef, onFinish }) {
  useEffect(() => {
    if (!cameraRef.current) return

    const camera = cameraRef.current

    gsap.to(camera.position, {
      x: 0.3,
      y: 0.62,
      z: 2.06, // entra na cabine
      duration: 4,
      ease: "power3.inOut",
      onComplete: onFinish,
      onUpdate: () => {
        camera.lookAt(0, 0, 0)
      }
    })
  }, [cameraRef, onFinish])

  return null
}
