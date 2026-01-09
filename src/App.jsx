import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Aos from "aos";
import "aos/dist/aos.css"


import Inicio from './components/paginas/Inicio'

import { useEffect } from "react";

function App() {
  const location = useLocation();

  useEffect(() => {
    Aos.init();
    Aos.refresh();
  }, [])

  return (<>
    <AnimatePresence mode="wait" >
      <Routes location={location.pathname}>
          <Route path="/" element={<Inicio />} />
          <Route path="*" element={"Página nao existe"} />
      </Routes>
    </AnimatePresence>

  </>)
}

export default App;
