import { describe, it, expect, beforeEach } from 'vitest'
import { useTransitionStore, colorPalettes } from './useStore'

describe('useTransitionStore', () => {
  beforeEach(() => {
    useTransitionStore.setState({
      currentColorIndex: 0,
      isTransitioning: false,
      transitionProgress: 0,
      backgroundHue: 0,
      modelRotation: 0,
    })
  })

  it('should initialize with default values', () => {
    const state = useTransitionStore.getState()
    expect(state.currentColorIndex).toBe(0)
    expect(state.isTransitioning).toBe(false)
    expect(state.transitionProgress).toBe(0)
  })

  it('should set color index', () => {
    const { setColorIndex } = useTransitionStore.getState()
    setColorIndex(2)
    expect(useTransitionStore.getState().currentColorIndex).toBe(2)
  })

  it('should set transitioning state', () => {
    const { setTransitioning } = useTransitionStore.getState()
    setTransitioning(true)
    expect(useTransitionStore.getState().isTransitioning).toBe(true)
  })

  it('should set transition progress', () => {
    const { setTransitionProgress } = useTransitionStore.getState()
    setTransitionProgress(0.5)
    expect(useTransitionStore.getState().transitionProgress).toBe(0.5)
  })

  it('should trigger transition', () => {
    const { triggerTransition } = useTransitionStore.getState()
    triggerTransition()
    const state = useTransitionStore.getState()
    expect(state.isTransitioning).toBe(true)
    expect(state.transitionProgress).toBe(0)
  })

  it('should have correct number of color palettes', () => {
    expect(colorPalettes.length).toBe(5)
  })

  it('should have valid color values in palettes', () => {
    colorPalettes.forEach(palette => {
      expect(palette).toHaveProperty('primary')
      expect(palette).toHaveProperty('secondary')
      expect(palette).toHaveProperty('background')
      expect(palette.primary).toMatch(/^#[0-9A-F]{6}$/i)
      expect(palette.secondary).toMatch(/^#[0-9A-F]{6}$/i)
      expect(palette.background).toMatch(/^#[0-9A-F]{6}$/i)
    })
  })
})