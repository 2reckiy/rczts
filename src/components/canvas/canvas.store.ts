import { create } from "zustand";

interface ICanvasState {
  color: string;
  points: { x: number; y: number }[];
  setColor: (color: string) => void;
  addPoint: (x: number, y: number) => void;
  updatePoint: (index: number, x: number, y: number) => void;
}

export const useCanvasStore = create<ICanvasState>((set) => ({
  color: "blue",
  points: [],
  setColor: (color) => {
    set({ color });
  },
  addPoint: (x, y) => {
    set((state) => ({ points: [...state.points, { x, y }] }));
  },
  updatePoint: (index, x, y) => {
    set((state) => {
      const newPoints = [...state.points];
      if (index >= 0 && index < newPoints.length) {
        newPoints[index] = { x, y };
      }
      return { points: newPoints };
    });
  },
}));
