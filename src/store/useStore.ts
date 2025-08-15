import { create } from 'zustand'

interface TransitionState {
  currentColorIndex: number
  isTransitioning: boolean
  transitionProgress: number
  backgroundHue: number
  modelRotation: number
  setColorIndex: (index: number) => void
  setTransitioning: (value: boolean) => void
  setTransitionProgress: (progress: number) => void
  setBackgroundHue: (hue: number) => void
  setModelRotation: (rotation: number) => void
  triggerTransition: () => void
}

const colorPalettes = [
  { primary: '#FF006E', secondary: '#FB5607', background: '#3A0CA3' },
  { primary: '#8338EC', secondary: '#3A86FF', background: '#06FFB4' },
  { primary: '#FFB700', secondary: '#FF006E', background: '#7209B7' },
  { primary: '#06FFB4', secondary: '#4361EE', background: '#F72585' },
  { primary: '#F72585', secondary: '#B5179E', background: '#480CA8' },
]

export const useTransitionStore = create<TransitionState>((set, get) => ({
  currentColorIndex: 0,
  isTransitioning: false,
  transitionProgress: 0,
  backgroundHue: 0,
  modelRotation: 0,
  
  setColorIndex: (index) => set({ currentColorIndex: index }),
  setTransitioning: (value) => set({ isTransitioning: value }),
  setTransitionProgress: (progress) => set({ transitionProgress: progress }),
  setBackgroundHue: (hue) => set({ backgroundHue: hue }),
  setModelRotation: (rotation) => set({ modelRotation: rotation }),
  
  triggerTransition: () => {
    const state = get()
    if (!state.isTransitioning) {
      const nextIndex = (state.currentColorIndex + 1) % colorPalettes.length
      set({ 
        isTransitioning: true,
        transitionProgress: 0 
      })
      
      // Animate transition
      const startTime = Date.now()
      const duration = 2000 // 2 seconds
      
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        set({ transitionProgress: progress })
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          set({ 
            currentColorIndex: nextIndex,
            isTransitioning: false,
            transitionProgress: 0
          })
        }
      }
      
      animate()
    }
  }
}))

export { colorPalettes }