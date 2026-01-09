import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, ScrollControls } from "@react-three/drei"
import { useRef, useState } from "react"
import CabinScene from "./Modelo"
import CameraAnimation from "./EntradaCaminhaoAnimacao"
import ScrollAnimacao from "./ScrollAnimacao"
import ScrollCamera from './ScrollCamera'

export default function Scene() {
  const cameraRef = useRef()
  const [animationFinished, setAnimationFinished] = useState(false)
  const [modelLoaded, setModelLoaded] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)


  return (
    <Canvas shadows gl={{ toneMappingExposure: 0.1 }}>

      <Environment
        files="/hdri/qwantani_moonrise_puresky_1k.hdr"
        background
      />

      {/* Modelo */}
      <CabinScene onLoaded={() => setModelLoaded(true)} />

      {/* Câmera inicial (frente do caminhão) */}
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        fov={60} // Distância da câmera em relação ao modelo
        position={[1, 2, -7]} // Posição no espaço da camera
        onUpdate={(cam) => cam.lookAt(0, 0, 0)} // Diz para onde a câmera deve olhar
      />

      {/* Iluminação externa*/}
      {/* <ambientLight intensity={-4} />  */}

      {/* Iluminação no ponto definido em position*/}
      <directionalLight position={[-10, 5, 5]} intensity={25} />


      {/* Animação de entrada da câmera */}
      <CameraAnimation
        cameraRef={cameraRef}
        enabled={modelLoaded}
        onFinish={() => setAnimationFinished(true)}
      />

      {/* Controles só depois da animação */}


      {animationFinished && (
        <ScrollControls pages={3} damping={0.25}>
          <ScrollAnimacao onUpdate={setScrollProgress} />
          <ScrollCamera progress={scrollProgress} />
        </ScrollControls>
      )}
    </Canvas>
  )
}
