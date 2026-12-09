(() => {
  const M = window.CONFIG.musica;
  const $ = (s) => document.querySelector(s);
  const audio = $("#audio"), player = $("#player"), tocar = $("#tocar"),
        progresso = $("#progresso"), volume = $("#volume"), artista = $("#artista");

  audio.src = M.arquivo;
  audio.loop = true;
  audio.volume = volume.value = M.volumeInicial;

  // iPhone/iPad não permitem que a página mude o volume
  if (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    $(".volume").hidden = true;
    $(".nota-ios").hidden = false;
  }

  const tempo = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const indisponivel = () => { artista.textContent = "Música ainda não adicionada"; };
  const estado = () => {
    player.classList.toggle("tocando", !audio.paused);
    tocar.setAttribute("aria-label", audio.paused ? "Tocar música" : "Pausar música");
  };

  tocar.onclick = () => {
    if (!audio.paused) return audio.pause();
    if (audio.error) audio.load(); // tenta de novo
    audio.play().catch(indisponivel);
  };
  ["play", "pause"].forEach((e) => audio.addEventListener(e, estado));
  audio.addEventListener("error", () => { estado(); indisponivel(); });
  audio.addEventListener("loadedmetadata", () => {
    artista.textContent = M.artista;
    $("#total").textContent = tempo(audio.duration);
    progresso.disabled = false;
  });
  audio.addEventListener("timeupdate", () => {
    $("#atual").textContent = tempo(audio.currentTime);
    if (audio.duration) progresso.value = (audio.currentTime / audio.duration) * 1000;
  });
  progresso.oninput = () => { if (audio.duration) audio.currentTime = (progresso.value / 1000) * audio.duration; };
  volume.oninput = () => { audio.volume = volume.value; };

  $("#expandir").onclick = (e) => {
    const painel = $("#painel");
    painel.hidden = !painel.hidden;
    e.currentTarget.setAttribute("aria-expanded", !painel.hidden);
  };
})();
