
import { useRef, useEffect } from 'react'
import type { ICanvasDrawFunction, ICanvasPostDrawFunction, ICanvasPreDrawFunction } from './canvas.types';
import { resizeCanvas } from './canvas.utils';

interface IProps {
    predraw: ICanvasPreDrawFunction;
    postdraw: ICanvasPostDrawFunction;
}

const FPS = 30;
const FRAME_DURATION = 1000 / FPS;

export const useCanvas = (draw: ICanvasDrawFunction, { predraw, postdraw }: IProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Use a ref to store the latest draw function
    const drawRef = useRef(draw);
    const predrawRef = useRef(predraw);
    const postdrawRef = useRef(postdraw);

    // Update the ref whenever draw changes, without triggering useEffect
    useEffect(() => {
        drawRef.current = draw;
        predrawRef.current = predraw;
        postdrawRef.current = postdraw;
    }, [draw, predraw, postdraw]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');

        if (!canvas || !context) return;

        let lastTime = 0;
        let animationFrameId = 0;

        const resize = () => {
            resizeCanvas(canvas);
        };
        resize();
        window.addEventListener('resize', resize);

        const render = (time: number) => {
            animationFrameId = window.requestAnimationFrame(render);

            const deltaTime = time - lastTime;

            if (deltaTime > FRAME_DURATION) {
                lastTime = time - (deltaTime % FRAME_DURATION);

                const dt = deltaTime / 1000;
                const effectiveDt = dt * 1; // Adjust this multiplier to speed up or slow down the animation

                predrawRef.current(context);
                drawRef.current(context, effectiveDt);
                postdrawRef.current(context);
            }
        }
        render(0);

        return () => {
            window.cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        }
    }, []);

    return canvasRef
}