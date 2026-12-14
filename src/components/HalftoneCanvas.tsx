import { useEffect, useRef } from 'react';

interface HalftoneCanvasProps {
  theme?: 'ink' | 'mint';
  size?: 'home' | 'cta';
}

const FRAG_SHADER = `
  precision highp float;
  uniform vec2 uRes, uGrid, uC;
  uniform float uS, uT, uCalm, uLow;
  uniform sampler2D uTex;
  uniform vec3 uDot, uHot;

  void main() {
    vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
    vec2 id = floor(p / uS), c = (id + .5) * uS;
    vec4 f = texture2D(uTex, (id + .5) / uGrid);
    vec2 vel = (f.gb - .5) * 2.;
    float dye = f.r;
    vec2 n = c / uRes;
    float x = n.x * uRes.x / uRes.y, y = 1. - n.y;

    float h = .2 + .07 * sin(x * 1.9 + uT * .3) + .035 * sin(x * 4.3 - uT * .22);
    float swell = smoothstep(h + .1, h - .16, y) * (.16 + .1 * sin(x * 2.6 - uT * .4 + y * 9.)) * uLow;

    float calm = 1. - uCalm * smoothstep(1., .25, length((n - uC) / vec2(.44, .34)));
    calm *= 1. - .6 * uCalm * smoothstep(.2, .1, y);

    float v = clamp(dye * calm + swell, 0., 1.);
    float r = uS * (.055 + .43 * sqrt(v));
    vec2 off = vel * uS * .55 * (.4 + dye);
    off *= min(1., max(uS * .5 - r, 0.) / max(length(off), .001));
    vec2 q = p - c - off;
    float a = smoothstep(r + .7, r - .7, length(q));
    float hot = clamp(dye * 2.2, 0., 1.);
    vec3 col = mix(uDot, uHot, hot);
    gl_FragColor = vec4(col, 1.) * a * mix(.5, 1., clamp(v * 2.4, 0., 1.)) * smoothstep(0., .06, n.y + .02);
  }
`;

function hexToRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255,
  ];
}

