import * as THREE from "three";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createCodeEditorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");

  // Light frosted glass card (airy, cohesive with #F5FAFF)
  roundRect(ctx, 8, 8, 624, 404, 28);
  const bgGrad = ctx.createLinearGradient(0, 0, 640, 420);
  bgGrad.addColorStop(0, "#FFFFFF");
  bgGrad.addColorStop(1, "#EEF7FF");
  ctx.fillStyle = bgGrad;
  ctx.fill();

  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(7, 134, 201, 0.25)";
  ctx.stroke();

  // Top bar
  ctx.fillStyle = "rgba(7, 134, 201, 0.06)";
  roundRect(ctx, 10, 10, 620, 56, 26);
  ctx.fill();

  // Window dots
  const dots = ["#0786C9", "#36A9E8", "rgba(16, 36, 59, 0.18)"];
  dots.forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(44 + i * 22, 38, 6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  // Tab label
  ctx.fillStyle = "rgba(16, 36, 59, 0.65)";
  ctx.font = "500 18px 'IBM Plex Mono', monospace";
  ctx.fillText("neural_skill.py", 132, 44);

  // Code lines
  const lines = [
    [
      { text: "import ", color: "#0786C9" },
      { text: "gradmy", color: "#10243B" },
      { text: " as ", color: "#0786C9" },
      { text: "gm", color: "#36A9E8" },
    ],
    [],
    [
      { text: "def ", color: "#0786C9" },
      { text: "build_future", color: "#10243B" },
      { text: "(learner):", color: "rgba(16, 36, 59, 0.72)" },
    ],
    [
      { text: "  track = gm.", color: "rgba(16, 36, 59, 0.72)" },
      { text: "adaptive_ai", color: "#0786C9" },
      { text: "(", color: "rgba(16, 36, 59, 0.72)" },
    ],
    [
      { text: '    "Python"', color: "#36A9E8" },
      { text: ", ", color: "rgba(16, 36, 59, 0.55)" },
      { text: '"AI"', color: "#36A9E8" },
      { text: ", ", color: "rgba(16, 36, 59, 0.55)" },
      { text: '"Systems"', color: "#36A9E8" },
    ],
    [{ text: "  )", color: "rgba(16, 36, 59, 0.72)" }],
    [
      { text: "  return ", color: "#0786C9" },
      { text: "track.master()", color: "#10243B" },
    ],
  ];

  ctx.font = "500 22px 'IBM Plex Mono', monospace";
  let y = 116;
  lines.forEach((tokens, idx) => {
    // Line number
    ctx.fillStyle = "rgba(16, 36, 59, 0.25)";
    ctx.fillText(String(idx + 1).padStart(2, " "), 34, y);

    let x = 84;
    tokens.forEach((token) => {
      ctx.fillStyle = token.color;
      ctx.fillText(token.text, x, y);
      x += ctx.measureText(token.text).width;
    });
    y += 38;
  });

  // Bottom glowing accent bar
  const barGrad = ctx.createLinearGradient(44, 0, 596, 0);
  barGrad.addColorStop(0, "#0786C9");
  barGrad.addColorStop(1, "#36A9E8");
  ctx.fillStyle = barGrad;
  roundRect(ctx, 44, 372, 220, 6, 3);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createBrowserTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 620;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");

  // White frosted browser card
  roundRect(ctx, 8, 8, 604, 404, 28);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(7, 134, 201, 0.25)";
  ctx.stroke();

  // Top chrome bar
  ctx.fillStyle = "#F5FAFF";
  roundRect(ctx, 10, 10, 600, 64, 26);
  ctx.fill();

  // URL pill
  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, 118, 24, 384, 34, 17);
  ctx.fill();
  ctx.strokeStyle = "rgba(7, 134, 201, 0.16)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#0786C9";
  ctx.font = "500 16px 'IBM Plex Mono', monospace";
  ctx.fillText("gradmy.io/universe", 142, 47);

  // Left sidebar skeleton
  ctx.fillStyle = "#F5FAFF";
  roundRect(ctx, 28, 94, 148, 292, 16);
  ctx.fill();

  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i === 0 ? "#0786C9" : "rgba(16, 36, 59, 0.12)";
    roundRect(ctx, 44, 118 + i * 44, i === 0 ? 114 : 96, 16, 8);
    ctx.fill();
  }

  // Main chart area
  ctx.fillStyle = "#F5FAFF";
  roundRect(ctx, 196, 94, 396, 186, 18);
  ctx.fill();

  // Smooth learning curve
  ctx.beginPath();
  ctx.moveTo(220, 240);
  ctx.bezierCurveTo(280, 232, 310, 160, 380, 172);
  ctx.bezierCurveTo(445, 184, 490, 122, 566, 120);
  ctx.lineWidth = 5;
  const lineGrad = ctx.createLinearGradient(220, 0, 566, 0);
  lineGrad.addColorStop(0, "#0786C9");
  lineGrad.addColorStop(1, "#36A9E8");
  ctx.strokeStyle = lineGrad;
  ctx.stroke();

  // Bottom stat cards
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = i === 0 ? "#10243B" : "#E8F5FD";
    roundRect(ctx, 196 + i * 204, 296, 192, 90, 16);
    ctx.fill();

    ctx.fillStyle = i === 0 ? "#36A9E8" : "#0786C9";
    roundRect(ctx, 218 + i * 204, 320, 72, 12, 6);
    ctx.fill();

    ctx.fillStyle = i === 0 ? "rgba(255,255,255,0.75)" : "#10243B";
    roundRect(ctx, 218 + i * 204, 346, 124, 14, 7);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createMobileScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");

  // Screen background
  roundRect(ctx, 4, 4, 312, 592, 36);
  ctx.fillStyle = "#F5FAFF";
  ctx.fill();

  // Dynamic Island notch
  ctx.fillStyle = "#10243B";
  roundRect(ctx, 112, 22, 96, 22, 11);
  ctx.fill();

  // Header
  ctx.fillStyle = "#10243B";
  ctx.font = "700 22px 'Satoshi', 'Instrument Sans', sans-serif";
  ctx.fillText("Gradmy", 32, 86);

  ctx.fillStyle = "#0786C9";
  ctx.font = "600 13px 'IBM Plex Mono', monospace";
  ctx.fillText("AI & SOFTWARE", 32, 110);

  // Progress ring
  ctx.beginPath();
  ctx.arc(160, 218, 66, 0, Math.PI * 2);
  ctx.lineWidth = 14;
  ctx.strokeStyle = "rgba(7, 134, 201, 0.14)";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(160, 218, 66, -Math.PI / 2, Math.PI * 1.15);
  ctx.lineCap = "round";
  const ringGrad = ctx.createLinearGradient(94, 152, 226, 284);
  ringGrad.addColorStop(0, "#0786C9");
  ringGrad.addColorStop(1, "#36A9E8");
  ctx.strokeStyle = ringGrad;
  ctx.stroke();

  ctx.fillStyle = "#10243B";
  ctx.font = "700 28px 'Satoshi', 'Instrument Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("84%", 160, 228);
  ctx.textAlign = "left";

  // Module cards
  const cards = [
    { bg: "#FFFFFF", accent: "#0786C9" },
    { bg: "#10243B", accent: "#36A9E8" },
    { bg: "#FFFFFF", accent: "#36A9E8" },
  ];
  cards.forEach((c, idx) => {
    const y = 322 + idx * 78;
    roundRect(ctx, 26, y, 268, 62, 16);
    ctx.fillStyle = c.bg;
    ctx.fill();

    ctx.fillStyle = c.accent;
    roundRect(ctx, 44, y + 20, 24, 24, 8);
    ctx.fill();

    ctx.fillStyle = c.bg === "#10243B" ? "#FFFFFF" : "#10243B";
    roundRect(ctx, 82, y + 20, 142, 10, 5);
    ctx.fill();

    ctx.fillStyle =
      c.bg === "#10243B" ? "rgba(255,255,255,0.38)" : "rgba(16,36,59,0.22)";
    roundRect(ctx, 82, y + 38, 92, 8, 4);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createParticleSpriteTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.28, "rgba(54, 169, 232, 0.85)");
  grad.addColorStop(0.65, "rgba(7, 134, 201, 0.2)");
  grad.addColorStop(1, "rgba(7, 134, 201, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
