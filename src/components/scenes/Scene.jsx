import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera } from "@react-three/drei"
import { useRef, useState } from "react"
import CabinScene from "./CabinScene"
import CameraAnimation from "./CameraAnimation"
import CameraIdle from "./CameraIdle"

export default function Scene() {
  const cameraRef = useRef()
  const [animationFinished, setAnimationFinished] = useState(false)
  const [modelLoaded, setModelLoaded] = useState(false)

  

  return (
    <Canvas>
      {/* Modelo */}
      <CabinScene onLoaded={() => setModelLoaded(true)} />

      {/* Câmera inicial (frente do caminhão) */}
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        fov={60}
        position={[1, 2, -7]}  
        onUpdate={(cam) => cam.lookAt(0, 0, 0)}
      />

      {/* Iluminação */}
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={1} />


      {/* Animação de entrada da câmera */}
      <CameraAnimation
        cameraRef={cameraRef}
        enabled={modelLoaded}
        onFinish={() => setAnimationFinished(true)}
      />

      {/* Controles só depois da animação */}
      {animationFinished && (



<CameraIdle enabled={animationFinished}>
  <PerspectiveCamera
    ref={cameraRef}
    makeDefault
    fov={60}
    position={[0.3, 0.62, 2.06]}
  />
</CameraIdle>

        // <OrbitControls
        //   enablePan={false}
        //   minDistance={1.5}
        //   maxDistance={8}
        // //   target={[-0.3, 0.3, 0]} // foco na cabine
        // />
      )}
    </Canvas>
  )
}
