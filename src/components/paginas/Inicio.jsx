import { Suspense, useState } from "react";
import Modelo3D from "../scenes/Modelo3D";
import { Canvas } from "@react-three/fiber";

const Inicio = () => {
  const [modelLoaded, setModelLoaded] = useState(false);

  return (
    <>
      {!modelLoaded && <div className="bg-black h-screen w-screen"></div>}

      <div className="h-screen bg-red-200 d-flex text-center">
        VIDEO COM INICIO
      </div>

      {/* Seção que controla o scroll */}
      <div className="h-screen" id="secao-3d">
        <Canvas>
          <ambientLight intensity={1} />
          <directionalLight position={[5, 5, 5]} />

          <Suspense fallback={null}>
            <Modelo3D onLoaded={() => setModelLoaded(true)} />
          </Suspense>
        </Canvas>
      </div>

      {/* Espaço para scroll continuar */}
      <div className="h-screen bg-gray-200"></div>
      <div className="h-screen bg-gray-300"></div>
    </>
  );
};

export default Inicio;
