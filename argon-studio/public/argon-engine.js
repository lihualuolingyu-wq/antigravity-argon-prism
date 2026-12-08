
(() => {
const LOOP_MS=16000;
const QUIET_PRESET=Object.freeze({"cameraShake":false,"charGlitch":false,"beat1Shockwave":false,"beat2Slash":false,"beat3Shutter":false,"beat4CounterSlash":false,"charFloat":true,"floatAmp":0.65,"charOffsetX":0,"halo":true,"weldingArc":true,"sparkIntensity":0.85,"bgArchitecture":true,"conveyorRibbons":true,"fgBlades":true,"hudText":true,"hudBarcode":true,"hudLayout":"classic","paperGrain":true,"themeMode":"light","transparentBg":false,"sceneScale":1,"sceneX":0,"sceneY":0,"edgeFeather":false,"modelName":"ARGON","modelNumber":"04"});
const CORNER_PRESET=Object.freeze({...QUIET_PRESET,transparentBg:true,sceneScale:0.50,sceneX:0,sceneY:0,edgeFeather:false,paperGrain:false,hudBarcode:false,conveyorRibbons:false,hudLayout:'topRight'});
const MINIMAL_PRESET=Object.freeze({...QUIET_PRESET,bgArchitecture:false,conveyorRibbons:false,fgBlades:false,hudText:false,hudBarcode:false,weldingArc:false});
const ORIGINAL_PRESET=Object.freeze({...QUIET_PRESET,cameraShake:true,charGlitch:true,beat1Shockwave:true,beat2Slash:true,beat3Shutter:true,beat4CounterSlash:true,floatAmp:1,sparkIntensity:1});

  const argonSp = (s, sep = " ") => { const t = String(s ?? "").trim(); return t ? Array.from(t).join(sep) : ""; };
const argonName = (o) => String(o?.modelName ?? "ARGON").trim().slice(0, 20);
const argonNum = (o) => String(o?.modelNumber ?? "04").trim().slice(0, 8);
const { drawBackgroundArchitecture, drawTiltedHaloArc } = (() => {
// High-Density Constructivist Background Architecture & Multi-Ring Cyber Halo
// 1920x1080 | Exact mathematical seamless loop for p in [0, 1)

const W = 1920;
const H = 1080;

function drawStar(ctx, x, y, rOut, rIn, rot, fill, stroke = null, lw = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? rOut : rIn;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && lw > 0) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  ctx.restore();
}

function drawBackgroundArchitecture(ctx, p, opts = {}) {
  const { inverted = false, mx = 0, my = 0, impact = 0, charCenter = { x: 1220, y: 540 } } = opts;
  const t2pi = p * Math.PI * 2;

  const bg = inverted ? "#0F1224" : "#F4F1EC";
  const ink = inverted ? "#F4F1EC" : "#141729";
  const ind = inverted ? "#2A2566" : "#564EB8";
  const indDeep = inverted ? "#1D194A" : "#342E7A";
  const cyn = inverted ? "#5CE1FF" : "#1FB6F0";
  const mag = inverted ? "#FF6EE6" : "#DE4EC8";
  const gridCol = inverted ? "rgba(92,225,255,0.11)" : "rgba(20,23,41,0.065)";

  if (!opts.transparentBg) {
  // 0. Base paper / cyber-ink ground
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 1. Precision architectural blueprint grid + intersection crosshairs
  ctx.save();
  ctx.strokeStyle = gridCol;
  ctx.lineWidth = 1;
  const step = 120;
  for (let x = 60; x < W; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 60; y < H; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.strokeStyle = inverted ? "rgba(92,225,255,0.28)" : "rgba(86,78,184,0.22)";
  for (let x = 180; x < W - 120; x += step * 2) {
    for (let y = 180; y < H - 100; y += step * 2) {
      ctx.beginPath();
      ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6);
      ctx.stroke();
    }
  }
  ctx.restore();

  }
  // 2. Oversized hollow architectural stroked background typography (parallax drift)
  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = inverted ? "rgba(92,225,255,0.13)" : "rgba(20,23,41,0.075)";
  ctx.font = `900 290px "Arial Black", "Segoe UI", sans-serif`;
  ctx.textBaseline = "middle";
  const wmX = Math.sin(t2pi) * 26 - mx * 12;
  const _wmN = argonName(opts), _wmNo = argonNum(opts), _wmT = _wmN ? (_wmNo ? `${_wmN}//${_wmNo}` : _wmN) : _wmNo;
  if (_wmT) ctx.strokeText(_wmT, 90 + wmX, 210, 1480);
  ctx.strokeText("GEMINI", 540 - wmX, 920);
  ctx.restore();

  if (opts.conveyorRibbons !== false) {
  // 3. Kinetic 45° diagonal industrial conveyor ribbons (scrolling seamlessly in integer period!)
  ctx.save();
  ctx.translate(980 - mx * 8, 520 - my * 6);
  ctx.rotate(-Math.PI / 4);

  // Ribbon A: scrolling bold chevron arrows (>>>)
  const ribW = 6400;
  const pitch = 72;
  const scrollA = (p * 8 % 1) * pitch;
  ctx.fillStyle = inverted ? "rgba(31,182,240,0.08)" : "rgba(86,78,184,0.065)";
  ctx.fillRect(-ribW / 2, -260, ribW, 56);
  ctx.strokeStyle = inverted ? "rgba(92,225,255,0.45)" : "rgba(86,78,184,0.28)";
  ctx.lineWidth = 3;
  for (let x = -ribW / 2 - pitch; x < ribW / 2 + pitch; x += pitch) {
    const cx = x + scrollA;
    ctx.beginPath();
    ctx.moveTo(cx - 14, -244);
    ctx.lineTo(cx + 4, -232);
    ctx.lineTo(cx - 14, -220);
    ctx.stroke();
  }

  // Ribbon B: scrolling Constructivist telemetry ticker strip
  const _tkN = argonName(opts) || "ARGON", _tkNo = argonNum(opts);
  const tickStr = `${_tkN}${_tkNo ? "-" + _tkNo : ""} // PROJECT ${_tkN} // GEMINI // 12.06 // CONSTRUCTIVIST GRAPHIC MATRIX //   `;
  ctx.fillStyle = inverted ? "rgba(222,78,200,0.12)" : "rgba(20,23,41,0.055)";
  ctx.fillRect(-ribW / 2, 238, ribW, 34);
  ctx.fillStyle = inverted ? "rgba(255,110,230,0.55)" : "rgba(20,23,41,0.34)";
  ctx.font = `700 15px "Consolas", monospace`;
  ctx.textBaseline = "middle";
  const unitW = ctx.measureText(tickStr).width;
  const scrollB = ((p * 2) % 1) * unitW;
  for (let x = -ribW / 2 - unitW; x < ribW / 2 + unitW; x += unitW) {
    ctx.fillText(tickStr, x - scrollB, 255);
  }

  // Ribbon C: diagonal hazard-stripe bar pulsing subtly
  const hazPitch = 36;
  const scrollC = ((p * 12) % 1) * hazPitch;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-ribW / 2, -204, ribW, 12);
  ctx.clip();
  ctx.fillStyle = inverted ? "rgba(92,225,255,0.28)" : "rgba(31,182,240,0.24)";
  for (let x = -ribW / 2 - hazPitch; x < ribW / 2 + hazPitch; x += hazPitch) {
    const hx = x + scrollC;
    ctx.beginPath();
    ctx.moveTo(hx, -204);
    ctx.lineTo(hx + 16, -204);
    ctx.lineTo(hx + 4, -192);
    ctx.lineTo(hx - 12, -192);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();

  }
  // 4. MONUMENTAL NESTED MECHANICAL ASTROLABE / PROTRACTOR behind Neon Gemini!
  const ax = charCenter.x - mx * 14;
  const ay = charCenter.y - my * 10;
  const kickR = impact * 22;

  ctx.save();
  ctx.translate(ax, ay);

  // Outer giant degree protractor ring (rotates +1 full turn per loop)
  ctx.save();
  ctx.rotate(t2pi);
  const rOuter = 438 + kickR;
  ctx.strokeStyle = inverted ? "rgba(92,225,255,0.32)" : "rgba(20,23,41,0.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, rOuter, 0, Math.PI * 2); ctx.stroke();

  // 72 crisp radial protractor ticks
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const len = isMajor ? 22 : 9;
    ctx.strokeStyle = isMajor ? (i % 12 === 0 ? cyn : ind) : (inverted ? "rgba(244,241,236,0.25)" : "rgba(20,23,41,0.22)");
    ctx.lineWidth = isMajor ? 2.4 : 1.1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (rOuter - len), Math.sin(a) * (rOuter - len));
    ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
    ctx.stroke();
  }

  // Bold segmented cyan & magenta outer arcs
  ctx.strokeStyle = cyn;
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, rOuter + 14, -0.5, 0.75); ctx.stroke();
  ctx.strokeStyle = mag;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, rOuter + 14, 2.3, 3.25); ctx.stroke();
  ctx.restore();

  // Middle counter-rotating mechanical sector ring (-2 turns per loop)
  ctx.save();
  ctx.rotate(-t2pi * 2);
  const rMid = 345 + kickR * 0.7;
  ctx.strokeStyle = ind;
  ctx.lineWidth = 14;
  ctx.setLineDash([78, 42, 24, 38]);
  ctx.beginPath(); ctx.arc(0, 0, rMid, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  // Radial vernier needles
  for (let k = 0; k < 4; k++) {
    const a = k * (Math.PI / 2) + 0.4;
    ctx.strokeStyle = k % 2 === 0 ? cyn : mag;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (rMid - 48), Math.sin(a) * (rMid - 48));
    ctx.lineTo(Math.cos(a) * (rMid + 34), Math.sin(a) * (rMid + 34));
    ctx.stroke();
    drawStar(ctx, Math.cos(a) * (rMid + 46), Math.sin(a) * (rMid + 46), 10, 3, a, k % 2 === 0 ? cyn : mag);
  }
  ctx.restore();

  // Inner sharp geometric triangle/hexagon core (+1 turn per loop)
  ctx.save();
  ctx.rotate(t2pi);
  const rIn = 235 + kickR * 0.4;
  ctx.strokeStyle = inverted ? "rgba(255,110,230,0.45)" : "rgba(222,78,200,0.30)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
    else ctx.lineTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // 5. Classic Constructivist Bold Geometric Composition Blocks (behind character)
  const drift1 = Math.sin(t2pi) * 14;
  const drift2 = Math.cos(t2pi) * 12;

  // Bold solid indigo disk behind lower-left hair flow
  ctx.save();
  const cxD = 788 + drift1 * 0.7 - mx * 10;
  const cyD = 626 - drift2 * 0.5 - my * 8;
  ctx.fillStyle = ind;
  ctx.beginPath(); ctx.arc(cxD, cyD, 178 + impact * 10, 0, Math.PI * 2); ctx.fill();

  // Concentric hollow cyan cutout ring intersecting the indigo disk
  ctx.strokeStyle = cyn;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cxD - 18, cyD - 12, 196, Math.PI * 0.72 + Math.sin(t2pi) * 0.25, Math.PI * 1.48 + Math.sin(t2pi) * 0.25);
  ctx.stroke();

  // Sharp Constructivist split-triangle wedge upper-center
  const sx = 808, sy = 196 + drift2 * 0.9;
  ctx.fillStyle = ind;
  ctx.beginPath();
  ctx.moveTo(sx, sy); ctx.lineTo(sx + 142, sy); ctx.lineTo(sx, sy + 142);
  ctx.closePath(); ctx.fill();

  // Parallel magenta/cyan accent bars beside triangle
  ctx.fillStyle = cyn;
  ctx.fillRect(sx + 154, sy, 10, 62 + impact * 18);
  ctx.fillStyle = mag;
  ctx.fillRect(sx + 172, sy + 18, 6, 44);

  // Orbiting geometric hollow diamonds & floating micro-crosses in open paper space
  const floaters = [
    [652, 174, 16, 1, cyn],
    [1040, 128, 12, -2, mag],
    [712, 376, 10, 2, ink],
    [1510, 148, 15, -1, ind],
  ];
  for (const [fx, fy, sz, dir, col] of floaters) {
    ctx.save();
    ctx.translate(fx + Math.sin(t2pi * Math.abs(dir) + fx) * 12, fy + Math.cos(t2pi * Math.abs(dir)) * 10);
    ctx.rotate(t2pi * dir + Math.PI / 4);
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
    ctx.restore();
  }
  ctx.restore();

  // 6. Bold Constructivist Diagonal Structural Bars launching from BOTTOM-LEFT into the composition!
  // (Direct homage to reference's dynamic bottom-left launching beams, slicing behind hair & framing the left-lower margin)
  ctx.save();
  const blPush = Math.sin(t2pi) * 26 + impact * 34;

  // Helper: 45° beam launching upward-right from bottom-left origin (x0, 1080) with length L and thickness th
  const drawBLBeam = (x0, th, len, col, alpha = 1) => {
    const ux = Math.SQRT1_2;
    const uy = -Math.SQRT1_2;
    const nx = -uy; // perpendicular right-down
    const ny = ux;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x0 + ux * len, H + uy * len);
    ctx.lineTo(x0 + ux * len + nx * th, H + uy * len + ny * th);
    ctx.lineTo(x0 + nx * th, H + ny * th);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  // Main dramatic charcoal-ink architectural beam launching from bottom-left behind hair flow
  drawBLBeam(455, 68, 760 + blPush * 1.4, ink, 0.96);
  // Vivid electric-cyan companion blade right beside it
  drawBLBeam(534, 24, 610 + blPush * 1.8, cyn, 0.95);
  // Indigo structural bar thrusting from lower-left corner edge (leaves dot-matrix legible!)
  drawBLBeam(215, 42, 410 + blPush * 1.2, ind, 0.92);
  // Razor neon-magenta spear shooting far across the canvas
  drawBLBeam(268, 10, 690 + blPush * 2.1, mag, 0.95);
  // Secondary dark short anchor wedge tucked in far bottom-left corner
  drawBLBeam(0, 52, 235 + blPush * 0.8, ink, 0.90);
  drawBLBeam(60, 14, 290 + blPush * 1.1, cyn, 0.92);

  // Sharp 45° Architectural Structural Vectors
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(1460, 350); ctx.lineTo(1460 + 2800, 350 - 2800);
  ctx.moveTo(520, 1080); ctx.lineTo(520 + 3800, 1080 - 3800);
  ctx.stroke();

  ctx.strokeStyle = cyn;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(552, 1080); ctx.lineTo(552 + 3800, 1080 - 3800);
  ctx.stroke();
  ctx.restore();

  // 7. RIGHT-SIDE ARCHITECTURAL SPINE (Clean sleek vertical indigo/ink tower — NO frosted white box!)
  ctx.save();
  // Parallel 45-degree accents extend naturally beyond the local scene.
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = ink;
  ctx.beginPath(); ctx.moveTo(1715, 118); ctx.lineTo(4515, -2682); ctx.stroke();
  ctx.strokeStyle = cyn;
  ctx.beginPath(); ctx.moveTo(1715, 100); ctx.lineTo(4515, -2700); ctx.stroke();
  // Upper slanted indigo tower
  ctx.fillStyle = ind;
  ctx.beginPath();
  ctx.moveTo(1715, 118);
  ctx.lineTo(1920, -87);
  ctx.lineTo(1920, 560);
  ctx.lineTo(1715, 560);
  ctx.closePath();
  ctx.fill();

  // Crisp deep-indigo inner stripe
  ctx.fillStyle = indDeep;
  ctx.fillRect(1715, 420, 205, 140);

  // Kinetic vertical telemetry gauge left of spine
  const barH = 150 + Math.sin(t2pi * 2) * 38 + impact * 45;
  ctx.fillStyle = ind;
  ctx.beginPath();
  ctx.moveTo(1676, 36); ctx.lineTo(1696, 16);
  ctx.lineTo(1696, Math.max(44, barH)); ctx.lineTo(1676, Math.max(44, barH));
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = cyn;
  ctx.fillRect(1676, barH + 8, 20, 14);
  ctx.fillStyle = mag;
  ctx.fillRect(1676, barH + 28, 20, 6);

  // Top-right Neon Gemini dual-layer 4-point emblem
  drawStar(ctx, 1820, 126, 36, 10, t2pi * 0.5, "#F4F1EC");
  drawStar(ctx, 1820, 126, 17, 4.8, -t2pi, cyn);

  // Vertical tracked label & dynamic coordinate numbers
  ctx.save();
  ctx.translate(1820, 315);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = "rgba(244, 241, 236, 0.90)";
  ctx.font = `700 15px "Consolas", "Segoe UI", monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const _spN = argonName(opts), _spNo = argonNum(opts), _spT = _spN ? (_spNo ? `—  ${argonSp(_spN)}   U N I T   //   ${argonSp(_spNo)}  —` : `—  ${argonSp(_spN)}   U N I T  —`) : (_spNo ? `—  U N I T   //   ${argonSp(_spNo)}  —` : "");
  if (_spT) ctx.fillText(_spT, 0, 0, 310);
  ctx.restore();

  // Animated right-spine segmented LED indicator bars
  for (let i = 0; i < 6; i++) {
    const active = ((Math.floor(p * 18) + i) % 6) < 2;
    ctx.fillStyle = active ? (i % 2 === 0 ? cyn : mag) : "rgba(244,241,236,0.22)";
    ctx.fillRect(1752 + i * 24, 466, 16, 6);
  }
  ctx.fillStyle = "rgba(244,241,236,0.55)";
  ctx.fillRect(1752, 488, 136, 1.5);

  // Lower-right solid dark structural wedge (background behind foreground blades)
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(1715, 560);
  ctx.lineTo(1920, 560);
  ctx.lineTo(1920, 1080);
  ctx.lineTo(1360, 1080);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTiltedHaloArc(ctx, cx, cy, rx, ry, tilt, p, isFront, inverted = false) {
  const t2pi = p * Math.PI * 2;
  const ink = inverted ? "#F4F1EC" : "#141729";
  const cyn = inverted ? "#5CE1FF" : "#1FB6F0";
  const mag = inverted ? "#FF6EE6" : "#DE4EC8";
  const ind = inverted ? "#7D74FF" : "#564EB8";

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  const a0 = isFront ? 0 : Math.PI;
  const a1 = isFront ? Math.PI : Math.PI * 2;

  // Outer fine technical dashed satellite ring
  ctx.strokeStyle = inverted ? "rgba(92,225,255,0.55)" : "rgba(86,78,184,0.45)";
  ctx.lineWidth = 2;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx + 22, ry + 10, 0, a0, a1);
  ctx.stroke();
  ctx.setLineDash([]);

  // Primary bold dark halo chassis
  ctx.strokeStyle = ink;
  ctx.lineWidth = 17;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
  ctx.stroke();

  // Inner vivid neon core band
  const g = ctx.createLinearGradient(-rx, 0, rx, 0);
  g.addColorStop(0, ind);
  g.addColorStop(0.5, cyn);
  g.addColorStop(1, mag);
  ctx.strokeStyle = g;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
  ctx.stroke();

  // 3 orbiting diamond/4-star satellites (exact integer revolutions per loop!)
  for (let k = 0; k < 3; k++) {
    const theta = (t2pi * 2 + (k * Math.PI * 2) / 3) % (Math.PI * 2);
    const inFront = theta >= 0 && theta <= Math.PI;
    if (inFront === isFront) {
      const sx = Math.cos(theta) * (rx + 22);
      const sy = Math.sin(theta) * (ry + 10);
      drawStar(ctx, sx, sy, k === 0 ? 15 : 10, k === 0 ? 4.2 : 3, theta, k % 2 === 0 ? cyn : mag, ink, 1.4);
    }
  }
  ctx.restore();
}

