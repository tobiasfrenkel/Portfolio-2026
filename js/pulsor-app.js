(function () {

  const frame = document.getElementById("figmaFrame");
  const loading = document.getElementById("figmaLoading");

  if (!frame || !loading) return;

  frame.addEventListener("load", () => {
    loading.classList.add("is-hidden");
  });

})();