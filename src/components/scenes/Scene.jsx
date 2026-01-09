import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment } from "@react-three/drei"
import { useRef, useState } from "react"
import CabinScene from "./CabinScene"
import CameraAnimation from "./CameraAnimation"
import CameraIdle from "./CameraIdle"

export default function Scene() {
  const cameraRef = useRef()
  const [animationFinished, setAnimationFinished] = useState(false)
  const [modelLoaded, setModelLoaded] = useState(false)



  return (
    <Canvas shadows  gl={{ toneMappingExposure: 0.1 }}>

      <Environment
        files="/hdri/citrus_orchard_road_puresky_1k.hdr"
        background
        rotation={[0, Math.PI / 1, 4]}
        intensity={1}
      />


<mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} receiveShadow>
  <planeGeometry args={[100, 100]} />
  <shadowMaterial opacity={0.25} />
</mesh>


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

      {/* Iluminação externa*/}
      {/* <ambientLight intensity={1} />  */}

      {/* Iluminação no ponto definido em position*/}
      <directionalLight position={[5, 5, 5]} intensity={20} />


      {/* Animação de entrada da câmera */}
      <CameraAnimation
        cameraRef={cameraRef}
        enabled={modelLoaded}
        onFinish={() => setAnimationFinished(true)}
      />

      {/* Controles só depois da animação */}
      {animationFinished && (<>

        <CameraIdle enabled={animationFinished}>
          <PerspectiveCamera
            ref={cameraRef}
            makeDefault
            fov={60}
            position={[0.3, 0.62, 2.06]}
          />
        </CameraIdle>
      </>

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
