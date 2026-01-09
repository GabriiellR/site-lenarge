import { useFrame } from "@react-three/fiber"
import { useRef } from "react"

export default function CameraIdle({ enabled, children }) {
  const rig = useRef()
  const base = useRef(null)

  useFrame(({ clock }) => {
    if (!enabled || !rig.current) return

    // Salva posição base uma única vez
    if (!base.current) {
      base.current = {
        position: rig.current.position.clone(),
        rotation: rig.current.rotation.clone(),
      }
    }

    const t = clock.getElapsedTime()
    const g = rig.current

    // 🔹 Configurações de idle (ajuste fino aqui)
    const sway = Math.sin(t * 0.6) * 0.005     // esquerda ↔ direita
    const tilt = Math.sin(t * 0.4) * 0.004    // cima ↕ baixo
    const float = Math.sin(t * 0.7) * 0.04    // flutuação

    // 🔹 Aplicação
    g.rotation.y = base.current.rotation.y + sway
    g.rotation.x = base.current.rotation.x + tilt
    g.position.y = base.current.position.y + float
  })

  return <group ref={rig}>{children}</group>
}
