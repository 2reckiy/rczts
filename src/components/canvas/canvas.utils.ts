export const resizeCanvas = (canvas: HTMLCanvasElement) => {
  const { width, height } = canvas.getBoundingClientRect();

  if (canvas.width !== width || canvas.height !== height) {
    const { devicePixelRatio: ratio } = window;
    const context = canvas.getContext("2d")!;

    // Set the canvas attribute dimensions (resolution size)
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    // Set the canvas style dimensions (layout size)
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    // Scale the drawing context to account for the higher resolution
    context.scale(ratio, ratio);

    return true;
  }

  return false;
};

export const predraw = (ctx: CanvasRenderingContext2D) => {
  ctx.save();
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
};

export const postdraw = (ctx: CanvasRenderingContext2D) => {
  ctx.restore();
};
