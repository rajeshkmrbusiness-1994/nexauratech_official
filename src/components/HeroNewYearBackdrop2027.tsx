import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface HeroNewYearBackdropHandle {
  launchBurstAt: (clientX: number, clientY: number) => void;
  launchCelebrationSalvo: () => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  fourPoint: boolean;
  tint: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  color: string;
  alpha: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  secondary: string;
  style: BurstStyle;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
  size: number;
  drag: number;
  gravity: number;
  twinkle: boolean;
  trail: { x: number; y: number }[];
}

interface FlashRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
}

type BurstStyle = 'chrysanthemum' | 'willow' | 'ring';

const FESTIVE_PALETTES: [string, string][] = [
  ['#fde68a', '#f59e0b'], // champagne gold & amber
  ['#7dd3fc', '#38bdf8'], // Nexaura ice cyan & sky
  ['#c084fc', '#e879f9'], // violet & orchid
  ['#fda4af', '#f472b6'], // warm rose & pink
  ['#6ee7b7', '#34d399'], // soft emerald mint
  ['#fff7d6', '#c084fc'], // pearl gold & violet
];

const STAR_TINTS = ['#ffffff', '#fde68a', '#bae6fd', '#e9d5ff'];
const CONFETTI_COLORS = ['#fde68a', '#f59e0b', '#38bdf8', '#c084fc', '#f472b6', '#6ee7b7'];

function pickPalette(): [string, string] {
  return FESTIVE_PALETTES[Math.floor(Math.random() * FESTIVE_PALETTES.length)];
}

