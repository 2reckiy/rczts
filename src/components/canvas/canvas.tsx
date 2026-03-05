import styles from "./canvas.module.css";
import type { ICanvasDrawFunction, ICanvasPostDrawFunction, ICanvasPreDrawFunction } from "./canvas.types";
import { postdraw as _postdraw, predraw as _predraw } from "./canvas.utils";
import { useCanvas } from "./use-canvas";

interface IProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
  draw: ICanvasDrawFunction;
  click?: React.MouseEventHandler<HTMLCanvasElement>;
  predraw?: ICanvasPreDrawFunction;
  postdraw?: ICanvasPostDrawFunction;
}

export const Canvas = ({ draw, click, predraw = _predraw, postdraw = _postdraw, ...rest }: IProps) => {
  const canvasRef = useCanvas(draw, { predraw, postdraw });

  return (
    <div className={styles.canvasWrapper}>
      <canvas className={styles.canvas} ref={canvasRef} {...rest} onClick={click} />
    </div>
  );
};
