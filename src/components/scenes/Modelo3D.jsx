import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Modelo3D({ onLoaded, motionProgress }) {
  const { scene } = useGLTF("/models/volvo_fh_460/scene.gltf");
  const modelRef = useRef();

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);
    onLoaded?.();
  }, [scene, onLoaded]);

  useFrame(() => {
    if (!modelRef.current) return;

    const progress = motionProgress.get();

    modelRef.current.rotation.y = progress * Math.PI * 2;
    modelRef.current.position.y = -progress * 1.2;

    const scale = 1 + progress * 0.25;
    modelRef.current.scale.setScalar(scale);
  });

  return <primitive ref={modelRef} object={scene} />;
}
