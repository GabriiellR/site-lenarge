import { useEffect, useRef } from "react"
import { useThree, useFrame } from "@react-three/fiber"
import gsap from "gsap"

export default function ScrollCamera({ progress }) {
  const { camera } = useThree()
  const timeline = useRef()
  const maxProgress = useRef(0)

  useEffect(() => {
    timeline.current = gsap.timeline({ paused: true })

    timeline.current
      .to(camera.position, {
        z: -9,
        duration: 3,
        ease: "power2.out"
      })
    //   .to(camera.rotation, {
    //     x: -0.02,
    //     duration: 1,
    //     ease: "power1.out"
    //   }, "<")
    //   .to(camera.position, {
    //     z: 4.9,
    //     duration: 1,
    //     ease: "power1.inOut"
    //   })
  }, [camera])

  useFrame(() => {
    if (!timeline.current) return

    // impede a timeline de voltar
    maxProgress.current = Math.max(maxProgress.current, progress)
    timeline.current.progress(maxProgress.current)
  })

  return null
}