export function HalftoneCanvas({ theme = 'ink', size = 'home' }: HalftoneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement;
    if (!host) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;

    const compileShader = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compileShader(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }');
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SHADER);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;

    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, 'a');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uGrid = gl.getUniformLocation(prog, 'uGrid');
    const uC = gl.getUniformLocation(prog, 'uC');
    const uS = gl.getUniformLocation(prog, 'uS');
    const uT = gl.getUniformLocation(prog, 'uT');
    const uCalm = gl.getUniformLocation(prog, 'uCalm');
    const uLow = gl.getUniformLocation(prog, 'uLow');
    const uDot = gl.getUniformLocation(prog, 'uDot');
    const uHot = gl.getUniformLocation(prog, 'uHot');

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

    const light = theme === 'mint';
    const home = size === 'home';
    gl.uniform3fv(uDot, hexToRgb(light ? '#1B9EC9' : '#48545C'));
    gl.uniform3fv(uHot, hexToRgb(light ? '#0B0E11' : '#3FC7F3'));
    gl.uniform1f(uCalm, home ? 0.62 : light ? 0.78 : 0.6);
    gl.uniform2f(uC, home ? 0.5 : 0.24, home ? 0.46 : 0.72);
    gl.uniform1f(uLow, light ? 0.5 : 1.0);

    let W = 0;
    let H = 0;
    let S = 12;
    let dpr = 1;
    let u = new Float32Array(1);
    let v = new Float32Array(1);
    let d = new Float32Array(1);
    let u2 = new Float32Array(1);
    let v2 = new Float32Array(1);
    let d2 = new Float32Array(1);
    let pr = new Float32Array(1);
    let dv = new Float32Array(1);
    let px = new Uint8Array(4);

    const layout = () => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (!cw || !ch) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      S = cw < 700 ? 10 : Math.max(11, Math.round(cw / 120));
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      W = Math.ceil(cw / S);
      H = Math.ceil(ch / S);
      const len = W * H;
      u = new Float32Array(len);
      v = new Float32Array(len);
      d = new Float32Array(len);
      u2 = new Float32Array(len);
      v2 = new Float32Array(len);
      d2 = new Float32Array(len);
      pr = new Float32Array(len);
      dv = new Float32Array(len);
      px = new Uint8Array(len * 4);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uGrid, W, H);
      gl.uniform1f(uS, S * dpr);
    };

    layout();

    const splat = (x: number, y: number, fx: number, fy: number, amt: number, R: number) => {
      for (let j = Math.max(1, Math.floor(y - R * 2)); j < Math.min(H - 1, y + R * 2); j++) {
        for (let i = Math.max(1, Math.floor(x - R * 2)); i < Math.min(W - 1, x + R * 2); i++) {
          const g = Math.exp(-((i - x) ** 2 + (j - y) ** 2) / (R * R));
          const k = j * W + i;
          u[k] += fx * g;
          v[k] += fy * g;
          d[k] = Math.min(1.1, d[k] + amt * g);
        }
      }
    };

    const sampleField = (a: Float32Array, x: number, y: number) => {
      x = Math.max(0.5, Math.min(W - 1.5, x));
      y = Math.max(0.5, Math.min(H - 1.5, y));
      const i = x | 0;
      const j = y | 0;
      const s = x - i;
      const t = y - j;
      const k = j * W + i;
      return (a[k] * (1 - s) + a[k + 1] * s) * (1 - t) + (a[k + W] * (1 - s) + a[k + W + 1] * s) * t;
    };

    const stepFluid = () => {
      for (let j = 1; j < H - 1; j++) {
        for (let i = 1; i < W - 1; i++) {
          const k = j * W + i;
          dv[k] = -0.5 * (u[k + 1] - u[k - 1] + v[k + W] - v[k - W]);
          pr[k] *= 0.8;
        }
      }
      for (let n = 0; n < 7; n++) {
        for (let j = 1; j < H - 1; j++) {
          for (let i = 1; i < W - 1; i++) {
            const k = j * W + i;
            pr[k] = (dv[k] + pr[k - 1] + pr[k + 1] + pr[k - W] + pr[k + W]) * 0.25;
          }
        }
      }
      for (let j = 1; j < H - 1; j++) {
        for (let i = 1; i < W - 1; i++) {
          const k = j * W + i;
          u[k] -= 0.5 * (pr[k + 1] - pr[k - 1]);
          v[k] -= 0.5 * (pr[k + W] - pr[k - W]);
        }
      }
      for (let j = 1; j < H - 1; j++) {
        for (let i = 1; i < W - 1; i++) {
          const k = j * W + i;
          const x = i - u[k];
          const y = j - v[k];
          u2[k] = sampleField(u, x, y) * 0.982;
          v2[k] = sampleField(v, x, y) * 0.982;
          d2[k] = sampleField(d, x, y) * 0.974;
        }
      }
      [u, u2] = [u2, u];
      [v, v2] = [v2, v];
      [d, d2] = [d2, d];
    };

    let t = 4;
    const draw = () => {
      if (!W || !H) return;
      for (let k = 0, n = W * H; k < n; k++) {
        px[k * 4] = Math.min(255, d[k] * 255);
        px[k * 4 + 1] = Math.max(0, Math.min(255, 127.5 + u[k] * 110));
        px[k * 4 + 2] = Math.max(0, Math.min(255, 127.5 + v[k] * 110));
        px[k * 4 + 3] = 255;
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
      gl.uniform1f(uT, t);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const seedInitialSwirl = () => {
      if (W < 6 || H < 6) return;
      splat(W * 0.18, H * 0.72, 0.9, -0.4, 0.55, 4.5);
      splat(W * 0.82, H * 0.68, -0.85, -0.45, 0.55, 4.5);
      splat(W * 0.5, H * 0.86, 0.6, -0.3, 0.45, 5.0);
    };

    seedInitialSwirl();

    const onResize = () => {
      layout();
      seedInitialSwirl();
      if (reduced) draw();
    };
    window.addEventListener('resize', onResize);

    const ro = new ResizeObserver(() => {
      if (canvas.clientWidth && canvas.clientHeight) {
        layout();
        seedInitialSwirl();
        if (reduced) draw();
      }
    });
    ro.observe(host);

    if (reduced) {
      draw();
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', onResize);
      };
    }

    let lx: number | null = null;
    let ly: number | null = null;
    let lastMove = -2000;
    let visible = true;
    let rafId = 0;
    let acc = 0;
    let prev = performance.now();

    const toGrid = (e: PointerEvent): [number, number] => {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX - r.left) / S, (e.clientY - r.top) / S];
    };

    const onPointerMove = (e: PointerEvent) => {
      const [x, y] = toGrid(e);
      if (lx !== null && ly !== null) {
        const dx = x - lx;
        const dy = y - ly;
        const len = Math.hypot(dx, dy);
        const n = Math.min(14, Math.ceil(len / 1.2));
        for (let i = 1; i <= n; i++) {
          splat(
            lx + (dx * i) / n,
            ly + (dy * i) / n,
            (dx / n) * 0.42,
            (dy / n) * 0.42,
            0.1 + Math.min(0.2, len * 0.03),
            home ? 2.5 : 2.1,
          );
        }
      }
      lx = x;
      ly = y;
      lastMove = performance.now();
    };

    const onPointerLeave = () => {
      lx = null;
      ly = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, select, button, a')) return;
      const [x, y] = toGrid(e);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        splat(
          x + Math.cos(a) * 2.4,
          y + Math.sin(a) * 2.4,
          Math.cos(a) * 1.5,
          Math.sin(a) * 1.5,
          0.3,
          1.5,
        );
      }
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    host.addEventListener('pointerdown', onPointerDown, { passive: true });

    const tick = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, (now - prev) / 1000 || 0.016);
      prev = now;
      t += dt;
      acc += dt;

      if (now - lastMove > 1400 && W > 4 && H > 4) {
        const ax = (0.5 + 0.34 * Math.sin(t * 0.35)) * W;
        const ay = (0.48 + 0.25 * Math.cos(t * 0.28)) * H;
        splat(ax, ay, Math.cos(t * 0.5) * 0.24, Math.sin(t * 0.45) * 0.2, 0.04, 2.2);
      }

      if (acc >= 1 / 60) {
        stepFluid();
        acc = 0;
      }
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !rafId) {
          prev = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    const onVisibility = () => {
      if (!document.hidden && visible && !rafId) {
        prev = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('pointerdown', onPointerDown);
    };
  }, [theme, size]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 w-full h-full"
    />
  );
}
