/** Pre-rendered bubble, drawn scaled with drawImage so hundreds of bubbles stay cheap. */
export const makeBubbleSprite = () => {
  const sprite = document.createElement("canvas");
  const size = 96;
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const c = size / 2;
  const body = ctx.createRadialGradient(c, c, c * 0.2, c, c, c * 0.94);
  body.addColorStop(0, "rgba(170, 240, 255, 0.04)");
  body.addColorStop(0.72, "rgba(170, 240, 255, 0.12)");
  body.addColorStop(0.92, "rgba(220, 252, 255, 0.75)");
  body.addColorStop(1, "rgba(220, 252, 255, 0)");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(c, c, c, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  ctx.ellipse(c * 0.66, c * 0.6, c * 0.2, c * 0.12, -0.7, 0, Math.PI * 2);
  ctx.fill();
  return sprite;
};

export const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};
