const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function drawPour(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  bounds: DOMRect,
  fruit: HTMLButtonElement,
  glass: HTMLDivElement,
  angle: number,
  time: number,
) {
  const ratio = Math.min(window.devicePixelRatio, 1.5);
  const width = Math.round(bounds.width * ratio);
  const height = Math.round(bounds.height * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, bounds.width, bounds.height);
  if (!time) return;

  const bottle = glass.getBoundingClientRect();
  const bottleWidth = bottle.width;
  const bottleHeight = bottle.height;
  const x = bottle.left + bottleWidth / 2 - bounds.left;
  const top = bottle.top - bounds.top;
  const mouth = top + bottleHeight * .043;
  const bottom = top + bottleHeight * .945;
  const inside = bottleWidth * .18;
  const fill = clamp((time - .22) / 2.62);
  const flow = Math.min(clamp(time / .22), clamp((3.08 - time) / .3));
  const fullLevel = top + bottleHeight * .19;
  const level = bottom - (bottom - fullLevel) * fill;

  context.save();
  context.beginPath();
  const neck = bottleWidth * .10;
  const shoulderTop = top + bottleHeight * .15;
  const shoulderBottom = top + bottleHeight * .29;
  const baseRadius = inside * .17;
  context.moveTo(x - neck, shoulderTop);
  context.lineTo(x + neck, shoulderTop);
  context.bezierCurveTo(x + neck, top + bottleHeight * .21, x + inside, top + bottleHeight * .24, x + inside, shoulderBottom);
  context.lineTo(x + inside, bottom - baseRadius);
  context.quadraticCurveTo(x + inside, bottom, x + inside - baseRadius, bottom);
  context.lineTo(x - inside + baseRadius, bottom);
  context.quadraticCurveTo(x - inside, bottom, x - inside, bottom - baseRadius);
  context.lineTo(x - inside, shoulderBottom);
  context.bezierCurveTo(x - inside, top + bottleHeight * .24, x - neck, top + bottleHeight * .21, x - neck, shoulderTop);
  context.closePath();
  context.clip();

  if (fill > 0) {
    const ripple = Math.min(2.8, bottleHeight * fill * .1) * flow;
    const slope = Math.sin(time * 11) * ripple;
    const meniscus = Math.min(inside * .18, (bottom - level) * .42);
    const impact = x + inside * .32;
    const liquid = context.createLinearGradient(x - inside, 0, x + inside, 0);
    liquid.addColorStop(0, "#bca9a594");
    liquid.addColorStop(.14, "#f9ebe2b8");
    liquid.addColorStop(.42, "#d5cbd29c");
    liquid.addColorStop(.77, "#d9c8c3b5");
    liquid.addColorStop(1, "#fce5d698");
    context.beginPath();
    context.moveTo(x - inside, level - slope);
    context.bezierCurveTo(x - inside * .44, level + meniscus, impact - inside * .18, level + ripple * 2, x + inside, level + slope);
    context.lineTo(x + inside, bottom);
    context.lineTo(x - inside, bottom);
    context.fillStyle = liquid;
    context.fill();

    const surface = context.createRadialGradient(impact, level, 0, impact, level, inside * 1.5);
    surface.addColorStop(0, `rgba(255, 249, 243, ${.48 * flow + .1})`);
    surface.addColorStop(1, "#e5d4cb23");
    context.beginPath();
    context.ellipse(x, level, inside, Math.max(.3, meniscus), slope * .012, 0, Math.PI * 2);
    context.fillStyle = surface;
    context.fill();

    for (let index = 0; index < 24; index++) {
      const age = (time * (2.4 + index % 3 * .3) + index * .618) % 1;
      const spread = (Math.sin(index * 7.2) * inside * .9) * age;
      const lift = Math.sin(age * Math.PI) * ripple * (1 + index % 5);
      context.globalAlpha = flow * (1 - age) * .72;
      context.fillStyle = "#fff4e9";
      context.beginPath();
      context.ellipse(impact + spread, level - lift, .55 + index % 4 * .29, .5 + index % 3 * .36, spread * .06, 0, Math.PI * 2);
      context.fill();
    }
    context.strokeStyle = "#fff4df";
    for (let index = 0; index < 16; index++) {
      const rise = (time * (.42 + (index % 4) * .08) + index * .618) % 1;
      const bubbleX = x + inside * (.64 * Math.sin(index * 6.9) + .11 * Math.sin(time * 5 + index));
      const bubbleY = bottom - (bottom - level) * rise;
      context.globalAlpha = Math.sin(rise * Math.PI) * flow * .66;
      context.beginPath();
      context.arc(bubbleX, bubbleY, .65 + (index % 4) * .42, 0, Math.PI * 2);
      context.stroke();
    }
  }
  context.restore();
  if (!flow) return;

  const fruitBounds = fruit.getBoundingClientRect();
  const radians = angle * Math.PI / 180;
  const openingOffset = fruit.offsetWidth * 1.055 * .36;
  const sourceX = fruitBounds.left + fruitBounds.width / 2 - bounds.left + Math.sin(radians) * openingOffset;
  const sourceY = fruitBounds.top + fruitBounds.height / 2 - bounds.top - Math.cos(radians) * openingOffset;
  const fall = Math.max(1, mouth - sourceY);
  const streamWidth = Math.max(4, Math.min(22, bottleWidth * .09));
  const travelTime = .21;
  const head = clamp(time / travelTime);
  const tail = clamp((time - 2.89) / travelTime);
  const samples = [];
  for (let index = 0; index <= 42; index++) {
    const t = tail + (head - tail) * index / 42;
    const neck = .48;
    const entry = Math.min(t / neck, 1);
    const descent = Math.max(0, (t - neck) / (1 - neck));
    const phase = time * 31 - t * 28;
    const streamX = sourceX + (x - sourceX) * entry * (2 - entry) + inside * .32 * descent * descent;
    const streamY = sourceY + fall * entry * (.28 + .72 * entry) + (level - mouth) * descent;
    const flutter = Math.sin(Math.PI * t) * (Math.sin(phase) + .34 * Math.sin(phase * 1.9));
    const halfWidth = streamWidth * (.59 - .22 * t + .078 * flutter);
    samples.push({ x: streamX + flutter * streamWidth * .07, y: streamY, halfWidth, phase, t });
  }

  // Overlapping, transparent ribbons carry reflections down the falling sheet.
  context.save();
  context.globalAlpha = flow;
  for (const [left, right, color] of [
    [-1, 1, "#d9e1ef86"],
    [-.9, -.59, "#fff4ecd0"],
    [-.54, .21, "#f5f3fcc3"],
    [.49, .83, "#fff9efaa"],
  ] as const) {
    context.beginPath();
    for (const sample of samples) {
      context.lineTo(sample.x + sample.halfWidth * (left + Math.sin(sample.phase) * .085), sample.y);
    }
    for (let index = samples.length - 1; index >= 0; index--) {
      const sample = samples[index];
      context.lineTo(sample.x + sample.halfWidth * (right + Math.sin(sample.phase + 1.2) * .095), sample.y);
    }
    context.closePath();
    context.fillStyle = color;
    context.fill();
  }
  context.restore();
}
