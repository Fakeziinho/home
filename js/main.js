(() => {
  const C = window.CONFIG;
  const $ = (s) => document.querySelector(s);
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // textos vindos do config.js
  document.querySelectorAll("[data-texto]").forEach((el) => {
    el.textContent = el.dataset.texto.split(".").reduce((o, k) => o?.[k], C) ?? "";
  });
  $("#foto-intro").src = C.introducao.foto;
  $("#foto-intro").alt = C.introducao.alt;
  $("#foto-final").src = C.declaracao.foto;
  $("#foto-final").alt = C.introducao.alt;
  $("#recado").hidden = !C.mensagemDela.trecho.trim();

  const nome = $("#nome");
  nome.setAttribute("aria-label", C.nome);
  [...C.nome].forEach((letra, i) => {
    const s = document.createElement("span");
    s.textContent = letra;
    s.setAttribute("aria-hidden", "true");
    s.style.transitionDelay = `${0.4 + i * 0.09}s`;
    nome.append(s);
  });

  C.carta.paragrafos.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    $("#paragrafos").append(p);
  });

  const ampliada = $("#ampliada");
  C.galeria.fotos.forEach((f) => {
    const fig = document.createElement("figure");
    fig.className = `foto ${f.formato} revelar`;
    const botao = document.createElement("button");
    botao.type = "button";
    const img = new Image();
    img.src = f.arquivo; img.alt = f.alt || f.legenda; img.loading = "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = f.legenda;
    botao.append(img);
    fig.append(botao, cap);
    botao.onclick = () => {
      ampliada.querySelector("img").src = f.arquivo;
      ampliada.querySelector("img").alt = img.alt;
      ampliada.querySelector("figcaption").textContent = f.legenda;
      ampliada.showModal();
    };
    $(f.formato === "filme" ? "#filme" : "#mural").append(fig);
  });
  $("#filme").hidden = !$("#filme").children.length;
  ampliada.addEventListener("click", (e) => { if (e.target === ampliada) ampliada.close(); });

  desenharRosa($(".rosa"));

  // sons sintetizados: papel e três notas suaves (sem arquivos)
  function somDeAbertura() {
    if (!C.sonsDoEnvelope) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const ruido = ctx.createBuffer(1, ctx.sampleRate * 0.7, ctx.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / d.length) * (Math.random() > 0.6 ? 1 : 0.25);
    const fonte = ctx.createBufferSource(), filtro = ctx.createBiquadFilter(), g = ctx.createGain();
    fonte.buffer = ruido; filtro.type = "bandpass"; filtro.frequency.value = 2600; g.gain.value = 0.12;
    fonte.connect(filtro).connect(g).connect(ctx.destination);
    fonte.start(ctx.currentTime + 0.2);
    [523.25, 659.25, 783.99].forEach((hz, i) => {
      const o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime + 1.1 + i * 0.18;
      o.frequency.value = hz;
      v.gain.setValueAtTime(0, t);
      v.gain.linearRampToValueAtTime(0.05, t + 0.03);
      v.gain.exponentialRampToValueAtTime(0.001, t + 1.6);
      o.connect(v).connect(ctx.destination);
      o.start(t); o.stop(t + 1.7);
    });
    setTimeout(() => ctx.close(), 3600);
  }

  let observador;
  function mostrarHistoria() {
    $("#abertura").hidden = true;
    $("#historia").hidden = false;
    $("#player").hidden = false;
    document.body.classList.remove("fechado");
    scrollTo(0, 0);
    nome.focus({ preventScroll: true });
    requestAnimationFrame(() => requestAnimationFrame(() => nome.classList.add("escrito")));
    observador = new IntersectionObserver((itens) => itens.forEach((i) => {
      if (i.isIntersecting) { i.target.classList.add("visivel"); observador.unobserve(i.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));
  }

  const envelope = $("#envelope");
  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("abrindo")) return;
    somDeAbertura();
    envelope.classList.add("abrindo");
    $("#abertura").classList.add("saindo");
    if (calmo) return mostrarHistoria();
    setTimeout(() => $("#luz").classList.add("acesa"), 2300);
    setTimeout(() => { mostrarHistoria(); $("#luz").classList.remove("acesa"); }, 3300);
  });

  $("#reabrir").onclick = () => {
    observador?.disconnect();
    document.querySelectorAll(".visivel, .escrito").forEach((el) => el.classList.remove("visivel", "escrito"));
    $("#historia").hidden = true;
    envelope.classList.remove("abrindo");
    $("#abertura").classList.remove("saindo");
    $("#abertura").hidden = false;
    document.body.classList.add("fechado");
    scrollTo(0, 0);
    envelope.focus();
  };

  // rosa desenhada: pétalas em camadas, haste e folhas
  function desenharRosa(svg) {
    const traco = (d, cor, fill = "none", w = 1.4) =>
      `<path d="${d}" stroke="${cor}" stroke-width="${w}" fill="${fill}"/>`;
    const r = "#7d1b2c", v = "#5d6447";
    svg.innerHTML =
      traco("M60 78C62 104 54 132 46 164", v, "none", 2) +
      traco("M57 112C72 92 92 94 104 100C94 116 74 120 57 112ZM57 112C72 108 86 104 96 101", v, "#5d644730") +
      traco("M53 134C40 118 24 118 12 124C22 140 40 142 53 134ZM53 134C40 132 28 128 19 125", v, "#5d644730") +
      traco("M26 38C18 62 36 80 60 80C86 80 102 60 94 36C86 50 76 54 60 54C44 54 32 50 26 38Z", r, "#9b2c3f40") +
      traco("M26 38C30 18 44 12 54 16C62 6 84 12 86 22C96 24 98 32 94 36C88 52 74 58 60 56C42 56 28 50 26 38Z", r, "#9b2c3f30") +
      traco("M36 36C38 22 54 20 62 24C74 20 86 30 82 38C76 50 46 50 36 36ZM46 34C48 26 66 26 70 34C68 42 54 44 52 36C54 31 63 31 62 36M36 36C46 46 66 50 82 38M30 56C40 70 54 74 66 72M92 48C88 64 78 72 68 76", r) +
      traco("M42 76C46 84 54 86 60 80C66 88 76 86 80 74C70 80 66 78 60 80C52 78 48 80 42 76Z", v, "#5d644750");
  }

  // poeira dourada e algumas florzinhas, discretas
  if (!calmo) {
    const tela = $("#poeira"), x = tela.getContext("2d");
    let w, h;
    const medir = () => { w = tela.width = innerWidth; h = tela.height = innerHeight; };
    medir(); addEventListener("resize", medir);
    const pontos = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.00025 + 0.00008, f: Math.random() * 6 }));
    (function quadro(t) {
      x.clearRect(0, 0, w, h);
      pontos.forEach((p) => {
        p.y -= p.v; if (p.y < -0.02) p.y = 1.02;
        x.globalAlpha = 0.25 + 0.3 * Math.sin(t / 900 + p.f) ** 2;
        x.fillStyle = "#e3c286";
        x.beginPath(); x.arc(p.x * w + Math.sin(t / 2400 + p.f) * 12, p.y * h, p.r, 0, 7); x.fill();
      });
      requestAnimationFrame(quadro);
    })(0);
  }
})();
