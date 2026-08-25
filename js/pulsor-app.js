/* =========================================================
   PROTOTIPO — Figma embebido
   ========================================================= */

(function () {

  const frame = document.getElementById("figmaFrame");
  const loading = document.getElementById("figmaLoading");

  if (!frame || !loading) return;

  frame.addEventListener("load", () => {
    loading.classList.add("is-hidden");
  });

  // red de seguridad: si por lo que sea el evento "load" no llega
  // (bloqueo del prototipo, red lenta, etc.), no dejamos el loader
  // pegado para siempre.
  setTimeout(() => {
    loading.classList.add("is-hidden");
  }, 6000);

})();