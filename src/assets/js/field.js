// «Red INN»: malla hexagonal (símbolo INN) por la que viajan señales y se encienden celdas.
// Representa ideas que se conectan entre personas: la innovación como proceso colectivo.
// Decorativa (aria-hidden), sin dependencias. Se pausa fuera de pantalla y con la pestaña oculta.
// Con «reducir movimiento» se dibuja estática.
(() => {
  const hosts = document.querySelectorAll('[data-field]');
  if (!hosts.length || !window.HTMLCanvasElement) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Colores de marca: verde INN, azul cielo Cesoft, morado INN, amarillo estrella
  const THEMES = {
    light: { line: 'rgba(10, 46, 69, 0.075)', pulse: ['#45A933', '#0888BA', '#60256D'], cell: ['69,169,51', '8,136,186', '96,37,109'], cellAlpha: 0.15 },
    dark: { line: 'rgba(255, 255, 255, 0.06)', pulse: ['#45A933', '#F4FA20', '#0888BA'], cell: ['69,169,51', '244,250,32', '8,136,186'], cellAlpha: 0.14 },
    blue: { line: 'rgba(255, 255, 255, 0.075)', pulse: ['#F4FA20', '#FFFFFF', '#45A933'], cell: ['244,250,32', '255,255,255', '69,169,51'], cellAlpha: 0.12 },
  };

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  hosts.forEach((host) => {
    const theme = THEMES[host.dataset.field] || THEMES.light;
    const canvas = document.createElement('canvas');
    canvas.className = 'field';
    canvas.setAttribute('aria-hidden', 'true');
    host.prepend(canvas);

    const ctx = canvas.getContext('2d');
    const base = document.createElement('canvas'); // malla estática pre-renderizada
    const bctx = base.getContext('2d');

    let W = 0, H = 0, dpr = 1, R = 30;
    let cells = [], verts = [], adj = [];
    let pulses = [], sparks = [];
    let pointer = null, running = false, visible = false, raf = 0, last = 0, nextSpark = 0;

    function build() {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      if (!W || !H) return false;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      R = W < 700 ? 22 : 30;
      for (const c of [canvas, base]) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }

      // Panal de hexágonos (punta arriba)
      const w = Math.sqrt(3) * R;
      const keyOf = (x, y) => `${Math.round(x)}:${Math.round(y)}`;
      const index = new Map();
      cells = []; verts = []; adj = [];
      const vertexId = (x, y) => {
        const k = keyOf(x, y);
        if (!index.has(k)) {
          index.set(k, verts.length);
          verts.push([x, y]);
          adj.push(new Set());
        }
        return index.get(k);
      };

      for (let row = -1, y = 0; y < H + R * 2; row++, y = row * 1.5 * R) {
        for (let col = -1; col * w < W + w; col++) {
          const cx = col * w + (row % 2 ? w / 2 : 0);
          const ids = [];
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI / 180) * (60 * k - 90);
            ids.push(vertexId(cx + R * Math.cos(a), y + R * Math.sin(a)));
          }
          ids.forEach((id, k) => {
            const next = ids[(k + 1) % 6];
            adj[id].add(next);
            adj[next].add(id);
          });
          cells.push({ x: cx, y, ids });
        }
      }
      adj = adj.map((s) => [...s]);

      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, W, H);
      bctx.strokeStyle = theme.line;
      bctx.lineWidth = 1;
      bctx.beginPath();
      adj.forEach((list, a) => list.forEach((b) => {
        if (b > a) {
          bctx.moveTo(verts[a][0], verts[a][1]);
          bctx.lineTo(verts[b][0], verts[b][1]);
        }
      }));
      bctx.stroke();

      const target = Math.max(4, Math.min(14, Math.round((W * H) / 75000)));
      pulses = Array.from({ length: target }, newPulse);
      sparks = [];
      return true;
    }

    function newPulse() {
      const start = Math.floor(Math.random() * verts.length);
      return {
        trail: [start],
        to: pick(adj[start]),
        t: Math.random(),
        speed: 0.9 + Math.random() * 0.8, // aristas por segundo
        life: 8 + Math.floor(Math.random() * 10),
        color: pick(theme.pulse),
      };
    }

    function hexPath(c, ctx2, scale = 1) {
      ctx2.beginPath();
      c.ids.forEach((id, k) => {
        const [vx, vy] = verts[id];
        const x = c.x + (vx - c.x) * scale;
        const y = c.y + (vy - c.y) * scale;
        k ? ctx2.lineTo(x, y) : ctx2.moveTo(x, y);
      });
      ctx2.closePath();
    }

    function spawnSpark(now, cell) {
      sparks.push({
        cell: cell || pick(cells),
        born: now,
        dur: 2200 + Math.random() * 1800,
        rgb: pick(theme.cell),
      });
    }

    function draw(now, dt) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Celdas que se encienden (ideas)
      if (now > nextSpark && sparks.length < 10) {
        spawnSpark(now);
        nextSpark = now + 450 + Math.random() * 700;
      }
      sparks = sparks.filter((s) => now - s.born < s.dur);
      sparks.forEach((s) => {
        const p = (now - s.born) / s.dur;
        const a = Math.sin(p * Math.PI) * theme.cellAlpha;
        hexPath(s.cell, ctx, 0.92);
        ctx.fillStyle = `rgba(${s.rgb},${a.toFixed(3)})`;
        ctx.fill();
      });

      // Celdas cercanas al cursor (solo hero)
      if (pointer) {
        cells.forEach((c) => {
          const d = Math.hypot(c.x - pointer.x, c.y - pointer.y);
          if (d < 140) {
            hexPath(c, ctx, 0.92);
            ctx.fillStyle = `rgba(${theme.cell[0]},${((1 - d / 140) * theme.cellAlpha * 1.4).toFixed(3)})`;
            ctx.fill();
          }
        });
      }

      // Señales que recorren la malla (conexiones)
      ctx.lineCap = 'round';
      pulses.forEach((p, i) => {
        p.t += p.speed * dt;
        while (p.t >= 1) {
          p.t -= 1;
          const prev = p.trail[p.trail.length - 1];
          p.trail.push(p.to);
          if (p.trail.length > 7) p.trail.shift();
          const options = adj[p.to].filter((v) => v !== prev);
          p.to = pick(options.length ? options : adj[p.to]);
          if (--p.life <= 0) {
            // al terminar, la señal «enciende» una celda vecina
            const end = p.trail[p.trail.length - 1];
            const cell = cells.find((c) => c.ids.includes(end));
            if (cell && sparks.length < 9) spawnSpark(now, cell);
            pulses[i] = newPulse();
            return;
          }
        }
        const from = verts[p.trail[p.trail.length - 1]];
        const to = verts[p.to];
        const head = [from[0] + (to[0] - from[0]) * p.t, from[1] + (to[1] - from[1]) * p.t];
        const pts = p.trail.map((id) => verts[id]).concat([head]);

        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.8;
        for (let k = 1; k < pts.length; k++) {
          ctx.globalAlpha = (k / pts.length) * 0.85;
          ctx.beginPath();
          ctx.moveTo(pts[k - 1][0], pts[k - 1][1]);
          ctx.lineTo(pts[k][0], pts[k][1]);
          ctx.stroke();
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.18; // halo
        ctx.beginPath();
        ctx.arc(head[0], head[1], 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(head[0], head[1], 2.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawStatic() {
      const now = performance.now();
      sparks = [];
      for (let i = 0; i < 6; i++) sparks.push({ cell: pick(cells), born: now - 1100, dur: 2200, rgb: pick(theme.cell) });
      nextSpark = Infinity;
      pulses = [];
      draw(now, 0);
    }

    function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function reset() {
      if (!build()) return;
      reduceMotion ? drawStatic() : draw(performance.now(), 0);
    }

    reset();

    let resizeTimer = 0;
    new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(reset, 150);
    }).observe(canvas);

    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    }).observe(host);

    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    if (host.dataset.fieldPointer !== undefined && finePointer && !reduceMotion) {
      host.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      });
      host.addEventListener('pointerleave', () => (pointer = null));
    }
  });
})();
