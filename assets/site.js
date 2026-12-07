// Dendra site: theme, scroll fallbacks, and the sticky "how it works" stage.
(() => {
  const root = document.documentElement;
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const saved = store.get("theme");
  if (saved === "light") root.classList.remove("dark");
  document.getElementById("theme")?.addEventListener("click", () => {
    root.classList.toggle("dark");
    store.set("theme", root.classList.contains("dark") ? "dark" : "light");
  });

  const native = CSS.supports?.("(animation-timeline: view()) and (animation-range: 0% 100%)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!native && !reduce) {
    // fallback: reveal on enter, bars grow, progress bar, light parallax
    const els = document.querySelectorAll(".reveal");
    els.forEach(e => e.classList.add("js-reveal"));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
    els.forEach(e => io.observe(e));
    const bar = document.querySelector(".progress"), hero = document.querySelector(".hero-bg");
    addEventListener("scroll", () => {
      const y = scrollY, h = root.scrollHeight - innerHeight;
      bar?.style.setProperty("--p", h > 0 ? y / h : 0);
      if (hero && y < innerHeight) hero.style.transform = `translateY(${y * .3}px)`;
    }, { passive: true });
  }

  // ---- NPC calculator: min(characters that fit parked in RAM, characters the measured throughput can feed) ----
  const calc = document.getElementById("calc");
  if (calc) {
    const TPUT = 2.64e6, MB = 2, OS_GB = 16, RES = 4096, fmt = new Intl.NumberFormat(calc.dataset.lang);
    const $ = id => document.getElementById(id), why = $("c-why");
    const upd = () => {
      const ram = +$("c-ram").value, share = +$("c-share").value / 100, rate = +$("c-rate").value;
      $("v-ram").textContent = ram + " GB"; $("v-share").textContent = Math.round(share * 100) + "%"; $("v-rate").textContent = rate;
      const byRam = RES + Math.floor((ram - OS_GB) * 1024 / MB), byCpu = Math.floor(TPUT / (share * rate));
      const n = Math.min(byRam, byCpu);
      $("c-out").textContent = "~" + fmt.format(Math.round(n / 100) * 100);
      why.textContent = byRam <= byCpu ? why.dataset.ram : why.dataset.cpu;
    };
    ["c-ram", "c-share", "c-rate"].forEach(id => $(id).addEventListener("input", upd)); upd();
  }

  // ---- stage: one SVG redrawn per step ----
  const svg = document.getElementById("stage");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, at, parent) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); parent.appendChild(n); return n; };
  const cells = svg.querySelector("#cells"), rooms = svg.querySelector("#rooms"), layer = svg.querySelector("#layer"), label = svg.querySelector("#stage-label");
  const A = "#f5a54a", T = "#6fe3d2", DIM = "rgba(148,163,184,.25)";
  const N = 12, dots = [];
  for (let i = 0; i < N * N; i++) dots.push(el("circle", { cx: 50 + (i % N) * 27.3, cy: 40 + Math.floor(i / N) * 27.3, r: 6, fill: DIM }, cells));
  const lit = [17, 30, 52, 67, 88, 101, 115, 130];
  const roomEls = [0, 1, 2, 3].map(j => {
    const x = 40 + (j % 2) * 170, y = 50 + Math.floor(j / 2) * 160, g = el("g", {}, rooms);
    el("rect", { x, y, width: 150, height: 140, rx: 14, fill: "none", stroke: DIM, "stroke-width": 2 }, g);
    const b = el("rect", { x: x + 20, y: y + 110, width: 0, height: 10, rx: 5, fill: A }, g);
    return { g, b, box: g.firstChild };
  });
  const nodes = [];
  for (let i = 0; i < 24; i++) nodes.push(el("circle", { cx: 200, cy: 200, r: 9, fill: DIM, opacity: 0 }, layer));
  const thr = el("line", { x1: 30, x2: 370, y1: 150, y2: 150, stroke: A, "stroke-dasharray": "6 6", opacity: 0 }, layer);

  const L = JSON.parse(svg.closest("section").dataset.stage || "{}");
  const scenes = {
    day() { show(1, 0, 0); dots.forEach((d, i) => d.setAttribute("fill", lit.includes(i) ? A : DIM)); label.textContent = L.day || ""; },
    night() { show(1, 0, 0); dots.forEach((d, i) => d.setAttribute("fill", lit.includes(i) ? "rgba(245,165,74,.25)" : (i % 5 === 0 ? T : DIM))); label.textContent = L.night || ""; },
    corners() { show(0, 1, 0); [.8, .25, .7, .9].forEach((s, j) => { roomEls[j].b.setAttribute("width", 110 * s); roomEls[j].b.setAttribute("fill", j === 1 ? T : A); roomEls[j].box.setAttribute("stroke", j === 1 ? T : DIM); }); label.textContent = L.corners || ""; },
    grow() { show(0, 0, 1); thr.setAttribute("opacity", 0); nodes.forEach((n, i) => { const k = i < 16, a = (i % 8) / 8 * Math.PI * 2, r = i < 8 ? 70 : 140; n.setAttribute("cx", 200 + Math.cos(a) * r); n.setAttribute("cy", 190 + Math.sin(a) * r); n.setAttribute("opacity", k ? 1 : 0); n.setAttribute("fill", i < 8 ? T : A); }); label.textContent = L.grow || ""; },
    sparse() { show(0, 0, 1); thr.setAttribute("opacity", 1); nodes.forEach((n, i) => { const h = [60, 220, 240, 110, 260, 230, 90, 250, 210, 270, 130, 240][i % 12]; n.setAttribute("cx", 45 + (i % 12) * 28); n.setAttribute("cy", i < 12 ? h : h + 40); n.setAttribute("opacity", i < 12 ? 1 : 0); n.setAttribute("fill", h < 150 ? A : DIM); }); label.textContent = L.sparse || ""; },
    many() { show(0, 0, 1); thr.setAttribute("opacity", 0); nodes.forEach((n, i) => { const a = i / 24 * Math.PI * 2; n.setAttribute("cx", 200 + Math.cos(a) * 150); n.setAttribute("cy", 190 + Math.sin(a) * 150); n.setAttribute("opacity", 1); n.setAttribute("fill", i % 4 === 0 ? T : DIM); }); label.textContent = L.many || ""; },
  };
  function show(c, r, l) { cells.setAttribute("opacity", c); rooms.setAttribute("opacity", r); layer.setAttribute("opacity", l); }
  [cells, rooms, layer, ...dots, ...nodes].forEach(n => n.style.transition = "all .6s ease");

  const steps = document.querySelectorAll(".step");
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    steps.forEach(s => s.classList.toggle("on", s === e.target));
    scenes[e.target.dataset.step]?.();
  }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(s => so.observe(s));
  scenes.day();
})();