function pickStyle(): BurstStyle {
  const r = Math.random();
  if (r < 0.42) return 'chrysanthemum';
  if (r < 0.74) return 'willow';
  return 'ring';
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  alpha: number,
  color: string
) {
  const innerR = outerR * 0.28;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const HeroNewYearBackdrop2027 = forwardRef<HeroNewYearBackdropHandle>(
  function HeroNewYearBackdrop2027(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const burstFnRef = useRef<(x: number, y: number) => void>(() => {});
    const salvoFnRef = useRef<() => void>(() => {});

    useImperativeHandle(ref, () => ({
      launchBurstAt(clientX: number, clientY: number) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        burstFnRef.current(x, y);
      },
      launchCelebrationSalvo() {
        salvoFnRef.current();
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = 1280;
      let height = 400;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      let stars: Star[] = [];
      let confetti: ConfettiPiece[] = [];
      let rockets: Rocket[] = [];
      let sparks: Spark[] = [];
      let flashes: FlashRing[] = [];
      let animId = 0;
      let lastTime = performance.now();
      let launchTimer = 0.65;
      let burstIndex = 0;
      let disposed = false;
      const timeouts: number[] = [];

      const seedEnvironment = () => {
        const starCount = Math.max(46, Math.min(110, Math.floor((width * height) / 5600)));
        stars = Array.from({ length: starCount }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height * 0.88,
          r: Math.random() < 0.16 ? 2.4 + Math.random() * 2.2 : 0.7 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.9 + Math.random() * 2.1,
          fourPoint: i % 8 === 0,
          tint: STAR_TINTS[i % STAR_TINTS.length],
        }));

        const confettiCount = Math.max(18, Math.min(34, Math.floor(width / 46)));
        confetti = Array.from({ length: confettiCount }, (_, i) => {
          // Bias confetti toward left & right margins to frame the center logo cleanly
          const leftBand = i % 2 === 0;
          const x = leftBand
            ? Math.random() * width * 0.36
            : width * 0.64 + Math.random() * width * 0.36;
          return {
            x,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 14,
            vy: 14 + Math.random() * 18,
            w: 4 + Math.random() * 4.5,
            h: 2 + Math.random() * 2.2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 2.2,
            tilt: Math.random() * Math.PI * 2,
            vTilt: 1.5 + Math.random() * 2.4,
            color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            alpha: 0.32 + Math.random() * 0.34,
          };
        });
      };

      const drawSkyBackdrop = () => {
        const bg = ctx.createLinearGradient(0, 0, 0, height);
        bg.addColorStop(0, '#01030a');
        bg.addColorStop(0.55, '#040818');
        bg.addColorStop(1, '#02040a');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        // Soft champagne-gold horizon bloom
        const goldGlow = ctx.createRadialGradient(
          width * 0.5,
          height * 0.96,
          10,
          width * 0.5,
          height * 0.96,
          Math.max(width * 0.44, 240)
        );
        goldGlow.addColorStop(0, 'rgba(245, 158, 11, 0.16)');
        goldGlow.addColorStop(0.42, 'rgba(192, 132, 252, 0.08)');
        goldGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = goldGlow;
        ctx.fillRect(0, 0, width, height);

        // Subtle cyan left aurora glow
        const leftGlow = ctx.createRadialGradient(
          width * 0.16,
          height * 0.4,
          10,
          width * 0.16,
          height * 0.4,
          Math.max(width * 0.32, 180)
        );
        leftGlow.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
        leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, width, height);

        // Subtle magenta right aurora glow
        const rightGlow = ctx.createRadialGradient(
          width * 0.84,
          height * 0.38,
          10,
          width * 0.84,
          height * 0.38,
          Math.max(width * 0.32, 180)
        );
        rightGlow.addColorStop(0, 'rgba(232, 121, 249, 0.14)');
        rightGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, width, height);
      };

      const drawStaticReducedMotion = () => {
        drawSkyBackdrop();
        for (const s of stars) {
          if (s.fourPoint) {
            drawFourPointStar(ctx, s.x, s.y, s.r * 2.1, 0.65, s.tint);
          } else {
            ctx.globalAlpha = 0.55;
            ctx.fillStyle = s.tint;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // Paint two serene static starbursts framing the logo
        const anchors: [number, number, string][] = [
          [width * 0.17, height * 0.34, '#fde68a'],
          [width * 0.83, height * 0.3, '#7dd3fc'],
        ];
        for (const [ax, ay, col] of anchors) {
          ctx.save();
          ctx.strokeStyle = col;
          for (let i = 0; i < 18; i++) {
            const ang = (i / 18) * Math.PI * 2;
            const len = i % 2 === 0 ? 44 : 28;
            ctx.globalAlpha = i % 2 === 0 ? 0.36 : 0.22;
            ctx.lineWidth = i % 2 === 0 ? 1.5 : 1;
            ctx.beginPath();
            ctx.moveTo(ax + Math.cos(ang) * 8, ay + Math.sin(ang) * 8);
            ctx.lineTo(ax + Math.cos(ang) * len, ay + Math.sin(ang) * len);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      };

      const explode = (
        x: number,
        y: number,
        primary?: string,
        secondary?: string,
        style?: BurstStyle
      ) => {
        if (sparks.length > 520) return;
        const [pCol, sCol] =
          primary && secondary ? [primary, secondary] : pickPalette();
        const burstStyle = style ?? pickStyle();

        flashes.push({
          x,
          y,
          radius: 4,
          maxRadius: burstStyle === 'willow' ? 68 : 54,
          color: pCol,
          alpha: 0.72,
        });

        if (burstStyle === 'ring') {
          const count = 30;
          for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            const spd = 128 + (Math.random() - 0.5) * 14;
            sparks.push({
              x,
              y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              color: i % 2 === 0 ? pCol : sCol,
              life: 0,
              maxLife: 1.05 + Math.random() * 0.25,
              size: 2.2,
              drag: 0.96,
              gravity: 44,
              twinkle: true,
              trail: [{ x, y }],
            });
          }
          // Inner delicate star core
          for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2 + 0.12;
            const spd = 62 + Math.random() * 14;
            sparks.push({
              x,
              y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              color: '#fff7d6',
              life: 0,
              maxLife: 0.8 + Math.random() * 0.25,
              size: 1.8,
              drag: 0.955,
              gravity: 38,
              twinkle: true,
              trail: [{ x, y }],
            });
          }
          return;
        }

        if (burstStyle === 'willow') {
          const count = 42;
          for (let i = 0; i < count; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 55 + Math.random() * 118;
            sparks.push({
              x,
              y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 14,
              color: i % 4 === 0 ? '#fff7d6' : i % 2 === 0 ? '#fde68a' : '#f59e0b',
              life: 0,
              maxLife: 1.4 + Math.random() * 0.55,
              size: 1.9 + Math.random() * 0.9,
              drag: 0.945,
              gravity: 96,
              twinkle: true,
              trail: [{ x, y }],
            });
          }
          return;
        }

        // Classic chrysanthemum burst
        const count = 46;
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
          const tier = i % 3 === 0 ? 0.66 : 1;
          const spd = (98 + Math.random() * 72) * tier;
          sparks.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? pCol : sCol,
            life: 0,
            maxLife: 0.95 + Math.random() * 0.45,
            size: tier < 1 ? 1.6 : 2.3,
            drag: 0.958,
            gravity: 66,
            twinkle: Math.random() < 0.45,
            trail: [{ x, y }],
          });
        }
      };

      const launchAmbientRocket = (preferredSide?: 'left' | 'right') => {
        // Frame the central Nexaura logo by launching primarily into left & right thirds
        const side = preferredSide ?? (burstIndex % 2 === 0 ? 'left' : 'right');
        burstIndex += 1;
        let x: number;
        if (side === 'left') {
          x = width * (0.09 + Math.random() * 0.25);
        } else {
          x = width * (0.66 + Math.random() * 0.25);
        }
        // Occasional high crown firework above center
        if (burstIndex % 5 === 0) {
          x = width * (0.38 + Math.random() * 0.24);
        }
        const targetY =
          burstIndex % 5 === 0
            ? height * (0.12 + Math.random() * 0.14)
            : height * (0.16 + Math.random() * 0.34);

        const [color, secondary] = pickPalette();
        rockets.push({
          x,
          y: height + 10,
          vx: (Math.random() - 0.5) * 32,
          vy: -(Math.sqrt(2 * 310 * Math.max(height - targetY, 80)) + 25),
          targetY,
          color,
          secondary,
          style: pickStyle(),
          trail: [{ x, y: height + 10 }],
        });
      };

      burstFnRef.current = (x: number, y: number) => {
        if (reducedMotion) return;
        const clampedX = Math.max(24, Math.min(width - 24, x));
        const clampedY = Math.max(20, Math.min(height - 20, y));
        const [p, s] = pickPalette();
        explode(clampedX, clampedY, p, s);
      };

      salvoFnRef.current = () => {
        if (reducedMotion) return;
        explode(width * 0.2, height * 0.3, '#fde68a', '#f59e0b', 'willow');
        const t1 = window.setTimeout(() => {
          if (!disposed) {
            explode(width * 0.8, height * 0.28, '#7dd3fc', '#c084fc', 'ring');
          }
        }, 180);
        const t2 = window.setTimeout(() => {
          if (!disposed) {
            explode(width * 0.5, height * 0.16, '#fda4af', '#fde68a', 'chrysanthemum');
          }
        }, 380);
        timeouts.push(t1, t2);
      };

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        width = Math.max(300, rect.width);
        height = Math.max(260, rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seedEnvironment();
        if (reducedMotion) {
          drawStaticReducedMotion();
        }
      };

      resize();
      const observer = new ResizeObserver(resize);
      if (canvas.parentElement) observer.observe(canvas.parentElement);

      if (reducedMotion) {
        return () => {
          disposed = true;
          observer.disconnect();
        };
      }

      // Gentle welcoming opening bursts flanking the logo
      const opening1 = window.setTimeout(() => {
        if (!disposed) explode(width * 0.18, height * 0.34, '#fde68a', '#f59e0b', 'chrysanthemum');
      }, 220);
      const opening2 = window.setTimeout(() => {
        if (!disposed) explode(width * 0.82, height * 0.3, '#7dd3fc', '#e879f9', 'ring');
      }, 560);
      timeouts.push(opening1, opening2);

      const frame = (now: number) => {
        if (disposed) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const t = now * 0.001;

        drawSkyBackdrop();

        // Twinkling stars
        for (const s of stars) {
          const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          if (s.fourPoint) {
            drawFourPointStar(ctx, s.x, s.y, s.r * (1.5 + tw * 0.8), tw * 0.85, s.tint);
          } else {
            ctx.globalAlpha = tw * 0.72;
            ctx.fillStyle = s.tint;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        // Floating celebratory confetti ribbons along side margins
        for (const c of confetti) {
          c.x += c.vx * dt + Math.sin(t * 1.4 + c.tilt) * 8 * dt;
          c.y += c.vy * dt;
          c.rot += c.vRot * dt;
          c.tilt += c.vTilt * dt;
          if (c.y > height + 12) {
            c.y = -10;
            const leftSide = Math.random() < 0.5;
            c.x = leftSide
              ? Math.random() * width * 0.34
              : width * 0.66 + Math.random() * width * 0.34;
          }
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(c.tilt)));
          ctx.globalAlpha = c.alpha;
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }
        ctx.globalAlpha = 1;

        // Periodic ambient launches
        launchTimer -= dt;
        if (launchTimer <= 0 && rockets.length < 3) {
          launchAmbientRocket();
          launchTimer = 1.25 + Math.random() * 1.15;
        }

        // Update & draw rising rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.vy += 310 * dt;
          r.x += r.vx * dt;
          r.y += r.vy * dt;
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 9) r.trail.shift();

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (let j = 1; j < r.trail.length; j++) {
            const p0 = r.trail[j - 1];
            const p1 = r.trail[j];
            const ratio = j / r.trail.length;
            ctx.strokeStyle = r.color;
            ctx.globalAlpha = ratio * 0.65;
            ctx.lineWidth = ratio * 2.2;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (r.y <= r.targetY || r.vy >= -24) {
            explode(r.x, r.y, r.color, r.secondary, r.style);
            rockets.splice(i, 1);
          }
        }

        // Expanding glow rings
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.radius += (f.maxRadius - f.radius) * Math.min(1, dt * 8);
          f.alpha -= dt * 2.1;
          if (f.alpha <= 0.01) {
            flashes.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          grad.addColorStop(0, f.color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = f.alpha * 0.45;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Update & draw firework sparks
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            sparks.splice(i, 1);
            continue;
          }

          const dragFactor = Math.pow(sp.drag, dt * 60);
          sp.vx *= dragFactor;
          sp.vy = sp.vy * dragFactor + sp.gravity * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.trail.push({ x: sp.x, y: sp.y });
          if (sp.trail.length > 6) sp.trail.shift();

          const lifeRatio = 1 - sp.life / sp.maxLife;
          const flicker = sp.twinkle && lifeRatio < 0.55 ? 0.55 + Math.random() * 0.45 : 1;
          const alpha = Math.pow(lifeRatio, 1.35) * flicker;

          if (sp.trail.length > 1) {
            ctx.strokeStyle = sp.color;
            ctx.lineWidth = sp.size * (0.5 + 0.5 * lifeRatio);
            ctx.lineCap = 'round';
            for (let j = 1; j < sp.trail.length; j++) {
              ctx.globalAlpha = alpha * (j / sp.trail.length) * 0.72;
              ctx.beginPath();
              ctx.moveTo(sp.trail[j - 1].x, sp.trail[j - 1].y);
              ctx.lineTo(sp.trail[j].x, sp.trail[j].y);
              ctx.stroke();
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * (0.45 + 0.55 * lifeRatio), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        ctx.globalAlpha = 1;

        animId = window.requestAnimationFrame(frame);
      };

      animId = window.requestAnimationFrame(frame);

      return () => {
        disposed = true;
        window.cancelAnimationFrame(animId);
        observer.disconnect();
        timeouts.forEach((id) => window.clearTimeout(id));
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />
    );
  }
);
