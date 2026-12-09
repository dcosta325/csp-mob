/* Neve a cair, constante, de 1 de dezembro a 6 de janeiro (hora de Portugal).
   Desenhada num canvas por cima do site, sem bloquear cliques. Para tirar: NEVE = False em ferramentas/paginas.py. */
(function () {
  const [, mes, dia] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date()).split("-").map(Number);
  if (!(mes === 12 || (mes === 1 && dia <= 6))) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const c = document.createElement("canvas");
  c.className = "neve";
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40";
  document.body.append(c);
  const ctx = c.getContext("2d");
  let w, h, dpr, flocos = [];

  function novo(topo) {
    const r = Math.random() * 2.4 + 0.8;
    return {
      x: Math.random() * w, y: topo ? -r * 2 : Math.random() * h, r,
      vy: r * 0.35 + Math.random() * 0.4, fase: Math.random() * Math.PI * 2,
      oscila: Math.random() * 0.6 + 0.2, a: Math.random() * 0.5 + 0.45,
    };
  }
  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const quantos = Math.round(Math.min(140, (w * h) / 9000));
    while (flocos.length < quantos) flocos.push(novo(false));
    flocos.length = quantos;
  }
  medir();
  addEventListener("resize", medir);

  let antes = performance.now();
  function passo(agora) {
    const dt = Math.min((agora - antes) / 16.7, 3);
    antes = agora;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    for (const f of flocos) {
      f.fase += 0.012 * dt;
      f.y += f.vy * dt;
      f.x += Math.sin(f.fase) * f.oscila * 0.5 * dt;
      if (f.y > h + 5) Object.assign(f, novo(true));
      if (f.x > w + 5) f.x = -5; else if (f.x < -5) f.x = w + 5;
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
})();
