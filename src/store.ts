import { create } from 'zustand'

interface StoreState {
  play: boolean
  setPlay: (play: boolean) => void
}

export const useStore = create<StoreState>((set) => ({
  play: true,
  setPlay: (play) => set({ play }),
}))