return { drawBackgroundArchitecture, drawTiltedHaloArc };
})();
  const { drawWeldingArcFX, drawForegroundBlades, drawSwissConstructivistHUD, drawTopRightHUD } = (() => {
// High-Density Foreground Constructivist Blades, Welding Plasma Arc FX & Swiss Telemetry HUD
// 1920x1080 | Exact mathematical seamless loop for p in [0, 1) | ZERO translucent right-side box!

const W = 1920;
const H = 1080;

function clamp(v, a = 0, b = 1) { return Math.max(a, Math.min(b, v)); }
function easeOutExpo(t) { t = clamp(t, 0, 1); return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }

// Deterministic hash on integer steps -> crisp crackling electric jitter that loops seamlessly!
function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function drawFourStar(ctx, x, y, rOut, rIn, rot, fill, stroke = null, lw = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? rOut : rIn;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && lw > 0) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  ctx.restore();
}

// 1. WELDING TORCH PLASMA LIGHTNING ARC, TARGETING RETICLE & FLOATING 4-POINT NEON STARS
function drawWeldingArcFX(ctx, torchX, torchY, p, opts = {}) {
  const { inverted = false, surge = 0 } = opts;
  const t2pi = p * Math.PI * 2;
  const ink = inverted ? "#F4F1EC" : "#141729";
  const cyn = inverted ? "#5CE1FF" : "#1FB6F0";
  const mag = inverted ? "#FF74E8" : "#DE4EC8";
  const ind = inverted ? "#8E7EF0" : "#564EB8";

  // Quantized 32-step crackling phase across the 16s loop (wraps cleanly: step 0 == step 320)
  const stepQ = Math.floor(p * 320) % 320;
  const flare = 0.45 + 0.35 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * 6), 2) + surge * 1.15;

  ctx.save();
  ctx.translate(torchX, torchY);

  // Outer snap-in industrial targeting brackets
  const brkR = 64 - surge * 14 + Math.sin(t2pi * 2) * 4;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate(i * (Math.PI / 2) + Math.PI / 4 + Math.sin(t2pi) * 0.15);
    ctx.beginPath();
    ctx.moveTo(brkR - 12, -10);
    ctx.lineTo(brkR, -10);
    ctx.lineTo(brkR, 10);
    ctx.lineTo(brkR - 12, 10);
    ctx.stroke();
    ctx.restore();
  }

  // Counter-rotating dashed reticle ring
  ctx.save();
  ctx.rotate(t2pi * 2);
  ctx.strokeStyle = cyn;
  ctx.lineWidth = 2.2;
  ctx.setLineDash([14, 8, 4, 8]);
  ctx.beginPath();
  ctx.arc(0, 0, 44 + flare * 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Expanding geometric diamond shockwaves (2 periodic waves)
  for (let k = 0; k < 2; k++) {
    const cyc = (p * 4 + k * 0.5) % 1;
    const rad = 18 + easeOutExpo(cyc) * (105 + surge * 55);
    const a = (1 - cyc) * (0.65 + surge * 0.3);
    if (a > 0.04) {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.rotate(Math.PI / 4 + k * 0.35);
      ctx.strokeStyle = k === 0 ? cyn : mag;
      ctx.lineWidth = 2.4 * (1 - cyc) + 0.8;
      ctx.strokeRect(-rad / 2, -rad / 2, rad, rad);
      ctx.restore();
    }
  }

  // PROCEDURAL JAGGED ELECTRIC WELDING LIGHTNING ARCS (5 crackling filaments!)
  const arcCount = surge > 0.15 ? 7 : 5;
  for (let i = 0; i < arcCount; i++) {
    const baseAng = -Math.PI * 0.95 + (i / Math.max(1, arcCount - 1)) * Math.PI * 1.15;
    const hSeed = stepQ * 13 + i * 71;
    const arcLen = (52 + hash1(hSeed) * 68) * (0.85 + surge * 0.75);
    const segs = 5;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let s = 1; s <= segs; s++) {
      const f = s / segs;
      const jitter = (hash1(hSeed + s * 17) - 0.5) * 28 * Math.sin(f * Math.PI);
      const px = Math.cos(baseAng) * arcLen * f - Math.sin(baseAng) * jitter;
      const py = Math.sin(baseAng) * arcLen * f + Math.cos(baseAng) * jitter;
      ctx.lineTo(px, py);
    }
    ctx.strokeStyle = i % 2 === 0 ? cyn : mag;
    ctx.lineWidth = 2.6 + surge * 1.4;
    ctx.stroke();

    // Hot white core filament
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // High-velocity flying vector spark streaks (10 periodic sparks)
  for (let i = 0; i < 10; i++) {
    const cyc = (p * 6 + i * 0.11) % 1;
    const ang = -Math.PI * 1.15 + (i / 10) * Math.PI * 1.45;
    const dist = 22 + easeOutExpo(cyc) * (130 + surge * 65);
    const len = (1 - cyc) * 26;
    if (len > 2) {
      ctx.strokeStyle = i % 3 === 0 ? mag : cyn;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * dist, Math.sin(ang) * dist);
      ctx.lineTo(Math.cos(ang) * (dist + len), Math.sin(ang) * (dist + len));
      ctx.stroke();
    }
  }

  // Intense electric 4-point welding core star
  drawFourStar(ctx, 0, 0, 30 + flare * 16, 7 + flare * 3, Math.sin(t2pi * 2) * 0.2, cyn, ink, 1.8);
  drawFourStar(ctx, 0, 0, 17 + flare * 8, 4, Math.PI / 4, "#FFFFFF");
  ctx.restore();

  // Floating Constructivist 4-point neon stars (homage to her original character sheet!)
  const floatingStars = [
    { x: torchX - 88, y: torchY - 62, r: 34, phase: 0.0, col: cyn, rim: ind },
    { x: torchX - 118, y: torchY + 72, r: 24, phase: 1.8, col: mag, rim: ink },
    { x: 1626, y: 214, r: 32, phase: 3.1, col: cyn, rim: ink },
    { x: 1664, y: 392, r: 18, phase: 4.4, col: mag, rim: ind },
  ];
  for (const st of floatingStars) {
    const sy = st.y + Math.sin(t2pi * 2 + st.phase) * 12;
    const sx = st.x + Math.cos(t2pi + st.phase) * 6;
    const sc = 1 + surge * 0.22;
    // Offset shadow silhouette for bold graphic print depth
    drawFourStar(ctx, sx + 5, sy + 5, st.r * sc, st.r * 0.30 * sc, Math.sin(t2pi + st.phase) * 0.16, ink);
    drawFourStar(ctx, sx, sy, st.r * sc, st.r * 0.30 * sc, Math.sin(t2pi + st.phase) * 0.16, st.col, "#FFFFFF", 2);
    drawFourStar(ctx, sx, sy, st.r * 0.45 * sc, st.r * 0.14 * sc, Math.sin(t2pi + st.phase) * 0.16, "#FFFFFF");
  }
}

