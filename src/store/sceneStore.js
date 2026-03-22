import { create } from 'zustand'

export const useSceneStore = create((set) => ({
  scenes: [],

  // Add or update a scene
  saveScene: (scene) => set((state) => {
    const existing = state.scenes.findIndex(s => s.id === scene.id)
    if (existing >= 0) {
      const updated = [...state.scenes]
      updated[existing] = scene
      return { scenes: updated }
    }
    const newScene = {
      id: Date.now(),
      order: state.scenes.length + 1,
      character: null,
      animation: null,
      frameTime: 0,
      camera: { position: [0, 1.7, 5], lookAt: [0, 1.7, 0] },
      notes: '',
      renderCache: null,
      ...scene
    }
    return { scenes: [...state.scenes, newScene] }
  }),

  // Get a scene by id
  getScene: (id) => {
    const state = useSceneStore.getState()
    return state.scenes.find(s => s.id === id)
  },

  // Delete a scene
  deleteScene: (id) => set((state) => ({
    scenes: state.scenes.filter(s => s.id !== id).map((s, idx) => ({
      ...s,
      order: idx + 1
    }))
  })),

  // Reorder scenes
  reorderScenes: (newOrder) => set({ scenes: newOrder }),

  // Load all scenes from storage
  loadScenes: (scenes) => set({ scenes }),
}))
