export const resizeCanvas = (canvas: HTMLCanvasElement) => {
  const { innerWidth: width, innerHeight: height, devicePixelRatio: ratio } = window;
  const context = canvas.getContext("2d")!;

  // Set the canvas attribute dimensions (resolution size)
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  // Set the canvas style dimensions (layout size)
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  // Scale the drawing context to account for the higher resolution
  context.scale(ratio, ratio);
};

export const predraw = (ctx: CanvasRenderingContext2D) => {
  ctx.save();
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
};

export const postdraw = (ctx: CanvasRenderingContext2D) => {
  ctx.restore();
};
