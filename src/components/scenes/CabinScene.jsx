import { useGLTF } from "@react-three/drei"
import { useEffect } from "react"
import * as THREE from "three"

export default function CabinScene({ onLoaded }) {
  const { scene } = useGLTF("/models/volvo_fh_460/scene.gltf")

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const center = box.getCenter(new THREE.Vector3())
    scene.position.sub(center)
    scene.position.z += 3.6

    onLoaded?.()
  }, [scene, onLoaded])

  
  return <primitive object={scene} position={[0, -1, 0]}/>
}
