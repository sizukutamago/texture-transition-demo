import { OrbitControls } from '@react-three/drei'
import { useTransitionStore } from '../store/useStore'

export function Controls() {
  const { isTransitioning } = useTransitionStore()
  
  return (
    <OrbitControls
      enablePan={false}
      enableZoom={true}
      minDistance={3}
      maxDistance={10}
      enabled={!isTransitioning}
      autoRotate={false}
      dampingFactor={0.05}
      rotateSpeed={0.5}
    />
  )
}