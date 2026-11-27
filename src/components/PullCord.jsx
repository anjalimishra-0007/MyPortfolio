import { useEffect, useRef } from 'react';

export default function PullCord({ mode, onToggle }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const hitRef = useRef(null);
  const toggleRef = useRef(onToggle);

  useEffect(() => {
    toggleRef.current = onToggle;
  }, [onToggle]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    const hit = hitRef.current;
    if (!wrap || !cv || !hit) return;

    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = 26;
    const G = 4600;
    const STEP = 1 / 120;
    const ITER = 16;

    let dpr = 1;
    let W = 300;
    let H = 480;
    let L = 210;
    let EXT_MAX = 68;
    let HIDDEN = 86;
    let seg = 10;
    let ax = 240;
    let thick = 3.6;
    let knobS = 1.25;

    let pts = [];
    let ext = 0;
    let extV = 0;
    let armed = true;

    let grab = -1;
    let grabOff = { x: 0, y: 0 };
    let target = null;
    let ptr = null;
    let ptrPrev = null;
    let downAt = 0;
    let downPos = null;
    let moved = 0;

    let acc = 0;
    let lastT = 0;
    let t = 0;
    let raf = 0;
    const brush = { last: null };

    function layout() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let offset;
      if (vw >= 1024) {
        offset = 54;
        L = Math.min(255, Math.max(175, vh * 0.27));
        EXT_MAX = 68;
        thick = 3.7;
        knobS = 1.26;
      } else if (vw >= 640) {
        offset = 42;
        L = Math.min(200, Math.max(145, vh * 0.2));
        EXT_MAX = 58;
        thick = 3.4;
        knobS = 1.18;
      } else {
        offset = 30;
        L = 88;
        EXT_MAX = 50;
        thick = 3.1;
        knobS = 1.1;
      }

      HIDDEN = EXT_MAX + 18;
      W = Math.min(vw, 320);
      H = Math.round(L + EXT_MAX + 155);
      wrap.style.height = `${H}px`;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);

      const newAx = W - offset;
      const total = L + HIDDEN;
      seg = total / N;

      if (!pts.length) {
        for (let i = 0; i <= N; i++) {
          const x = newAx;
          const y = -HIDDEN + i * seg;
          pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : i === N ? 0.28 : 1 });
        }
      } else {
        const dx = newAx - ax;
        for (const p of pts) {
          p.x += dx;
          p.px += dx;
        }
      }
      ax = newAx;
    }

    function stepPhysics(dt) {
      t += dt;
      if (grab < 0) {
        const K = 760;
        const C = 21;
        extV += (-K * ext - C * extV) * dt;
        ext += extV * dt;
      }

      if (ext > EXT_MAX * 0.78 && armed) {
        armed = false;
        toggleRef.current?.();
        try {
          navigator.vibrate?.(12);
        } catch {
          // ignore
        }
      }
      if (ext < EXT_MAX * 0.22) armed = true;

      const anchor = pts[0];
      anchor.x = anchor.px = ax;
      anchor.y = anchor.py = -HIDDEN + ext;

      const wind = reduced
        ? 0
        : Math.sin(t * 0.63) * 16 + Math.sin(t * 1.71 + 1.3) * 7;
      const damp = grab >= 0 ? 0.992 : 0.9875;

      for (let i = 1; i <= N; i++) {
        if (i === grab) continue;
        const p = pts[i];
        const vx = (p.x - p.px) * damp;
        const vy = (p.y - p.py) * damp;
        p.px = p.x;
        p.py = p.y;
        p.x += vx + wind * dt * dt * (i / N);
        p.y += vy + G * dt * dt;
      }

      if (grab >= 0 && target) {
        const g = pts[grab];
        g.px = g.x;
        g.py = g.y;
        g.x = target.x;
        g.y = target.y;
      }

      for (let k = 0; k < ITER; k++) {
        for (let i = 0; i < N; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const w1 = i === grab ? 0 : p1.w;
          const w2 = i + 1 === grab ? 0 : p2.w;
          const sw = w1 + w2;
          if (!sw) continue;
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const d = Math.hypot(dx, dy) || 1e-6;
          const diff = (d - seg) / d / sw;
          p1.x += dx * diff * w1;
          p1.y += dy * diff * w1;
          p2.x -= dx * diff * w2;
          p2.y -= dy * diff * w2;
        }
      }

      for (let i = 1; i <= N; i++) {
        const p = pts[i];
        if (p.x < 14) p.x = 14;
        else if (p.x > W - 14) p.x = W - 14;
        if (p.y > H - 46) p.y = H - 46;
      }
    }

    function updateDrag() {
      if (grab < 0 || !ptr) return;
      let tx = ptr.x - grabOff.x;
      let ty = ptr.y - grabOff.y;
      const bx = ax;
      const by = -HIDDEN;
      const reach = grab * seg;
      const dx = tx - bx;
      const dy = ty - by;
      const d = Math.hypot(dx, dy) || 1e-6;
      let need = d - reach;

      if (need > EXT_MAX) {
        const over = need - EXT_MAX;
        const allowed = reach + EXT_MAX + (over * 0.14) / (1 + over / 160);
        tx = bx + (dx / d) * allowed;
        ty = by + (dy / d) * allowed;
        need = EXT_MAX;
      }

      const targetExt = Math.max(0, need);
      const prevExt = ext;
      ext += (targetExt - ext) * 0.55;
      extV = (ext - prevExt) * 60;
      target = {
        x: Math.max(14, Math.min(W - 14, tx)),
        y: Math.min(H - 46, ty),
      };
    }

    function pathThrough(c, ps) {
      c.beginPath();
      c.moveTo(ps[0].x, ps[0].y);
      for (let i = 1; i < ps.length - 1; i++) {
        const mx = (ps[i].x + ps[i + 1].x) / 2;
        const my = (ps[i].y + ps[i + 1].y) / 2;
        c.quadraticCurveTo(ps[i].x, ps[i].y, mx, my);
      }
      const last = ps[ps.length - 1];
      c.lineTo(last.x, last.y);
    }

    function sampleRope(ps, spacing) {
      const out = [];
      let carry = 0;
      for (let i = 0; i < ps.length - 1; i++) {
        const a = ps[i];
        const b = ps[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1e-6;
        let s = carry;
        while (s < len) {
          out.push({
            x: a.x + (dx * s) / len,
            y: a.y + (dy * s) / len,
            tx: dx / len,
            ty: dy / len,
          });
          s += spacing;
        }
        carry = s - len;
      }
      return out;
    }

    function knobPath(c) {
      c.beginPath();
      c.moveTo(-3.1, 6.2);
      c.bezierCurveTo(-3.6, 10.5, -9.6, 13.5, -9.6, 22.5);
      c.bezierCurveTo(-9.6, 30.5, -5.4, 35, 0, 35);
      c.bezierCurveTo(5.4, 35, 9.6, 30.5, 9.6, 22.5);
      c.bezierCurveTo(9.6, 13.5, 3.6, 10.5, 3.1, 6.2);
      c.closePath();
    }

    function drawKnob(c, x, y, ang, shadowOnly) {
      c.save();
      c.translate(x, y);
      c.rotate(ang - Math.PI / 2);
      c.scale(knobS, knobS);

      if (shadowOnly) {
        knobPath(c);
        c.fill();
        c.fillRect(-3.4, -0.5, 6.8, 7.5);
        c.restore();
        return;
      }

      // Brass ferrule crimp
      const fg = c.createLinearGradient(-3.6, 0, 3.6, 0);
      fg.addColorStop(0, '#5b4a2c');
      fg.addColorStop(0.35, '#e8cf91');
      fg.addColorStop(0.65, '#c6a256');
      fg.addColorStop(1, '#4f3e21');
      c.fillStyle = fg;
      c.beginPath();
      c.roundRect(-3.5, -0.5, 7, 7.2, 1.5);
      c.fill();

      // Sculpted dark charcoal / walnut acorn pull knob
      const kg = c.createRadialGradient(-3.2, 18, 1.5, 0, 22, 16);
      kg.addColorStop(0, '#5a5054');
      kg.addColorStop(0.42, '#282328');
      kg.addColorStop(1, '#100e12');
      c.fillStyle = kg;
      knobPath(c);
      c.fill();

      // Subtle rim highlight
      c.strokeStyle = 'rgba(255, 240, 210, 0.22)';
      c.lineWidth = 0.7;
      c.stroke();

      c.restore();
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
      const end = pts[N];
      const prev = pts[N - 1];
      const ang = Math.atan2(end.y - prev.y, end.x - prev.x);

      // Soft cast shadow behind rope & knob
      ctx.save();
      ctx.translate(4, 6);
      ctx.filter = 'blur(3.5px)';
      ctx.strokeStyle = isDark ? 'rgba(0,0,0,0.52)' : 'rgba(0,0,0,0.2)';
      ctx.fillStyle = isDark ? 'rgba(0,0,0,0.52)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = thick + 0.6;
      ctx.lineCap = 'round';
      pathThrough(ctx, pts);
      ctx.stroke();
      drawKnob(ctx, end.x, end.y, ang, true);
      ctx.restore();

      // Core braided rope body
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = thick;
      ctx.strokeStyle = isDark ? '#b8b0a6' : '#85786c';
      pathThrough(ctx, pts);
      ctx.stroke();

      // Braided cord texture twists
      const sp = sampleRope(pts, 4.2);
      for (let i = 0; i < sp.length; i++) {
        const s = sp[i];
        const nx = -s.ty;
        const ny = s.tx;
        ctx.strokeStyle =
          i % 2 === 0
            ? isDark
              ? 'rgba(255,250,242,0.34)'
              : 'rgba(255,250,242,0.5)'
            : isDark
            ? 'rgba(20,16,18,0.42)'
            : 'rgba(40,32,26,0.34)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(s.x - nx * (thick * 0.45) - s.tx * 1.4, s.y - ny * (thick * 0.45) - s.ty * 1.4);
        ctx.lineTo(s.x + nx * (thick * 0.45) + s.tx * 1.4, s.y + ny * (thick * 0.45) + s.ty * 1.4);
        ctx.stroke();
      }
      ctx.restore();

      // Pull knob
      drawKnob(ctx, end.x, end.y, ang, false);

      // Position invisible interactive hit button over the knob
      const knobCenterX = end.x + Math.cos(ang) * (20 * knobS);
      const knobCenterY = end.y + Math.sin(ang) * (20 * knobS);
      hit.style.transform = `translate(${knobCenterX}px, ${knobCenterY}px)`;
    }

    function localPos(e) {
      const r = wrap.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function tug() {
      extV = EXT_MAX * 44;
      pts[N].px = pts[N].x + 2.2;
    }

    function onMove(e) {
      if (grab < 0) return;
      e.preventDefault();
      ptrPrev = ptr;
      ptr = localPos(e);
      moved = Math.max(moved, Math.hypot(ptr.x - downPos.x, ptr.y - downPos.y));
    }

    function endDrag() {
      if (grab < 0) return;
      const g = pts[grab];
      if (ptr && ptrPrev) {
        const vx = ptr.x - ptrPrev.x;
        const vy = ptr.y - ptrPrev.y;
        g.px = g.x - vx * 0.5;
        g.py = g.y - vy * 0.5;
      }
      const tap = moved < 6 && performance.now() - downAt < 300;
      grab = -1;
      target = null;
      ptr = null;
      ptrPrev = null;
      wrap.style.cursor = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      if (tap) tug();
    }

    function startDrag(e, idx) {
      grab = idx;
      const p = localPos(e);
      const g = pts[idx];
      grabOff = { x: p.x - g.x, y: p.y - g.y };
      ptr = ptrPrev = p;
      target = { x: g.x, y: g.y };
      downAt = performance.now();
      downPos = p;
      moved = 0;
      wrap.style.cursor = 'grabbing';
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    }

    const onHitDown = (e) => {
      e.preventDefault();
      try {
        hit.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      startDrag(e, N);
    };

    const onHitKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tug();
      }
    };

    const onDocDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || grab >= 0 || e.target === hit) return;
      const p = localPos(e);
      if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) return;
      let best = -1;
      let bd = 12;
      for (let i = 2; i <= N; i++) {
        if (pts[i].y < 0) continue;
        const d = Math.hypot(pts[i].x - p.x, pts[i].y - p.y);
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      if (best > 0) {
        e.preventDefault();
        startDrag(e, best);
      }
    };

    const onBrushMove = (e) => {
      if (grab >= 0 || e.pointerType !== 'mouse') return;
      const p = localPos(e);
      if (p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) {
        brush.last = null;
        return;
      }
      if (brush.last) {
        const vx = p.x - brush.last.x;
        const vy = p.y - brush.last.y;
        for (let i = 2; i <= N; i++) {
          const q = pts[i];
          const d = Math.hypot(q.x - p.x, q.y - p.y);
          if (d < 18) {
            const f = (1 - d / 18) * 0.35;
            q.x += vx * f;
            q.y += vy * f * 0.5;
          }
        }
      }
      brush.last = p;
    };

    layout();
    window.addEventListener('resize', layout);
    hit.addEventListener('pointerdown', onHitDown);
    hit.addEventListener('keydown', onHitKey);
    document.addEventListener('pointerdown', onDocDown);
    window.addEventListener('pointermove', onBrushMove, { passive: true });

    const loop = (now) => {
      if (!lastT) lastT = now;
      const frameDt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      acc += frameDt;
      updateDrag();
      while (acc >= STEP) {
        stepPhysics(STEP);
        acc -= STEP;
      }
      draw();
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', layout);
      hit.removeEventListener('pointerdown', onHitDown);
      hit.removeEventListener('keydown', onHitKey);
      document.removeEventListener('pointerdown', onDocDown);
      window.removeEventListener('pointermove', onBrushMove);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="fixed top-0 right-0 w-[min(100%,320px)] z-[70] pointer-events-none overflow-hidden select-none"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
      <button
        ref={hitRef}
        type="button"
        role="switch"
        aria-checked={mode === 'dark'}
        aria-label="Pull the cord to toggle dark and light theme"
        title="Pull or click the rope to switch theme"
        className="absolute left-0 top-0 w-16 h-16 -ml-8 -mt-8 rounded-full pointer-events-auto touch-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      />
    </div>
  );
}
