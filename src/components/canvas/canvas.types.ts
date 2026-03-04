export interface IcanvasPoint {
    x: number;
    y: number;
}

export type ICanvasDrawFunction = (ctx: CanvasRenderingContext2D, dt: number) => void;
export type ICanvasPreDrawFunction = (ctx: CanvasRenderingContext2D) => void;
export type ICanvasPostDrawFunction = (ctx: CanvasRenderingContext2D) => void;