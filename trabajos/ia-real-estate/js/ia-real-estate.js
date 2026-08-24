/* =========================================================
   REEL — mockup mobile estilo Instagram
   ========================================================= */

(function () {

  const screen = document.getElementById("reelScreen");
  const video = document.getElementById("videoPlayer");
  const tapLayer = document.getElementById("reelTapLayer");
  const centerIcon = document.getElementById("reelCenterIcon");
  const progressFill = document.getElementById("reelProgressFill");

  const muteBtn = document.getElementById("reelMute");
  const likeBtn = document.getElementById("reelLike");
  const likeCount = document.getElementById("reelLikeCount");
  const saveBtn = document.getElementById("reelSave");
  const followBtn = document.getElementById("reelFollow");

  if (!screen || !video) return;

  const iconVolOn = muteBtn.querySelector(".icon-vol-on");
  const iconVolOff = muteBtn.querySelector(".icon-vol-off");

  let centerIconTimeout = null;

  /* =========================================================
     PLAY / PAUSE (tocando en cualquier parte del video)
     ========================================================= */

  function togglePlay() {
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  function flashCenterIcon(kind) {
    centerIcon.querySelector(".icon-play").hidden = kind !== "play";
    centerIcon.querySelector(".icon-pause").hidden = kind !== "pause";

    centerIcon.classList.add("show");

    clearTimeout(centerIconTimeout);
    centerIconTimeout = setTimeout(() => {
      centerIcon.classList.remove("show");
    }, 550);
  }

  tapLayer.addEventListener("click", togglePlay);

  video.addEventListener("play", () => {
    screen.classList.add("is-playing");
    flashCenterIcon("play");
  });

  video.addEventListener("pause", () => {
    screen.classList.remove("is-playing");
    flashCenterIcon("pause");
  });

  // arranca en pausa: el usuario decide cuándo darle play (como al scrollear a un reel)
  video.pause();

  /* =========================================================
     BARRA DE PROGRESO (arriba)
     ========================================================= */

  video.addEventListener("timeupdate", () => {
    if (!video.duration) return;
    const pct = (video.currentTime / video.duration) * 100;
    progressFill.style.width = pct + "%";
  });

  /* =========================================================
     MUTE / UNMUTE
     ========================================================= */

  function updateMuteIcon() {
    iconVolOn.hidden = video.muted;
    iconVolOff.hidden = !video.muted;
  }

  muteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    video.muted = !video.muted;
    updateMuteIcon();
  });

  updateMuteIcon();

  /* =========================================================
     LIKE
     ========================================================= */

  let liked = false;
  const baseLikes = 1248;

  likeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    liked = !liked;
    likeBtn.classList.toggle("liked", liked);
    const total = baseLikes + (liked ? 1 : 0);
    likeCount.textContent = total.toLocaleString("es-AR");
  });

  /* =========================================================
     GUARDAR
     ========================================================= */

  saveBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    saveBtn.classList.toggle("saved");
  });

  /* =========================================================
     SEGUIR
     ========================================================= */

  followBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const following = followBtn.classList.toggle("following");
    followBtn.textContent = following ? "Siguiendo" : "Seguir";
  });

})();