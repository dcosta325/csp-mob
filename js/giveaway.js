/* Pop-up do giveaway: abre uma vez por visita (sessão do browser), 1,2 s depois de a página carregar. */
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
  if (!visto) setTimeout(() => { if (!d.open) d.showModal(); }, 1200);
})();
