import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

export default function CameraController({ motionProgress }) {
  const { camera } = useThree();

  const current = useRef({
    x: 0,
    y: 2,
    z: -8,
  });

  useFrame(() => {
    const p = motionProgress?.get?.() ?? 0;

    // Aqui você pode animar depois
    camera.position.set(
      current.current.x,
      current.current.y,
      current.current.z
    );

    
    camera.lookAt(0, 0 , 0);
  });

  return null;
}
