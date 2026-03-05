import { useCallback } from "react";

import { Canvas } from "../components/canvas/canvas";
import { useCanvasStore } from "../components/canvas/canvas.store";
import { generateHexColor } from "../utils/colors.utils";
import "./app.css";

export const App = () => {
  const { points, color } = useCanvasStore();

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, dt: number) => {
      points.forEach(({ x, y }, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();

        useCanvasStore.getState().updatePoint(i, x, y + dt * 50);
      });
    },
    [points, color],
  );

  const handleCanvasClick: React.MouseEventHandler<HTMLCanvasElement> = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    useCanvasStore.getState().addPoint(x, y);
    useCanvasStore.getState().setColor(generateHexColor());
  }, []);

  return <Canvas draw={draw} click={handleCanvasClick} />;
};
