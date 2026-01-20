// analytics/Heatmap.js
let canvas, ctx;
let heatPoints = [];

export function initHeatmap() {
  if (canvas) return;

  canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = 0;
  canvas.style.left = 0;
  canvas.style.pointerEvents = 'none';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.zIndex = 9999;
  document.body.appendChild(canvas);

  ctx = canvas.getContext('2d');

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    redrawHeatmap();
  });
}

export function drawHeatPoint(x, y, intensity = 0.8) {
  if (!ctx) initHeatmap();

  heatPoints.push({ x, y, intensity });
  const radius = 30;

  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, `rgba(255,0,0,${intensity})`);
  gradient.addColorStop(1, 'rgba(255,0,0,0)`');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function redrawHeatmap() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  heatPoints.forEach((p) => {
    const radius = 30;
    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
    gradient.addColorStop(0, `rgba(255,0,0,${p.intensity})`);
    gradient.addColorStop(1, 'rgba(255,0,0,0)`');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
    ctx.fill();
  });
}
