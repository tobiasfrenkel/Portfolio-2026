/* =========================================================
   VIDEO — reproductor propio
   Play / Pause / Volumen / Velocidad / Fullscreen
   ========================================================= */

(function () {

  const frame = document.getElementById("videoFrame");
  const video = document.getElementById("videoPlayer");

  const bigPlay = document.getElementById("videoBigPlay");

  const vcPlay = document.getElementById("vcPlay");
  const vcSkip = document.getElementById("vcSkip");
  const vcTime = document.getElementById("vcTime");

  const vcProgress = document.getElementById("vcProgress");
  const vcFill = document.getElementById("vcProgressFill");
  const vcHandle = document.getElementById("vcProgressHandle");

  const vcMute = document.getElementById("vcMute");
  const vcSpeed = document.getElementById("vcSpeed");
  const vcFullscreen = document.getElementById("vcFullscreen");

  if (!frame || !video) return;

  /* ---------- ICONOS ---------- */

  const iconPlay = vcPlay.querySelector(".icon-play");
  const iconPause = vcPlay.querySelector(".icon-pause");

  const iconVolOn = vcMute.querySelector(".icon-vol-on");
  const iconVolOff = vcMute.querySelector(".icon-vol-off");

  const iconExpand = vcFullscreen.querySelector(".icon-expand");
  const iconCompress = vcFullscreen.querySelector(".icon-compress");


  /* =========================================================
     PLAY / PAUSE
     ========================================================= */

  function updatePlayIcon() {

    if (video.paused) {

      iconPlay.hidden = false;
      iconPause.hidden = true;

      frame.classList.remove("is-playing");

    } else {

      iconPlay.hidden = true;
      iconPause.hidden = false;

      frame.classList.add("is-playing");
    }
  }


  function togglePlay() {

    if (video.paused) {

      video.play().catch(() => {});

    } else {

      video.pause();

    }
  }


  bigPlay.addEventListener("click", togglePlay);

  vcPlay.addEventListener("click", function (e) {
    e.stopPropagation();
    togglePlay();
  });


  video.addEventListener("click", togglePlay);


  video.addEventListener("play", updatePlayIcon);
  video.addEventListener("pause", updatePlayIcon);
  video.addEventListener("ended", updatePlayIcon);


  /* Estado inicial */

  updatePlayIcon();


  /* =========================================================
     ADELANTAR 10 SEGUNDOS
     ========================================================= */

  vcSkip.addEventListener("click", function (e) {

    e.stopPropagation();

    if (video.duration) {

      video.currentTime = Math.min(
        video.currentTime + 10,
        video.duration
      );

    }

  });


  /* =========================================================
     TIEMPO
     ========================================================= */

  function formatTime(seconds) {

    if (!isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");

    return `${minutes}:${secs}`;

  }


  video.addEventListener("loadedmetadata", function () {

    vcTime.textContent =
      `${formatTime(0)} / ${formatTime(video.duration)}`;

  });


  video.addEventListener("timeupdate", function () {

    if (!video.duration) return;

    const percentage =
      (video.currentTime / video.duration) * 100;

    vcFill.style.width = percentage + "%";

    vcHandle.style.left = percentage + "%";

    vcProgress.setAttribute(
      "aria-valuenow",
      Math.round(percentage)
    );

    vcTime.textContent =
      `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;

  });


  /* =========================================================
     BARRA DE PROGRESO
     ========================================================= */

  let dragging = false;


  function seekFromPosition(clientX) {

    const rect = vcProgress.getBoundingClientRect();

    const ratio = Math.min(
      Math.max(
        (clientX - rect.left) / rect.width,
        0
      ),
      1
    );

    if (video.duration) {

      video.currentTime =
        ratio * video.duration;

    }

  }


  vcProgress.addEventListener("pointerdown", function (e) {

    dragging = true;

    vcProgress.setPointerCapture(e.pointerId);

    seekFromPosition(e.clientX);

  });


  vcProgress.addEventListener("pointermove", function (e) {

    if (dragging) {

      seekFromPosition(e.clientX);

    }

  });


  vcProgress.addEventListener("pointerup", function () {

    dragging = false;

  });


  vcProgress.addEventListener("pointercancel", function () {

    dragging = false;

  });


  vcProgress.addEventListener("keydown", function (e) {

    if (e.key === "ArrowRight") {

      video.currentTime =
        Math.min(
          video.currentTime + 5,
          video.duration || 0
        );

    }

    if (e.key === "ArrowLeft") {

      video.currentTime =
        Math.max(
          video.currentTime - 5,
          0
        );

    }

  });


  /* =========================================================
     VOLUMEN
     ========================================================= */

  function updateVolumeIcon() {

    if (video.muted || video.volume === 0) {

      iconVolOn.hidden = true;
      iconVolOff.hidden = false;

    } else {

      iconVolOn.hidden = false;
      iconVolOff.hidden = true;

    }

  }


  vcMute.addEventListener("click", function (e) {

    e.stopPropagation();

    video.muted = !video.muted;

    updateVolumeIcon();

  });


  video.addEventListener("volumechange", updateVolumeIcon);

  updateVolumeIcon();


  /* =========================================================
     VELOCIDAD
     ========================================================= */

  const speeds = [1, 1.25, 1.5, 2, 0.5];

  let speedIndex = 0;


  vcSpeed.addEventListener("click", function (e) {

    e.stopPropagation();

    speedIndex =
      (speedIndex + 1) % speeds.length;

    const speed = speeds[speedIndex];

    video.playbackRate = speed;

    vcSpeed.textContent = speed + "x";

  });


  /* =========================================================
     PANTALLA COMPLETA
     ========================================================= */

  function isFullscreen() {

    return (
      document.fullscreenElement === frame ||
      document.webkitFullscreenElement === frame
    );

  }


  function updateFullscreenIcon() {

    if (isFullscreen()) {

      iconExpand.hidden = true;
      iconCompress.hidden = false;

    } else {

      iconExpand.hidden = false;
      iconCompress.hidden = true;

    }

  }


  vcFullscreen.addEventListener("click", function (e) {

    e.stopPropagation();

    if (!isFullscreen()) {

      if (frame.requestFullscreen) {

        frame.requestFullscreen();

      } else if (frame.webkitRequestFullscreen) {

        frame.webkitRequestFullscreen();

      }

    } else {

      if (document.exitFullscreen) {

        document.exitFullscreen();

      } else if (document.webkitExitFullscreen) {

        document.webkitExitFullscreen();

      }

    }

  });


  document.addEventListener(
    "fullscreenchange",
    updateFullscreenIcon
  );

  document.addEventListener(
    "webkitfullscreenchange",
    updateFullscreenIcon
  );


  updateFullscreenIcon();


  /* =========================================================
     TECLADO
     ========================================================= */

  frame.setAttribute("tabindex", "0");

  frame.addEventListener("keydown", function (e) {

    if (e.code === "Space") {

      e.preventDefault();

      togglePlay();

    }

    if (e.key === "f" || e.key === "F") {

      vcFullscreen.click();

    }

  });

})();