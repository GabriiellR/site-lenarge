import { useScroll, useSpring } from "framer-motion";
import { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Modelo3D from "../scenes/Modelo3D";
import CameraController from "../scenes/CameraController";
import { style } from "framer-motion/client";

const Inicio = () => {
  const [modelLoaded, setModelLoaded] = useState(false);
  const scrollSectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: scrollSectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 1,
  });

  return (
    <>
      {!modelLoaded && <div className="bg-black h-screen w-screen" />}

      <div className="">
        <video controls muted className="video-inicio h-screen">
          <source src="/videos/inicio.mp4" type="video/mp4"></source>
        </video>
      </div>

      <div ref={scrollSectionRef} className="h-[200vh]">
        <div className="sticky top-0 h-screen" id="secao-3d">
          <Canvas camera={{ fov: 80}}>

            <CameraController motionProgress={smoothProgress} />
            <ambientLight intensity={1} />
            <directionalLight position={[5, 5, 5]} />

            <Suspense fallback={null}>
              <Modelo3D
                motionProgress={smoothProgress}
                onLoaded={() => setModelLoaded(true)}
              />
            </Suspense>
          </Canvas>
        </div>
      </div>

      <div className="h-screen bg-red-200" />
    </>
  );
};

export default Inicio;
