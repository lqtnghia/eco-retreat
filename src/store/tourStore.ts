import { create } from "zustand";

interface TourState {
  currentScene: string;
  setCurrentScene: (scene: string) => void;
}

export const useTourStore = create<TourState>((set) => ({
  currentScene: "entrance",
  setCurrentScene: (scene) => set({ currentScene: scene })
}));