// 2. FOREGROUND RAZOR INTERLOCKING BLADES & ARCHITECTURAL RULER FRAMING (ZERO frosted box!)
function drawForegroundBlades(ctx, p, opts = {}) {
  const { inverted = false, impact = 0 } = opts;
  const t2pi = p * Math.PI * 2;
  const bg = inverted ? "#0F1224" : "#F4F1EC";
  const ink = inverted ? "#F4F1EC" : "#141729";
  const ind = inverted ? "#4038A8" : "#564EB8";
  const cyn = inverted ? "#5CE1FF" : "#1FB6F0";
  const mag = inverted ? "#FF6EE6" : "#DE4EC8";

  ctx.save();
  const cutDrift = Math.sin(t2pi) * 18;
  const bladeSlide = Math.sin(t2pi) * 28 + impact * 22;

  // FOREGROUND BOTTOM-LEFT LAUNCHING CONSTRUCTIVIST BARS (interlocking IN FRONT of hair tips for razor depth!)
  const drawFGBLBar = (x0, th, len, col) => {
    const ux = Math.SQRT1_2, uy = -Math.SQRT1_2;
    const nx = -uy, ny = ux;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x0 + ux * len, H + uy * len);
    ctx.lineTo(x0 + ux * len + nx * th, H + uy * len + ny * th);
    ctx.lineTo(x0 + nx * th, H + ny * th);
    ctx.closePath();
    ctx.fill();
  };
  const blFG = Math.sin(t2pi) * 22 + impact * 32;
  // Crisp cyan bar slashing diagonally OVER the pink hair tips from bottom-left!
  drawFGBLBar(376, 18, 340 + blFG * 1.3, cyn);
  // Thin ink spear cutting across lower-left hair
  drawFGBLBar(404, 8, 430 + blFG * 1.6, ink);
  // Sharp neon-magenta accent bar launching from bottom-left corner
  drawFGBLBar(118, 12, 210 + blFG, mag);

  // Paper negative-space vertical bar cleanly biting lower-left hair tips
  ctx.save();
  if(opts.transparentBg) ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = bg;
  ctx.fillRect(618, 870 + cutDrift * 0.6, 52, 210);
  ctx.restore();
  // Thin cyan registration accent inside cut
  ctx.fillStyle = cyn;
  ctx.fillRect(618, 870 + cutDrift * 0.6, 52, 6);

  // Mid-bottom stepped negative-space wedge biting lower jacket/belt edge
  ctx.save();
  if(opts.transparentBg) ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(1005, 766 + cutDrift * 0.4);
  ctx.lineTo(1315, 966 + cutDrift * 0.4);
  ctx.lineTo(1315, 1080);
  ctx.lineTo(1080, 1080);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Sharp ink trim edge along the wedge
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(1005, 766 + cutDrift * 0.4);
  ctx.lineTo(1315, 966 + cutDrift * 0.4);
  ctx.stroke();

  // RAZOR 45° DIAGONAL BLADE ASSEMBLY IN BOTTOM-RIGHT (clean, vivid, zero ugly grey box!)
  const drawDiag = (xBottom, width, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(xBottom, 1080);
    ctx.lineTo(1920 + 400, 1080 - (1920 - xBottom) - 400);
    ctx.lineTo(1920 + 400, 1080 - (1920 - xBottom) - 400 + width);
    ctx.lineTo(xBottom + width, 1080);
    ctx.closePath();
    ctx.fill();
  };

  // Thin leading magenta razor
  drawDiag(1264 + bladeSlide * 1.15, 12, mag);
  // Wide electric cyan primary blade
  drawDiag(1292 + bladeSlide, 74, cyn);

  // Scrolling kinetic white chevron dashes embedded inside the cyan blade!
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(1292 + bladeSlide, 1080);
  ctx.lineTo(1920 + 400, 1080 - (1920 - (1292 + bladeSlide)) - 400);
  ctx.lineTo(1920 + 400, 1080 - (1920 - (1292 + bladeSlide)) - 400 + 74);
  ctx.lineTo(1366 + bladeSlide, 1080);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = "rgba(244, 241, 236, 0.72)";
  ctx.lineWidth = 3;
  const chPitch = 56;
  const chShift = ((p * 10) % 1) * chPitch;
  for (let k = -4; k < 22; k++) {
    const sx = 1280 + k * chPitch + chShift;
    const sy = 1080 - k * chPitch - chShift;
    ctx.beginPath();
    ctx.moveTo(sx + 8, sy + 16);
    ctx.lineTo(sx + 34, sy + 16);
    ctx.lineTo(sx + 34, sy + 42);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp paper-white hairline separator
  ctx.save();
  if(opts.transparentBg) ctx.globalCompositeOperation = "destination-out";
  drawDiag(1372 + bladeSlide, 6, bg);
  ctx.restore();
  // Deep ink counter-blade
  drawDiag(1392 + bladeSlide * 0.75, 58, ink);
  // Indigo accent strip
  drawDiag(1462 + bladeSlide * 0.55, 22, ind);

  // Bottom-right clean paper corner wedge for Swiss index
  ctx.save();
  if(opts.transparentBg) ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(1635, 1080);
  ctx.lineTo(1920, 795);
  ctx.lineTo(1920, 1080);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Crisp index typography in bottom-right wedge
  ctx.fillStyle = ink;
  ctx.font = `700 24px "Consolas", monospace`;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const _fgNo = argonNum(opts);
  if (_fgNo) ctx.fillText(_fgNo, 1864, 948, 120);
  ctx.fillStyle = ind;
  ctx.fillRect(1816, 970, 48, 2.5);
  ctx.fillStyle = ink;
  ctx.font = `700 18px "Segoe UI", sans-serif`;
  const _fgN = argonName(opts);
  ctx.fillText(_fgN ? `${argonSp(_fgN)} · G E M I N I` : "G E M I N I", 1864, 998, 250);
  // Animated thin cyan/magenta progress bar
  ctx.fillStyle = "rgba(20,23,41,0.16)";
  ctx.fillRect(1716, 1020, 148, 4);
  ctx.fillStyle = cyn;
  ctx.fillRect(1716, 1020, 148 * p, 4);
  ctx.fillStyle = mag;
  ctx.fillRect(1716 + 148 * p - 8, 1018, 8, 8);

  // Top & Bottom micro architectural vernier ruler tracks (poster-grade density!)
  ctx.strokeStyle = inverted ? "rgba(244,241,236,0.28)" : "rgba(20,23,41,0.22)";
  ctx.lineWidth = 1.2;
  for (let x = 220; x <= 1620; x += 28) {
    const big = (x - 220) % 140 === 0;
    ctx.beginPath();
    if (opts.hudBarcode !== false) { ctx.moveTo(x, 0); ctx.lineTo(x, big ? 16 : 8); }
    ctx.moveTo(x, H); ctx.lineTo(x, H - (big ? 16 : 8));
    ctx.stroke();
  }
  // Sliding vernier caret along top & bottom edges
  if (opts.hudBarcode !== false) {
  const vX = 220 + ((p * 2) % 1) * 1400;
  ctx.fillStyle = cyn;
  ctx.beginPath(); ctx.moveTo(vX, 18); ctx.lineTo(vX - 7, 6); ctx.lineTo(vX + 7, 6); ctx.closePath(); ctx.fill();
  }
  const vX2 = 1620 - ((p * 2) % 1) * 1400;
  ctx.fillStyle = mag;
  ctx.beginPath(); ctx.moveTo(vX2, H - 18); ctx.lineTo(vX2 - 7, H - 6); ctx.lineTo(vX2 + 7, H - 6); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// 3. CUSTOM GEOMETRIC CONSTRUCTIVIST TITLE "GEMINI" + HIGH-DENSITY SWISS TELEMETRY HUD
function drawConstructivistGeminiTitle(ctx, x, y, p, inverted, surge) {
  const cMain = inverted ? "#F4F1EC" : "#141729";
  const cInd = inverted ? "#5CE1FF" : "#564EB8";
  const cCyn = inverted ? "#FF6EE6" : "#1FB6F0";
  const cMag = inverted ? "#FFE07D" : "#DE4EC8";

  const h = 114;
  const lw = 11.5;
  const gap = 36;
  const t2pi = p * Math.PI * 2;
  const wave = Math.sin(t2pi);

  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = "butt";
  ctx.lineJoin = "miter";

  let cx = 0;

  // G
  {
    const w = 88, r = 44;
    const gCx = cx + r, gCy = h / 2;
    ctx.strokeStyle = cInd;
    ctx.lineWidth = lw;
    ctx.beginPath(); ctx.arc(gCx, gCy, r, -Math.PI * 0.22, Math.PI * 1.15, true); ctx.stroke();
    ctx.strokeStyle = cMain;
    ctx.beginPath(); ctx.arc(gCx, gCy, r, Math.PI * 0.12, Math.PI * 0.95); ctx.stroke();
    ctx.fillStyle = cCyn;
    const sh = surge * 10;
    ctx.fillRect(gCx - 4 + sh, gCy - 5.5, r + 10 - sh, 11);
    ctx.fillStyle = cMain;
    ctx.fillRect(gCx + r - 5.5, gCy - 5.5, 11, 38);
    cx += w + gap;
  }

  // E
  {
    const w = 68;
    ctx.fillStyle = cMain; ctx.fillRect(cx, 0, lw, h);
    ctx.fillStyle = cInd; ctx.fillRect(cx + lw, 0, w - lw, lw);
    const midOff = Math.sin(t2pi * 2 + 0.6) * 7 + surge * 8;
    ctx.fillStyle = cMag; ctx.fillRect(cx + lw + 6 + midOff, h / 2 - lw / 2, w - lw - 14, lw);
    ctx.fillStyle = cMain; ctx.fillRect(cx + lw, h - lw, w - lw, lw);
    cx += w + gap;
  }

  // M
  {
    const w = 104;
    ctx.fillStyle = cInd; ctx.fillRect(cx, 0, lw, h);
    ctx.fillStyle = cMain; ctx.fillRect(cx + w - lw, 0, lw, h);
    ctx.strokeStyle = cMain; ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(cx + lw * 0.5, 4); ctx.lineTo(cx + w / 2, h * 0.64); ctx.lineTo(cx + w - lw * 0.5, 4);
    ctx.stroke();
    ctx.fillStyle = cCyn;
    const td = surge * 9;
    ctx.beginPath();
    ctx.moveTo(cx + w / 2, h * 0.90 + td);
    ctx.lineTo(cx + w / 2 - 19, h * 0.52 + td);
    ctx.lineTo(cx + w / 2 + 19, h * 0.52 + td);
    ctx.closePath(); ctx.fill();
    cx += w + gap;
  }

  // I
  {
    const w = 18;
    const splitY = h * (0.48 + wave * 0.16);
    ctx.fillStyle = cInd; ctx.fillRect(cx + 3, 0, lw, splitY - 6);
    ctx.fillStyle = cCyn; ctx.fillRect(cx + 3, splitY + 6, lw, h - splitY - 6);
    cx += w + gap;
  }

  // N
  {
    const w = 84;
    ctx.fillStyle = cMain; ctx.fillRect(cx, 0, lw, h);
    ctx.fillStyle = cInd; ctx.fillRect(cx + w - lw, 0, lw, h);
    ctx.strokeStyle = cMain; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(cx + lw * 0.45, 3); ctx.lineTo(cx + w - lw * 0.45, h - 3); ctx.stroke();
    ctx.strokeStyle = cMag; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(cx + lw + 8, 8); ctx.lineTo(cx + w - lw - 8, h - 22); ctx.stroke();
    cx += w + gap;
  }

  // I + split corner badge
  {
    const w = 18;
    ctx.fillStyle = cMain; ctx.fillRect(cx + 3, 0, lw, h);
    const bx = cx + 26, by = -28, bs = 34;
    ctx.save();
    ctx.translate(bx + bs / 2, by + bs / 2);
    ctx.rotate(t2pi + surge * Math.PI * 0.5);
    ctx.fillStyle = cMain;
    ctx.beginPath(); ctx.moveTo(-bs / 2, -bs / 2); ctx.lineTo(bs / 2, -bs / 2); ctx.lineTo(-bs / 2, bs / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = cCyn;
    ctx.beginPath(); ctx.moveTo(bs / 2, -bs / 2); ctx.lineTo(bs / 2, bs / 2); ctx.lineTo(-bs / 2, bs / 2); ctx.closePath(); ctx.fill();
    ctx.restore();
    cx += w;
  }

  ctx.restore();
}

function drawSwissConstructivistHUD(ctx, p, opts = {}) {
  const { inverted = false, surge = 0, slashActive = false, calm = false } = opts;
  const t2pi = p * Math.PI * 2;
  const ink = inverted ? "#F4F1EC" : "#141729";
  const ind = inverted ? "#8E7EF0" : "#564EB8";
  const cyn = inverted ? "#5CE1FF" : "#1FB6F0";
  const mag = inverted ? "#FF6EE6" : "#DE4EC8";

  ctx.save();
  if (opts.hudBarcode !== false) {
  // Top-left crosshair + 4-color swatch + live phase telemetry + crisp barcode
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(58, 46); ctx.lineTo(58, 60);
  ctx.moveTo(51, 53); ctx.lineTo(65, 53);
  ctx.moveTo(58, 70); ctx.lineTo(58, 128);
  ctx.stroke();

  const swatches = [ind, ink, cyn, mag];
  swatches.forEach((c, idx) => {
    const py = Math.sin(t2pi * 2 - idx * 0.7) * 3.5;
    ctx.fillStyle = c;
    ctx.fillRect(86 + idx * 24, 110 + py, 16, 16);
  });

  // Mini barcode & telemetry readout top-left
  const bars = [3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2];
  let bx = 86;
  ctx.fillStyle = ink;
  for (let i = 0; i < bars.length; i++) {
    if (i % 2 === 0) ctx.fillRect(bx, 74, bars[i] * 2, 22);
    bx += bars[i] * 2 + 2;
  }
  const deg = String(Math.floor(p * 360)).padStart(3, "0");
  ctx.font = `700 13px "Consolas", monospace`;
  ctx.fillStyle = ind;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(calm ? `${argonName(opts) || "ARGON"} // SEAMLESS LOOP` : `PHASE ${p.toFixed(2)} // ${deg}° // 60FPS`, 192, 85, 360);

  }
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  // Eyebrow tracked label
  ctx.fillStyle = ink;
  ctx.font = `700 26px "Segoe UI", "Arial", sans-serif`;
  const _eyN = argonName(opts);
  ctx.fillText(_eyN ? `P  R  O  J  E  C  T     ${argonSp(_eyN, "  ")}` : "P  R  O  J  E  C  T", 66, 260, 560);

  // Monumental Constructivist Title (with snappy micro-glitch split on surge!)
  if (surge > 0.25 && !inverted) {
    ctx.save();
    ctx.globalAlpha = surge * 0.45;
    drawConstructivistGeminiTitle(ctx, 68 - surge * 10, 305 - 3, p, true, surge);
    ctx.restore();
  }
  drawConstructivistGeminiTitle(ctx, 68, 305, p, inverted, surge);

  // Sleek English Constructivist Edition Subhead (zero Japanese, pure architectural English!)
  ctx.fillStyle = ind;
  ctx.font = `800 32px "Segoe UI", "Arial", sans-serif`;
  const _sbN = argonName(opts), _sbNo = argonNum(opts), _sbT = _sbN ? (_sbNo ? `${argonSp(_sbN)}   //   M O D E L   ${argonSp(_sbNo)}` : `${argonSp(_sbN)}   //   M O D E L`) : (_sbNo ? `M O D E L   ${argonSp(_sbNo)}` : "");
  if (_sbT) ctx.fillText(_sbT, 68, 474, 540);

  // Dual-layer kinetic divider bar with fast-running signal pulse
  ctx.fillStyle = cyn;
  ctx.fillRect(68, 514, 514, 4.5);
  const sigX = 68 + (calm ? (0.5 - 0.5 * Math.cos(t2pi * 4)) : ((p * 4) % 1)) * 430;
  ctx.fillStyle = mag;
  ctx.fillRect(sigX, 512.5, 84, 7.5);
  ctx.fillStyle = ink;
  ctx.fillRect(68, 523, 190, 2);

  // Tracked subtitle
  ctx.fillStyle = cyn;
  ctx.font = `700 19px "Segoe UI", "Arial", sans-serif`;
  ctx.fillText("A R C   P L A S M A   ·   1 2 . 0 6   E D I T I O N", 68, 558);

  // LOWER-LEFT HIGH-DENSITY CONSTRUCTIVIST TELEMETRY CLUSTER
  // 1) Rotating 4-star geometric seal
  const sealX = 92, sealY = 656;
  ctx.strokeStyle = ind;
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(sealX, sealY, 24, 0, Math.PI * 2); ctx.stroke();
  drawFourStar(ctx, sealX, sealY, 16, 4.5, t2pi, ink);
  drawFourStar(ctx, sealX, sealY, 7, 2.2, -t2pi * 2, cyn);

  // 2) Live-harmonic 14-bar Constructivist energy spectrum visualizer!
  const specX = 142, specY = 678;
  for (let i = 0; i < 14; i++) {
    const hVal = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * (2 + (i % 3)) + i * 0.7), 1.6) + surge * 0.35;
    const bh = clamp(hVal, 0.15, 1.15) * 42;
    ctx.fillStyle = i % 4 === 0 ? mag : i % 2 === 0 ? cyn : ind;
    ctx.fillRect(specX + i * 14, specY - bh, 9, bh);
    // Tiny floating peak cap
    ctx.fillStyle = ink;
    ctx.fillRect(specX + i * 14, specY - bh - 5, 9, 2.5);
  }
  ctx.fillStyle = ink;
  ctx.fillRect(specX, specY + 3, 192, 1.5);

  // 3) Technical spec copy with dynamic arc voltage
  const kv = (9.42 + Math.sin(t2pi * 4) * 0.38 + surge * 2.15).toFixed(2);
  ctx.font = `700 13px "Consolas", monospace`;
  ctx.fillStyle = ink;
  const _arN = argonName(opts), _arNo = argonNum(opts);
  ctx.fillText(`PROJECT ${_arN || "GEMINI"} ARCHIVE // GEMINI${_arNo ? " UNIT " + _arNo : ""}`, 68, 722, 540);
  ctx.fillText(`ARC OUTPUT: ${kv} kV   //   STATE: ${slashActive ? "OVERDRIVE" : "ACTIVE"}`, 68, 742);
  ctx.fillStyle = ind;
  ctx.fillText("PRECISION · SPARK · GRAPHIC TENSION", 68, 762);

  // 4) 5 slanted kinetic parallelogram stripes
  const stripes = [ind, ink, cyn, mag, ind];
  stripes.forEach((col, i) => {
    const sx = 68 + i * 24 + Math.sin(t2pi * 2 + i * 0.5) * 5;
    const sy = 796;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(sx + 10, sy); ctx.lineTo(sx + 24, sy);
    ctx.lineTo(sx + 14, sy + 18); ctx.lineTo(sx, sy + 18);
    ctx.closePath(); ctx.fill();
  });

  // 5) Breathing Swiss coordinate dot matrices (bottom-left + mid-right margin)
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 6; c++) {
      const a = 0.22 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * 2 - (r + c) * 0.5), 2);
      ctx.globalAlpha = a;
      ctx.fillStyle = (r + c) % 3 === 0 ? cyn : ind;
      ctx.beginPath(); ctx.arc(68 + c * 22, 872 + r * 22, 2.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 2; c++) {
      const a = 0.25 + 0.70 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * 2 + r * 0.55), 2);
      ctx.globalAlpha = a;
      ctx.fillStyle = r % 2 === 0 ? mag : ind;
      ctx.beginPath(); ctx.arc(1642 + c * 22, 232 + r * 22, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function drawTopRightHUD(ctx, p, opts = {}) {
  const { inverted = false, surge = 0, slashActive = false, calm = false } = opts;
  const f = opts.frame || { tx: 0, ty: 0, scale: 1 };
  const t2pi = p * Math.PI * 2;
  const ink = inverted ? "#F4F1EC" : "#141729";
  const paper = inverted ? "#0F1224" : "#F4F1EC";
  const ind = inverted ? "#8E7EF0" : "#564EB8";
  const cyn = inverted ? "#5CE1FF" : "#1FB6F0";
  const mag = inverted ? "#FF6EE6" : "#DE4EC8";
  const hairline = inverted ? "rgba(244,241,236,0.24)" : "rgba(20,23,41,0.18)";
  const mutedInk = inverted ? "rgba(244,241,236,0.62)" : "rgba(20,23,41,0.56)";

  const hudW = 392, hudH = 342;
  const halo = opts.halo || { cx: 1200, cy: 72, ry: 32 };
  const haloScreenX = f.tx + halo.cx * f.scale;
  const haloScreenTop = f.ty + (halo.cy - halo.ry - 20) * f.scale;
  const anchorBottom = clamp(haloScreenTop - 72, 366, 584);
  const leftX = 1492;
  const topY = anchorBottom - hudH;

  ctx.save();
  ctx.translate(leftX, topY);

  const deg = String(Math.floor(p * 360)).padStart(3, "0");
  const _nm = argonName(opts), _no = argonNum(opts);

  if (opts.hudBarcode !== false) {
    const bars = [2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 3, 2, 1, 2];
    let bx = 0;
    ctx.fillStyle = ink;
    for (let i = 0; i < bars.length; i++) {
      if (i % 2 === 0) ctx.fillRect(bx, -22, bars[i] * 1.6, 12);
      bx += bars[i] * 1.6 + 1.8;
    }
    ctx.font = '700 10.5px "Consolas", monospace';
    ctx.fillStyle = ind;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(calm ? `${_nm || "ARGON"} // SEAMLESS LOOP` : `PHASE ${p.toFixed(2)} // ${deg}° // 60FPS`, hudW, -16, 260);
  }

  // 1. Top Archival Header Strip
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(6, 7); ctx.lineTo(6, 19);
  ctx.moveTo(0, 13); ctx.lineTo(12, 13);
  ctx.stroke();

  const swatches = [ind, ink, cyn, mag];
  swatches.forEach((c, idx) => {
    const py = Math.sin(t2pi * 2 - idx * 0.7) * 2.2;
    ctx.fillStyle = c;
    ctx.fillRect(20 + idx * 12, 9 + py, 7.5, 7.5);
  });

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = ink;
  ctx.font = '700 12.5px "Segoe UI", "Arial", sans-serif';
  ctx.fillText(_nm ? `P R O J E C T   ${argonSp(_nm)}` : "P R O J E C T", 76, 13.5, 224);

  // High-contrast chamfered unit badge (right-anchored)
  const badgeText = _no ? `NO. ${_no}` : "UNIT";
  ctx.font = '700 11.5px "Consolas", monospace';
  const badgeW = Math.max(64, Math.ceil(ctx.measureText(badgeText).width) + 20);
  const badgeX = hudW - badgeW;
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(badgeX + 6, 2);
  ctx.lineTo(hudW - 3, 2);
  ctx.lineTo(hudW - 3, 24);
  ctx.lineTo(badgeX, 24);
  ctx.lineTo(badgeX, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = cyn;
  ctx.fillRect(hudW - 3, 2, 3, 22);
  ctx.fillStyle = paper;
  ctx.textAlign = "center";
  ctx.fillText(badgeText, badgeX + (badgeW - 3) / 2, 13.5);

  // Precision architectural header rule
  ctx.fillStyle = hairline;
  ctx.fillRect(0, 32, hudW, 1);
  ctx.fillStyle = ind;
  ctx.fillRect(0, 31, 38, 2.5);
  ctx.fillStyle = cyn;
  ctx.fillRect(hudW - 20, 31, 20, 2.5);
  ctx.fillStyle = ink;
  ctx.fillRect(hudW - 1, 28, 1, 8);

  // 2. Monumental Constructivist GEMINI Title (scaled cleanly at 1:1 screen resolution)
  const ts = 0.62;
  const titleX = 12, titleY = 54;
  if (surge > 0.25 && !inverted) {
    ctx.save();
    ctx.globalAlpha = surge * 0.42;
    ctx.translate(titleX - surge * 6, titleY - 2);
    ctx.scale(ts, ts);
    drawConstructivistGeminiTitle(ctx, 0, 0, p, true, surge);
    ctx.restore();
  }
  ctx.save();
  ctx.translate(titleX, titleY);
  ctx.scale(ts, ts);
  drawConstructivistGeminiTitle(ctx, 0, 0, p, inverted, surge);
  ctx.restore();

  // Right-aligned architectural subhead & edition tag
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillStyle = ind;
  ctx.font = '800 16px "Segoe UI", "Arial", sans-serif';
  const _sbT = _nm ? (_no ? `${argonSp(_nm)}   //   M O D E L   ${argonSp(_no)}` : `${argonSp(_nm)}   //   M O D E L`) : (_no ? `M O D E L   ${argonSp(_no)}` : "");
  if (_sbT) ctx.fillText(_sbT, hudW, 148, 386);
  ctx.fillStyle = cyn;
  ctx.font = '700 10.5px "Segoe UI", "Arial", sans-serif';
  ctx.fillText("A R C   P L A S M A   ·   1 2 . 0 6   E D I T I O N", hudW, 169, 386);

  // 3. Kinetic Signal Divider Rail
  ctx.fillStyle = cyn;
  ctx.fillRect(0, 189, hudW, 2.5);
  const sigX = (calm ? (0.5 - 0.5 * Math.cos(t2pi * 4)) : ((p * 4) % 1)) * (hudW - 66);
  ctx.fillStyle = mag;
  ctx.fillRect(sigX, 187.5, 66, 5.5);
  ctx.fillStyle = ink;
  ctx.fillRect(hudW - 148, 196.5, 148, 1.5);
  ctx.fillStyle = hairline;
  for (let i = 0; i < 6; i++) ctx.fillRect(i * 10, 195, 1.2, i % 5 === 0 ? 6 : 3.5);

  // 4. Asymmetric Two-Column Telemetry Deck
  // 4a. Left column: dual-ring star seal + breathing dot matrix + 5 kinetic parallelograms
  const sealX = 22, sealY = 236;
  ctx.save();
  ctx.translate(sealX, sealY);
  ctx.rotate(t2pi * 0.5);
  ctx.strokeStyle = ind;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([7, 4]);
  ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(sealX, sealY, 14.5, 0, Math.PI * 2); ctx.stroke();
  drawFourStar(ctx, sealX, sealY, 12, 3.3, t2pi, ink);
  drawFourStar(ctx, sealX, sealY, 5.4, 1.6, -t2pi * 2, cyn);

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      const a = 0.22 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * 2 - (r + c) * 0.5), 2);
      ctx.globalAlpha = a;
      ctx.fillStyle = (r + c) % 3 === 0 ? cyn : ind;
      ctx.beginPath(); ctx.arc(56 + c * 14, 219 + r * 11, 1.7, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  const stripes = [ind, ink, cyn, mag, ind];
  stripes.forEach((col, i) => {
    const sx = i * 18 + Math.sin(t2pi * 2 + i * 0.5) * 3.5;
    const sy = 278;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(sx + 7, sy); ctx.lineTo(sx + 17, sy);
    ctx.lineTo(sx + 10, sy + 14); ctx.lineTo(sx, sy + 14);
    ctx.closePath(); ctx.fill();
  });
  ctx.fillStyle = hairline;
  ctx.fillRect(104, 285, 40, 1);
  ctx.fillStyle = cyn;
  ctx.fillRect(142, 283.5, 3.5, 3.5);

  // 4b. Right column: 14-bar harmonic energy spectrum + crisp monospace specs
  const specX = 176, specY = 252;
  for (let i = 0; i < 14; i++) {
    const hVal = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(t2pi * (2 + (i % 3)) + i * 0.7), 1.6) + surge * 0.35;
    const bh = clamp(hVal, 0.16, 1.15) * 32;
    ctx.fillStyle = i % 4 === 0 ? mag : i % 2 === 0 ? cyn : ind;
    ctx.fillRect(specX + i * 16, specY - bh, 7.5, bh);
    ctx.fillStyle = ink;
    ctx.fillRect(specX + i * 16, specY - bh - 4, 7.5, 2);
  }
  ctx.fillStyle = ink;
  ctx.fillRect(specX, specY + 2.5, 216, 1.5);

  const kv = (9.42 + Math.sin(t2pi * 4) * 0.38 + surge * 2.15).toFixed(2);
  ctx.font = '700 11px "Consolas", monospace';
  ctx.textAlign = "right";
  ctx.fillStyle = ink;
  ctx.fillText(`PROJECT ${_nm || "GEMINI"} ARCHIVE // GEMINI${_no ? " UNIT " + _no : ""}`, hudW, 267, 238);
  ctx.fillText(`ARC OUTPUT: ${kv} kV  //  ${slashActive ? "OVERDRIVE" : "ACTIVE"}`, hudW, 282, 238);
  ctx.fillStyle = ind;
  ctx.fillText("PRECISION · SPARK · GRAPHIC TENSION", hudW, 297, 238);

  // 5. Optical Lock Anchor Pointer (bridges HUD gently down toward the halo, clear of 45° beams)
  const targetX = clamp(haloScreenX - leftX, 110, 248);
  ctx.fillStyle = ind;
  ctx.fillRect(targetX - 10, 310, 20, 1.5);
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(targetX, 311.5);
  ctx.lineTo(targetX, 333);
  ctx.stroke();

  ctx.save();
  ctx.translate(targetX, 339);
  ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = cyn;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-3.6, -3.6, 7.2, 7.2);
  ctx.restore();
  ctx.fillStyle = mag;
  ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t2pi * 4);
  ctx.beginPath(); ctx.arc(targetX, 339, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;

  ctx.font = '700 9.5px "Consolas", monospace';
  ctx.textAlign = "right";
  ctx.fillStyle = mutedInk;
  ctx.fillText(`OPTICAL LOCK // ${calm ? "SYNC" : deg + "°"}`, targetX - 11, 336, 155);

  ctx.restore();
}

