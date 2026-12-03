/* Pop-up do giveaway: na página inicial abre sempre, depois de a intro (VHS ou spray) acabar.
   Nas outras páginas abre 1,2 s depois, uma vez por visita (sessão do browser). */
(function () {
  const d = document.getElementById("giveaway");
  if (!d || typeof d.showModal !== "function") return;
  const CHAVE = "csp-giveaway-gta6-visto";
  let visto = false;
  try { visto = sessionStorage.getItem(CHAVE) === "1"; } catch (e) {}
  const marcar = () => { try { sessionStorage.setItem(CHAVE, "1"); } catch (e) {} };
  d.querySelector(".gw-fechar").addEventListener("click", () => d.close());
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); /* clicar fora fecha */
  d.addEventListener("close", marcar);
  d.querySelectorAll("a").forEach((a) => a.addEventListener("click", marcar));
  const inicio = !!document.getElementById("vhs") || !!document.querySelector(".spray-video");
  if (visto && !inicio) return;

  const b = document.body;
  const emIntro = () => b.classList.contains("com-intro") || b.classList.contains("tv-liga");
  const abrir = () => { if (!d.open) d.showModal(); };
  setTimeout(() => {
    if (!emIntro()) return abrir();
    const obs = new MutationObserver(() => {
      if (emIntro()) return;
      obs.disconnect();
      setTimeout(abrir, 900); /* deixa o site "ligar" antes de mostrar */
    });
    obs.observe(b, { attributes: true, attributeFilter: ["class"] });
  }, 1200);
})();
