import { useScroll } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"

export default function ScrollAnimacao({ onUpdate }) {
  const scroll = useScroll()

  useFrame(() => {
    onUpdate(scroll.offset) // valor normalizado 0 → 1
  })

  return null
}