return { drawWeldingArcFX, drawForegroundBlades, drawSwissConstructivistHUD, drawTopRightHUD };
})();
  const { computeKineticState, buildCharacterFXBuffers, drawCharacterWithKineticFX, drawChoreographedOverlays } = (() => {
// High-Tension Constructivist Transitions & Kinetic FX Module — NEON GEMINI
// 1920x1080 | 16.0s exact mathematical seamless loop (p in [0, 1))
// Zero external dependencies; pure Canvas 2D deterministic kinetic choreography.

const W = 1920;
const H = 1080;

const COL = {
  paper: "#F4F1EC",
  paperWhite: "#F2EFF6",
  ink: "#141729",
  midnight: "#151930",
  indigo: "#564EB8",
  indigoDeep: "#383284",
  cyan: "#1FB6F0",
  cyanBright: "#5CE1FF",
  cyanContour: "#A8F4FF",
  cyanMid: "#2CC2F8",
  magenta: "#DE4EC8",
  magentaBright: "#E552D0",
};

function wrapPhase(p) {
  return ((p % 1) + 1) % 1;
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutExpo(t) {
  t = clamp(t, 0, 1);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutExpo(t) {
  t = clamp(t, 0, 1);
  if (t === 0 || t === 1) return t;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

function easeInOutQuint(t) {
  t = clamp(t, 0, 1);
  return t < 0.5
    ? 16 * t * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function easeOutQuart(t) {
  t = clamp(t, 0, 1);
  return 1 - Math.pow(1 - t, 4);
}

// Smooth C1-ish bell envelope that is strictly 0 at t0 and t1, peaking cleanly at 1 at peak
function beatPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return Math.sin(easeOutQuart(u) * (Math.PI * 0.5));
  }
  const u = (p - peak) / (t1 - peak);
  return 1 - easeInOutQuint(u);
}

// Sharp attack / crisp decay envelope (strictly 0 outside (t0, t1))
function sharpPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return easeOutExpo(u) * Math.sin(u * Math.PI * 0.5);
  }
  const u = (p - peak) / (t1 - peak);
  return (1 - easeInOutQuint(u)) * Math.cos(u * Math.PI * 0.5);
}

/**
 * Computes deterministic kinetic state across the 4 choreographed beats in [0, 1).
 * Strictly zeroed at p = 0 and p = 1 (and cleanly settled by p = 0.96).
 *
 * Beat 1 (0.13 - 0.26): Welding Ignition Surge
 * Beat 2 (0.35 - 0.55): Triple-Blade 45° X-Ray Slash
 * Beat 3 (0.62 - 0.73): Chromatic Split-Slice Flash
 * Beat 4 (0.80 - 0.93): High-Velocity Counter-Slash
 */
function computeKineticState(pRaw) {
  const p = wrapPhase(pRaw);

  // Beat envelopes (strictly 0 outside their intervals, so 0 at p=0, >=0.96, and p=1)
  const surge = sharpPulse(p, 0.13, 0.172, 0.26);
  const slashIntensity = beatPulse(p, 0.35, 0.445, 0.55);
  const splitIntensity = sharpPulse(p, 0.62, 0.658, 0.73);
  const counterIntensity = beatPulse(p, 0.80, 0.855, 0.93);

  // Deterministic high-frequency crisp camera micro-kicks weighted strictly by beat envelopes
  let shakeX = 0;
  let shakeY = 0;
  let zoomKick = 0;

  if (surge > 0) {
    const u = (p - 0.13) / (0.26 - 0.13);
    const osc = Math.sin(u * Math.PI * 6);
    const osc2 = Math.cos(u * Math.PI * 9);
    shakeX += surge * (5.5 * osc + 2.5 * osc2);
    shakeY += surge * (-4.0 * osc2 + 2.0 * Math.sin(u * Math.PI * 11));
    zoomKick += surge * 0.016;
  }

  if (slashIntensity > 0) {
    const u = (p - 0.35) / (0.55 - 0.35);
    // Directional 45° whip kick along slash vector (top-left -> bottom-right)
    const whip = Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 8);
    shakeX += slashIntensity * (9.5 * whip + 3.2 * crisp);
    shakeY += slashIntensity * (7.0 * whip - 2.6 * Math.cos(u * Math.PI * 7));
    zoomKick += slashIntensity * 0.028;
  }

  if (splitIntensity > 0) {
    const u = (p - 0.62) / (0.73 - 0.62);
    // Razor horizontal Constructivist shutter snap
    const snap = Math.sin(u * Math.PI * 5);
    shakeX += splitIntensity * (8.5 * snap);
    shakeY += splitIntensity * (-2.2 * Math.sin(u * Math.PI * 8));
    zoomKick += splitIntensity * 0.014;
  }

  if (counterIntensity > 0) {
    const u = (p - 0.80) / (0.93 - 0.80);
    // Reverse 45° whip kick (bottom-right -> top-left)
    const whip = -Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 7);
    shakeX += counterIntensity * (7.5 * whip + 2.4 * crisp);
    shakeY += counterIntensity * (5.8 * whip + 2.0 * Math.cos(u * Math.PI * 6));
    zoomKick += counterIntensity * 0.020;
  }

  return {
    surge,
    slashIntensity,
    splitIntensity,
    counterIntensity,
    shakeX,
    shakeY,
    zoomKick,
  };
}

function createOffscreenCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Pre-bakes 3 crisp offscreen FX buffers from loaded RGBA charImg:
 * - invertCanvas: high-contrast Cyber-Blueprint X-Ray Negative with Sobel edge contours
 * - cyanGhost:    crisp pure electric-cyan (#1FB6F0) silhouette
 * - magentaGhost: crisp pure neon-magenta (#DE4EC8) silhouette
 */
function buildCharacterFXBuffers(charImg) {
  const iw = charImg.naturalWidth || charImg.width;
  const ih = charImg.naturalHeight || charImg.height;

  // 1. Cyber-Blueprint X-Ray Negative
  const invertCanvas = createOffscreenCanvas(iw, ih);
  const ictx = invertCanvas.getContext("2d");
  ictx.drawImage(charImg, 0, 0, iw, ih);

  const imgData = ictx.getImageData(0, 0, iw, ih);
  const dst = imgData.data;
  const src = new Uint8ClampedArray(dst);

  // Precompute normalized luminance map for fast 3x3 Sobel gradient
  const totalPx = iw * ih;
  const lumMap = new Float32Array(totalPx);
  const alphaMap = new Uint8Array(totalPx);
  for (let i = 0, p4 = 0; i < totalPx; i++, p4 += 4) {
    alphaMap[i] = src[p4 + 3];
    lumMap[i] = (0.299 * src[p4] + 0.587 * src[p4 + 1] + 0.114 * src[p4 + 2]) / 255;
  }

  for (let y = 0; y < ih; y++) {
    const ym1 = y > 0 ? y - 1 : 0;
    const yp1 = y < ih - 1 ? y + 1 : ih - 1;
    const row = y * iw;
    const rowUp = ym1 * iw;
    const rowDn = yp1 * iw;

    for (let x = 0; x < iw; x++) {
      const i = row + x;
      const a = alphaMap[i];
      const p4 = i * 4;
      if (a < 10) {
        dst[p4 + 3] = 0;
        continue;
      }

      const xm1 = x > 0 ? x - 1 : 0;
      const xp1 = x < iw - 1 ? x + 1 : iw - 1;

      // 3x3 Sobel luminance gradient + alpha boundary detection for razor-sharp contour wireframe
      const tl = lumMap[rowUp + xm1];
      const tc = lumMap[rowUp + x];
      const tr = lumMap[rowUp + xp1];
      const ml = lumMap[row + xm1];
      const mr = lumMap[row + xp1];
      const bl = lumMap[rowDn + xm1];
      const bc = lumMap[rowDn + x];
      const br = lumMap[rowDn + xp1];

      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      const lumEdge = Math.hypot(gx, gy);

      // Silhouette rim crispness check
      const aMin = Math.min(
        alphaMap[rowUp + x],
        alphaMap[rowDn + x],
        alphaMap[row + xm1],
        alphaMap[row + xp1]
      );
      const rimEdge = (a - aMin) / 255;

      const lum = lumMap[i];

      if (lumEdge > 0.42 || rimEdge > 0.35) {
        // Glowing cyan-white #A8F4FF contour wireframe
        dst[p4] = 168;
        dst[p4 + 1] = 244;
        dst[p4 + 2] = 255;
        dst[p4 + 3] = a;
      } else if (lum > 0.72) {
        // Bright skin / highlights -> dark midnight #151930
        dst[p4] = 21;
        dst[p4 + 1] = 25;
        dst[p4 + 2] = 48;
        dst[p4 + 3] = a;
      } else if (lum > 0.44) {
        // Midtone hair / lavender -> vivid cyan #2CC2F8
        dst[p4] = 44;
        dst[p4 + 1] = 194;
        dst[p4 + 2] = 248;
        dst[p4 + 3] = a;
      } else if (lum > 0.19) {
        // Dark shadows -> neon magenta #E552D0
        dst[p4] = 229;
        dst[p4 + 1] = 82;
        dst[p4 + 2] = 208;
        dst[p4 + 3] = a;
      } else {
        // Black jacket / deepest ink -> stark paper-white #F2EFF6
        dst[p4] = 242;
        dst[p4 + 1] = 239;
        dst[p4 + 2] = 246;
        dst[p4 + 3] = a;
      }
    }
  }
  ictx.putImageData(imgData, 0, 0);

  // 2. Electric Cyan Ghost Silhouette (#1FB6F0)
  const cyanGhost = createOffscreenCanvas(iw, ih);
  const cctx = cyanGhost.getContext("2d");
  cctx.drawImage(charImg, 0, 0, iw, ih);
  cctx.globalCompositeOperation = "source-in";
  cctx.fillStyle = COL.cyan;
  cctx.fillRect(0, 0, iw, ih);
  cctx.globalCompositeOperation = "source-over";

  // 3. Neon Magenta Ghost Silhouette (#DE4EC8)
  const magentaGhost = createOffscreenCanvas(iw, ih);
  const mctx = magentaGhost.getContext("2d");
  mctx.drawImage(charImg, 0, 0, iw, ih);
  mctx.globalCompositeOperation = "source-in";
  mctx.fillStyle = COL.magenta;
  mctx.fillRect(0, 0, iw, ih);
  mctx.globalCompositeOperation = "source-over";

  return { invertCanvas, cyanGhost, magentaGhost };
}

// Deterministic Constructivist horizontal slice specs (normalized vertical position & height)
const SLICE_BANDS = [
  { yFrac: 0.11, hFrac: 0.055, dir: 1, weight: 1.0, phaseMul: 1.0 },
  { yFrac: 0.27, hFrac: 0.042, dir: -1, weight: 0.85, phaseMul: 1.3 },
  { yFrac: 0.44, hFrac: 0.068, dir: 1, weight: 1.12, phaseMul: 0.9 },
  { yFrac: 0.63, hFrac: 0.048, dir: -1, weight: 0.95, phaseMul: 1.45 },
  { yFrac: 0.79, hFrac: 0.052, dir: 1, weight: 0.78, phaseMul: 1.15 },
];

/**
 * Draws the character at charRect = { x, y, w, h } with chromatic echoes & geometric slice shifts
 * during Beat 1 (surge) and Beat 3 (splitIntensity) when not inverted.
 */
function drawCharacterWithKineticFX(
  ctx,
  charImg,
  fxBuffers,
  charRect,
  pRaw,
  kineticState,
  inverted = false
) {
  if (!charImg || !charRect) return;
  const p = wrapPhase(pRaw);
  const { x, y, w, h } = charRect;
  const surge = kineticState ? kineticState.surge : 0;
  const splitIntensity = kineticState ? kineticState.splitIntensity : 0;
  const fxPower = Math.max(surge, splitIntensity);
  const mainSource = inverted && fxBuffers && fxBuffers.invertCanvas
    ? fxBuffers.invertCanvas
    : charImg;

  // 1. Chromatic Constructivist offset echoes behind main character (non-inverted peak impact)
  if (!inverted && fxPower > 0.05 && fxBuffers) {
    const active = clamp((fxPower - 0.05) / 0.95, 0, 1);
    // Offset scales smoothly between 8px and 22px across the impact burst
    const shiftMag = lerp(8, 22, easeOutQuart(active));
    const microShift = Math.sin(p * Math.PI * 24) * 2.5 * active;
    const dx = shiftMag + microShift;
    const dy = shiftMag * 0.42;

    ctx.save();
    // Electric cyan echo shifted left-up
    ctx.globalAlpha = 0.56 * active;
    ctx.drawImage(fxBuffers.cyanGhost, x - dx, y - dy, w, h);

    // Neon magenta echo shifted right-down
    ctx.globalAlpha = 0.52 * active;
    ctx.drawImage(fxBuffers.magentaGhost, x + dx, y + dy * 0.85, w, h);
    ctx.restore();
  }

  // 2. Main crisp character — either solid or with 3-5 razor horizontal geometric slice shifts on peak frames
  const sliceActive = !inverted && fxPower > 0.12;
  if (!sliceActive) {
    ctx.drawImage(mainSource, x, y, w, h);
    return;
  }

  const sliceStrength = clamp((fxPower - 0.12) / 0.88, 0, 1);
  // Pick 3 slices at moderate intensity, 5 slices at peak impact
  const bandCount = sliceStrength > 0.48 ? 5 : 3;
  const activeBands = SLICE_BANDS.slice(0, bandCount)
    .map((b, idx) => {
      const sy = Math.round(y + b.yFrac * h);
      const sh = Math.max(10, Math.round(b.hFrac * h));
      // Shift amplitude 14..32px scaled crisply by sliceStrength and rhythmic snap
      const pulseSign = Math.sin(p * Math.PI * 18 * b.phaseMul + idx * 1.7) >= -0.25 ? 1 : -1;
      const basePx = lerp(14, 32, sliceStrength) * b.weight;
      const shiftX = Math.round(b.dir * pulseSign * basePx * (0.45 + 0.55 * sliceStrength));
      return { sy, sh, shiftX, idx };
    })
    .sort((a, b) => a.sy - b.sy);

  // Draw unshifted horizontal segments cleanly (avoids double-drawing underneath shifted strips)
  ctx.save();
  ctx.beginPath();
  let curY = y - 2;
  for (let i = 0; i < activeBands.length; i++) {
    const b = activeBands[i];
    if (b.sy > curY) {
      ctx.rect(x - 4, curY, w + 8, b.sy - curY);
    }
    curY = b.sy + b.sh;
  }
  if (curY < y + h + 2) {
    ctx.rect(x - 4, curY, w + 8, y + h + 2 - curY);
  }
  ctx.clip();
  ctx.drawImage(mainSource, x, y, w, h);
  ctx.restore();

  // Draw each razor-sharp shifted horizontal strip with thin cyan/magenta edge accents
  for (let i = 0; i < activeBands.length; i++) {
    const b = activeBands[i];
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 48, b.sy, w + 96, b.sh);
    ctx.clip();

    // Subtle chromatic ghost fringe inside the displaced slice
    if (fxBuffers) {
      const ghost = i % 2 === 0 ? fxBuffers.cyanGhost : fxBuffers.magentaGhost;
      ctx.globalAlpha = 0.5 * sliceStrength;
      ctx.drawImage(ghost, x + b.shiftX * 1.38, y, w, h);
      ctx.globalAlpha = 1;
    }

    // Crisp displaced character strip
    ctx.drawImage(mainSource, x + b.shiftX, y, w, h);

    // Hairline Constructivist cut rule along top edge of slice
    ctx.fillStyle = i % 2 === 0 ? COL.cyanBright : COL.magentaBright;
    ctx.globalAlpha = 0.78 * sliceStrength;
    ctx.fillRect(x + b.shiftX + w * 0.12, b.sy, w * 0.76, 2);
    ctx.restore();
  }
}

// Helper: define a 45° diagonal corridor path (top-left -> bottom-right slope: x shifts by -H from y=0 to y=H)
function traceDiagonalStrip(ctx, topX, width) {
  ctx.beginPath();
  ctx.moveTo(topX, 0);
  ctx.lineTo(topX + width, 0);
  ctx.lineTo(topX + width - H, H);
  ctx.lineTo(topX - H, H);
  ctx.closePath();
}

function drawDiagonalBlade(ctx, topX, width, color, alpha = 1) {
  if (width <= 0.5 || alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  traceDiagonalStrip(ctx, topX, width);
  ctx.fill();
  ctx.restore();
}

// Helper: angled diamond shockwave centered at (cx, cy)
function drawDiamondShockwave(ctx, cx, cy, rx, ry, rot, lineWidth, color, alpha) {
  if (alpha <= 0.005 || rx <= 1) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "miter";
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.lineTo(rx, 0);
  ctx.lineTo(0, ry);
  ctx.lineTo(-rx, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders the 4 choreographed screen-wide Constructivist impact overlays on top of the normal world.
 * All beats strictly terminate cleanly inside [0, 1) with zero residual pixels at p=0 or p=1.
 */
function drawChoreographedOverlays(
  ctx,
  pRaw,
  kineticState,
  drawInvertedWorldFn,
  torchPos
) {
  const p = wrapPhase(pRaw);
  const tx = torchPos && typeof torchPos.x === "number" ? torchPos.x : 1120;
  const ty = torchPos && typeof torchPos.y === "number" ? torchPos.y : 420;

  // =========================================================================
  // BEAT 1 (0.13 - 0.26): Welding Ignition Surge
  // Radial Constructivist speed-lines, 2 expanding angled geometric diamond
  // shockwaves from torchPos, and crisp margin cyan/magenta flash bars.
  // =========================================================================
  if (kineticState.config.beat1Shockwave && p > 0.13 && p < 0.26) {
    const u = (p - 0.13) / (0.26 - 0.13);
    const surge = kineticState ? kineticState.surge : sharpPulse(p, 0.13, 0.172, 0.26);
    const expand = easeOutExpo(u);
    const fadeOut = 1 - easeInOutQuint(clamp((u - 0.35) / 0.65, 0, 1));

    ctx.save();

    // 1a. Radial Constructivist speed-lines radiating from torchPos
    const rayCount = 24;
    for (let i = 0; i < rayCount; i++) {
      const baseAngle = (i / rayCount) * Math.PI * 2 + 0.18;
      // Vary ray lengths & start radii deterministically for graphic rhythm
      const tier = i % 3;
      const rInner = lerp(34, 240 + tier * 55, expand);
      const len = (180 + tier * 170) * (0.35 + 0.85 * surge);
      const rOuter = rInner + len;
      const lw = tier === 0 ? 4.5 : tier === 1 ? 2.4 : 1.5;

      ctx.strokeStyle =
        tier === 0 ? COL.cyanBright : tier === 1 ? COL.magenta : COL.indigo;
      ctx.globalAlpha = (tier === 0 ? 0.92 : 0.72) * fadeOut * clamp(surge * 1.4, 0, 1);
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(tx + Math.cos(baseAngle) * rInner, ty + Math.sin(baseAngle) * rInner);
      ctx.lineTo(tx + Math.cos(baseAngle) * rOuter, ty + Math.sin(baseAngle) * rOuter);
      ctx.stroke();
    }

    // 1b. Two expanding angled geometric diamond shockwaves from torchPos
    const r1 = lerp(24, 620, expand);
    const lw1 = lerp(10, 2, u);
    drawDiamondShockwave(
      ctx,
      tx,
      ty,
      r1 * 1.18,
      r1 * 0.86,
      Math.PI / 9,
      lw1,
      COL.cyan,
      0.92 * fadeOut
    );

    const u2 = clamp((u - 0.12) / 0.88, 0, 1);
    if (u2 > 0) {
      const expand2 = easeOutExpo(u2);
      const r2 = lerp(18, 490, expand2);
      const fade2 = 1 - easeInOutQuint(clamp((u2 - 0.3) / 0.7, 0, 1));
      drawDiamondShockwave(
        ctx,
        tx,
        ty,
        r2 * 0.92,
        r2 * 1.15,
        -Math.PI / 7,
        lerp(7, 1.5, u2),
        COL.magenta,
        0.88 * fade2
      );
    }

    // 1c. Thin electric cyan/magenta horizontal flash bars snapping across left & right margins
    const barReach = easeOutExpo(clamp(u * 2.1, 0, 1)) * (1 - easeInOutQuint(clamp((u - 0.42) / 0.58, 0, 1)));
    const marginBars = [
      { y: 894, h: 5, maxW: 410, side: "left", col: COL.magenta },
      { y: 196, h: 5, maxW: 380, side: "right", col: COL.cyanBright },
      { y: 214, h: 2.5, maxW: 260, side: "right", col: COL.indigo },
      { y: 928, h: 6, maxW: 340, side: "right", col: COL.cyan },
    ];
    for (let i = 0; i < marginBars.length; i++) {
      const b = marginBars[i];
      const bw = b.maxW * barReach;
      if (bw < 1) continue;
      ctx.fillStyle = b.col;
      ctx.globalAlpha = 0.92 * fadeOut;
      const bx = b.side === "left" ? 0 : W - bw;
      ctx.fillRect(bx, b.y, bw, b.h);
    }

    ctx.restore();
  }

  // =========================================================================
  // BEAT 2 (0.35 - 0.55): Triple-Stage 45° Diagonal X-Ray Blade Sweep
  // - Main wide 45° diagonal clip corridor (top-left -> bottom-right)
  // - Second narrower staggered trailing X-Ray slice corridor offset behind it
  // - Flanked by 5 razor-sharp solid 45° blades with strong easeInOutExpo whip
  // =========================================================================
  if (kineticState.config.beat2Slash && p > 0.35 && p < 0.55) {
    const u = (p - 0.35) / (0.55 - 0.35);
    const e = easeInOutExpo(u);
    const env = Math.sin(u * Math.PI);

    // Sweeps fully off-screen left (-920) to fully off-screen right (+3880)
    // Note: at y=H, left edge is topX - H; at topX = 3880, 3880 - 1080 = 2800 > 1920 -> guaranteed clear exit!
    const pos = lerp(-780, W + H + 920, e);
    const mainHalfW = 290 * env + 70 * Math.pow(env, 0.45);

    // 2a. Main wide 45° X-Ray inverted world corridor
    if (drawInvertedWorldFn && mainHalfW > 2) {
      ctx.save();
      traceDiagonalStrip(ctx, pos - mainHalfW, mainHalfW * 2);
      ctx.clip();
      drawInvertedWorldFn(ctx);
      ctx.restore();
    }

    // 2b. Second narrower staggered trailing X-Ray slice corridor behind main ribbon
    const uTrail = clamp((u - 0.055) / 0.945, 0, 1);
    if (drawInvertedWorldFn && uTrail > 0 && uTrail < 1) {
      const eTrail = easeInOutExpo(uTrail);
      const trailPos = lerp(-960, W + H + 760, eTrail);
      const trailW = 116 * Math.sin(uTrail * Math.PI);
      if (trailW > 3) {
        ctx.save();
        traceDiagonalStrip(ctx, trailPos - trailW * 0.5, trailW);
        ctx.clip();
        drawInvertedWorldFn(ctx);
        ctx.restore();

        // Crisp cyan hairline rim on trailing X-Ray slice
        drawDiagonalBlade(ctx, trailPos + trailW * 0.5, 5, COL.cyanBright, 0.9);
      }
    }

    // 2c. 5 razor-sharp solid 45° Constructivist flanking blades
    //     (electric cyan, neon magenta, indigo, deep ink, paper-white hairline)
    const bladeScale = 0.35 + 0.65 * env;
    drawDiagonalBlade(ctx, pos + mainHalfW + 10, 62 * bladeScale, COL.cyan, 0.97);
    drawDiagonalBlade(ctx, pos + mainHalfW + 84, 18 * bladeScale, COL.magenta, 0.96);
    drawDiagonalBlade(ctx, pos + mainHalfW - 4, 4.5, COL.paperWhite, 0.98);
    drawDiagonalBlade(ctx, pos - mainHalfW - 46 * bladeScale - 10, 42 * bladeScale, COL.indigo, 0.94);
    drawDiagonalBlade(ctx, pos - mainHalfW - 96 * bladeScale - 18, 13 * bladeScale, COL.ink, 0.90);
  }

  // =========================================================================
  // BEAT 3 (0.62 - 0.73): Constructivist Split-Window Aperture
  // Two crisp horizontal/diagonal sliding shutter windows (upper-right &
  // lower-left) snap open briefly revealing drawInvertedWorldFn(ctx) with
  // neon cyan/magenta trim bars, then slam shut cleanly.
  // =========================================================================
  if (kineticState.config.beat3Shutter && p > 0.62 && p < 0.73) {
    const u = (p - 0.62) / (0.73 - 0.62);
    // Crisp mechanical shutter open -> hold -> snap shut (strictly 0 at u=0 and u=1)
    let openAmt = 0;
    if (u < 0.28) {
      openAmt = easeOutExpo(u / 0.28);
    } else if (u < 0.68) {
      openAmt = 1;
    } else {
      openAmt = 1 - easeInOutExpo((u - 0.68) / 0.32);
    }

    if (openAmt > 0.005) {
      const skew = 76;

      // Upper-right sliding shutter window
      const urMaxW = 790;
      const urW = urMaxW * openAmt;
      const urX = W - urW;
      const urY = 128;
      const urH = 228;

      if (drawInvertedWorldFn && urW > 4) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(urX + skew, urY);
        ctx.lineTo(W + 4, urY);
        ctx.lineTo(W + 4, urY + urH);
        ctx.lineTo(urX, urY + urH);
        ctx.closePath();
        ctx.clip();
        drawInvertedWorldFn(ctx);
        ctx.restore();
      }

      // Upper-right neon cyan & magenta Constructivist trim bars
      ctx.save();
      ctx.fillStyle = COL.cyan;
      ctx.fillRect(urX + skew - 18, urY - 8, urW - skew + 22, 8);
      ctx.fillStyle = COL.magenta;
      ctx.fillRect(urX - 10, urY + urH, urW + 14, 6);
      // Angled leading shutter blade
      ctx.fillStyle = COL.paperWhite;
      ctx.beginPath();
      ctx.moveTo(urX + skew - 6, urY);
      ctx.lineTo(urX + skew + 4, urY);
      ctx.lineTo(urX + 4, urY + urH);
      ctx.lineTo(urX - 6, urY + urH);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Lower-left sliding shutter window
      const llMaxW = 820;
      const llW = llMaxW * openAmt;
      const llY = 696;
      const llH = 224;

      if (drawInvertedWorldFn && llW > 4) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-4, llY);
        ctx.lineTo(llW, llY);
        ctx.lineTo(llW - skew, llY + llH);
        ctx.lineTo(-4, llY + llH);
        ctx.closePath();
        ctx.clip();
        drawInvertedWorldFn(ctx);
        ctx.restore();
      }

      // Lower-left neon magenta & cyan Constructivist trim bars
      ctx.save();
      ctx.fillStyle = COL.magenta;
      ctx.fillRect(0, llY - 7, llW + 12, 7);
      ctx.fillStyle = COL.cyan;
      ctx.fillRect(0, llY + llH, Math.max(0, llW - skew + 18), 8);
      // Angled leading shutter blade
      ctx.fillStyle = COL.cyanBright;
      ctx.beginPath();
      ctx.moveTo(llW - 4, llY);
      ctx.lineTo(llW + 6, llY);
      ctx.lineTo(llW - skew + 6, llY + llH);
      ctx.lineTo(llW - skew - 4, llY + llH);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // =========================================================================
  // BEAT 4 (0.80 - 0.93): High-Speed Reverse Counter-Slash
  // Fast reverse 45° blade sweep (bottom-right -> top-left) with inverted
  // X-Ray sliver + electric cyan/magenta speed blades, cleanly exiting
  // canvas before p = 0.94.
  // =========================================================================
  if (kineticState.config.beat4CounterSlash && p > 0.80 && p < 0.93) {
    const u = (p - 0.80) / (0.93 - 0.80);
    const e = easeInOutExpo(u);
    const env = Math.sin(u * Math.PI);

    // Sweeps right-to-left: starts past W + H + 320, exits completely past -420 before u=1 (p=0.93 < 0.94)
    const pos = lerp(W + H + 320, -420, e);
    const sliverW = 165 * env;

    if (drawInvertedWorldFn && sliverW > 3) {
      ctx.save();
      traceDiagonalStrip(ctx, pos - sliverW * 0.5, sliverW);
      ctx.clip();
      drawInvertedWorldFn(ctx);
      ctx.restore();
    }

    // Electric cyan/magenta/paper-white high-velocity reverse speed blades
    const s = 0.4 + 0.6 * env;
    drawDiagonalBlade(ctx, pos - sliverW * 0.5 - 30 * s, 26 * s, COL.cyan, 0.96);
    drawDiagonalBlade(ctx, pos - sliverW * 0.5 - 52 * s, 7 * s, COL.cyanBright, 0.92);
    drawDiagonalBlade(ctx, pos + sliverW * 0.5 + 8, 16 * s, COL.magenta, 0.95);
    drawDiagonalBlade(ctx, pos + sliverW * 0.5 + 32, 4, COL.paperWhite, 0.92);
  }
}

return { computeKineticState, buildCharacterFXBuffers, drawCharacterWithKineticFX, drawChoreographedOverlays };
})();

  // V2 High-Tension Constructivist Infinite-Loop Dynamic Wallpaper Orchestrator — NEON GEMINI
// Coordinates: bg_architecture.js + fg_fx_and_hud.js + transitions_fx.js
// 1920x1080 @ 60fps | 16.0s exact mathematical seamless cycle (p in [0, 1))



const W = 1920;
const H = 1080;

class ConstructivistWallpaper {
  constructor(canvas, config = {}, surface = {}) {
    this.config = {...QUIET_PRESET, ...config};
    this.canvas = canvas;
    const outW = Math.round(Number(surface?.width) || W), outH = Math.round(Number(surface?.height) || H);
    this.outW = outW; this.outH = outH; this.dpr = outW / W;
    this.canvas.width = outW;
    this.canvas.height = outH;
    this.ctx = canvas.getContext("2d", { alpha: true });
    this.offscreen = document.createElement('canvas');
    this.offscreen.width = this.outW; this.offscreen.height = this.outH;
    this.sceneCtx = this.offscreen.getContext('2d', {alpha:true});
    this.charImg = null;
    this.fxBuffers = null;
    this.ready = false;
    this.mouseX = 0;
    this.mouseY = 0;

    // Stationary subtle gallery paper texture tile
    this.grain = document.createElement("canvas");
    this.grain.width = 200;
    this.grain.height = 200;
    const gctx = this.grain.getContext("2d");
    const gd = gctx.createImageData(200, 200);
    let seed = 12062026;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < gd.data.length; i += 4) {
      const v = Math.floor(214 + rand() * 42);
      gd.data[i] = v; gd.data[i + 1] = v - 2; gd.data[i + 2] = v - 6; gd.data[i + 3] = 255;
    }
    gctx.putImageData(gd, 0, 0);
  }

  setConfig(config) { Object.assign(this.config, config); }

  async init(imgSrc = "argon-char.png") {
    await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { this.charImg = img; resolve(); };
      img.onerror = reject;
      img.src = imgSrc;
    });

    this.fxBuffers = buildCharacterFXBuffers(this.charImg);
    this.ready = true;
  }

  computeGeometry(p) {
    const t2pi = p * Math.PI * 2;
    const charH = 1020;
    const charW = (this.charImg.naturalWidth / this.charImg.naturalHeight) * charH;
    const floatY = Math.sin(t2pi) * 11 * (this.config.charFloat ? this.config.floatAmp : 0);
    const floatX = Math.cos(t2pi) * 5 * (this.config.charFloat ? this.config.floatAmp : 0);
    const charX = 568 + this.config.charOffsetX + floatX + this.mouseX * 16;
    const charY = 98 + floatY + this.mouseY * 10;

    return {
      charRect: { x: charX, y: charY, w: charW, h: charH },
      charCenter: { x: charX + charW * 0.58, y: charY + charH * 0.44 },
      torch: { x: charX + charW * 0.185, y: charY + charH * 0.242 },
      halo: {
        cx: charX + charW * 0.620,
        cy: charY - 26,
        rx: 224,
        ry: 32,
        tilt: 0.08 + Math.sin(t2pi) * 0.025,
      },
    };
  }

  drawWorld(ctx, p, kinetic, geom, inverted = false) {
    const impact = Math.max(kinetic.surge, kinetic.slashIntensity, kinetic.splitIntensity, kinetic.counterIntensity);

    // 1. High-density Constructivist background architecture, astrolabe & kinetic conveyors
    if (!this.config.transparentBg) { ctx.fillStyle = inverted ? "#0F1224" : "#F4F1EC"; ctx.fillRect(0,0,W,H); }
    if(this.config.bgArchitecture) drawBackgroundArchitecture(ctx, p, {
      transparentBg: this.config.transparentBg,
      conveyorRibbons: this.config.conveyorRibbons,
      modelName: this.config.modelName,
      modelNumber: this.config.modelNumber,
      inverted,
      mx: this.mouseX,
      my: this.mouseY,
      impact,
      charCenter: geom.charCenter,
      torch: geom.torch,
    });

    // 2. Back half of 3D Constructivist Halo
    if(this.config.halo) drawTiltedHaloArc(
      ctx,
      geom.halo.cx, geom.halo.cy, geom.halo.rx, geom.halo.ry, geom.halo.tilt,
      p, false, inverted
    );

    // 3. Hero Neon Gemini with chromatic echoes & glitch slices on peak beats
    drawCharacterWithKineticFX(ctx, this.charImg, this.fxBuffers, geom.charRect, p, this.config.charGlitch ? computeKineticState(p) : {surge:0,splitIntensity:0}, inverted);

    // 4. Front half of 3D Constructivist Halo
    if(this.config.halo) drawTiltedHaloArc(
      ctx,
      geom.halo.cx, geom.halo.cy, geom.halo.rx, geom.halo.ry, geom.halo.tilt,
      p, true, inverted
    );

    // 5. Welding torch plasma lightning arc, targeting reticle & floating 4-point neon stars
    if(this.config.weldingArc && this.config.sparkIntensity>0) {
    ctx.save(); ctx.translate(geom.torch.x,geom.torch.y); ctx.scale(this.config.sparkIntensity,this.config.sparkIntensity); ctx.translate(-geom.torch.x,-geom.torch.y);
    drawWeldingArcFX(ctx, geom.torch.x, geom.torch.y, p, {
      inverted,
      surge: kinetic.surge,
    });

    ctx.restore(); }

    // 6. Interlocking razor foreground cutouts & 45° diagonal blades (NO frosted white box!)
    if(this.config.fgBlades) drawForegroundBlades(ctx, p, {
      transparentBg: this.config.transparentBg,
      hudBarcode: this.config.hudBarcode,
      modelName: this.config.modelName,
      modelNumber: this.config.modelNumber,
      inverted,
      mx: this.mouseX,
      my: this.mouseY,
      impact,
    });

    // 7. High-density Swiss Constructivist typography & telemetry HUD
    if(this.config.hudText) {
      const _useTopRight = this.config.hudLayout === 'topRight' && this.config.sceneScale < 0.85;
      const _hudOpts = {
        inverted,
        surge: kinetic.surge,
        calm: !this.config.beat1Shockwave && !this.config.beat2Slash && !this.config.beat3Shutter && !this.config.beat4CounterSlash,
        hudBarcode: this.config.hudBarcode,
        modelName: this.config.modelName,
        modelNumber: this.config.modelNumber,
        slashActive: kinetic.slashIntensity > 0.05 || kinetic.counterIntensity > 0.05,
        halo: geom.halo,
        frame: this._hudFrame,
      };
      if (_useTopRight) {
        if (!this._hudFrame?.feather) {
          const _f = this._hudFrame || { tx: 0, ty: 0, scale: 1 };
          ctx.save();
          ctx.scale(1 / _f.scale, 1 / _f.scale);
          ctx.translate(-_f.tx, -_f.ty);
          drawTopRightHUD(ctx, p, _hudOpts);
          ctx.restore();
        }
      } else drawSwissConstructivistHUD(ctx, p, _hudOpts);
    }
    if(false) drawSwissConstructivistHUD(ctx, p, {
      inverted,
      surge: kinetic.surge,
      calm: !this.config.beat1Shockwave && !this.config.beat2Slash && !this.config.beat3Shutter && !this.config.beat4CounterSlash,
      hudBarcode: this.config.hudBarcode,
      modelName: this.config.modelName,
      modelNumber: this.config.modelNumber,
      slashActive: kinetic.slashIntensity > 0.05 || kinetic.counterIntensity > 0.05,
    });
  }

  renderPhase(pRaw) {
    if (!this.ready) return;
    const p = ((pRaw % 1) + 1) % 1;
    const mainCtx = this.ctx, scale = this.config.sceneScale, dpr = this.dpr || 1;
    const feather = this.config.edgeFeather && this.config.transparentBg && scale < 0.99;
    mainCtx.setTransform(1, 0, 0, 1, 0, 0);
    mainCtx.clearRect(0, 0, this.outW, this.outH);
    if (dpr !== 1) mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!this.config.transparentBg) {
      mainCtx.fillStyle = this.config.themeMode === 'dark' ? '#0F1224' : '#F4F1EC';
      mainCtx.fillRect(0, 0, W, H);
    }
    const ctx = feather ? this.sceneCtx : mainCtx;
    if (feather) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.outW, this.outH);
      if (dpr !== 1) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ctx.save();
    const _tx = W - W * scale + this.config.sceneX, _ty = H - H * scale + this.config.sceneY;
    this._hudFrame = { tx: _tx, ty: _ty, scale, feather };
    if (!feather) {
      mainCtx.translate(_tx, _ty);
      mainCtx.scale(scale, scale);
    }
    const kinetic = computeKineticState(p);
    const c=this.config;
    if(!c.cameraShake) kinetic.shakeX=kinetic.shakeY=kinetic.zoomKick=0;
    if(!c.beat1Shockwave) kinetic.surge=0;
    if(!c.beat2Slash) kinetic.slashIntensity=0;
    if(!c.beat3Shutter) kinetic.splitIntensity=0;
    if(!c.beat4CounterSlash) kinetic.counterIntensity=0;
    kinetic.config=c;
    const geom = this.computeGeometry(p);

    ctx.save();
    // Apply subtle snappy kinetic camera kick & zoom punch on peak beats (strictly 0 at loop seam!)
    const z = 1 + (kinetic.zoomKick || 0);
    if (z !== 1 || kinetic.shakeX || kinetic.shakeY) {
      ctx.translate(W / 2 + (kinetic.shakeX || 0), H / 2 + (kinetic.shakeY || 0));
      ctx.scale(z, z);
      ctx.translate(-W / 2, -H / 2);
    }

    // 1. Primary gallery-paper high-density world
    this.drawWorld(ctx, p, kinetic, geom, c.themeMode === "dark");

    // 2. 4-Beat choreographed screen-wide kinetic impact & X-Ray slash overlays
    drawChoreographedOverlays(
      ctx,
      p,
      kinetic,
      (invCtx) => this.drawWorld(invCtx, p, kinetic, geom, c.themeMode !== "dark"),
      geom.torch
    );

    ctx.restore();

    if (c.paperGrain && !c.transparentBg) {
    // 3. Stationary matte gallery paper grain unify pass
    ctx.save();
    ctx.globalAlpha = c.paperGrain ? 0.042 : 0;
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = ctx.createPattern(this.grain, "repeat");
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    }
    if(feather) {
      ctx.save(); ctx.globalCompositeOperation = 'destination-in';
      const top=ctx.createLinearGradient(0,0,0,160);
      top.addColorStop(0,'rgba(0,0,0,0)'); top.addColorStop(1,'rgba(0,0,0,1)');
      ctx.fillStyle=top; ctx.fillRect(0,0,W,H);
      const left=ctx.createLinearGradient(0,0,220,0);
      left.addColorStop(0,'rgba(0,0,0,0)'); left.addColorStop(1,'rgba(0,0,0,1)');
      ctx.fillStyle=left; ctx.fillRect(0,0,W,H); ctx.restore();
    }
    ctx.restore();
    if (feather) {
      const dw=W*scale, dh=H*scale;
      mainCtx.drawImage(this.offscreen,W-dw+c.sceneX,H-dh+c.sceneY,dw,dh);
      if (c.hudText && c.hudLayout === 'topRight' && scale < 0.85) {
        drawTopRightHUD(mainCtx, p, {
          inverted: c.themeMode === "dark",
          surge: kinetic.surge,
          calm: !c.beat1Shockwave && !c.beat2Slash && !c.beat3Shutter && !c.beat4CounterSlash,
          hudBarcode: c.hudBarcode,
          modelName: c.modelName,
          modelNumber: c.modelNumber,
          slashActive: kinetic.slashIntensity > 0.05 || kinetic.counterIntensity > 0.05,
          halo: geom.halo,
          frame: this._hudFrame,
        });
      }
    }
  }
}



Object.assign(ConstructivistWallpaper,{LOOP_MS,QUIET_PRESET,CORNER_PRESET,MINIMAL_PRESET,ORIGINAL_PRESET});
window.ArgonEngine=ConstructivistWallpaper;
})();
