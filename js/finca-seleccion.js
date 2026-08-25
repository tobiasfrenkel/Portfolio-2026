/* =========================================================
   PACKAGING — 3D + CAMBIO DE SABOR
   ========================================================= */

(function () {

  /* =======================================================
     ELEMENTOS
     ======================================================= */

  const viewer = document.getElementById("pkgViewer");
  const stage = document.getElementById("pkgStage");
  const cube = document.getElementById("pkgCube");

  const prevButton = document.getElementById("pkgPrev");
  const nextButton = document.getElementById("pkgNext");

  const title = document.getElementById("pkgTitle");
  const counter = document.getElementById("pkgCounter");

  const dotsContainer = document.getElementById("pkgDots");


  /* =======================================================
     SEGURIDAD
     ======================================================= */

  if (
    !viewer ||
    !stage ||
    !cube
  ) {
    return;
  }


  /* =======================================================
     SABORES
     ======================================================= */

  const flavors = [

    {
      name: "Cordero al Malbec",

      front:
        "assets/cordero-al-malbec-frente.jpg",

      back:
        "assets/cordero-al-malbec-atras.jpg",

      right:
        "assets/cordero-al-malbec-lateral-der.png",

      left:
        "assets/cordero-al-malbec-lateral-izq.jpg",

      top:
        "assets/cordero-al-malbec-arriba.jpg",

      bottom:
        "assets/cordero-al-malbec-abajo.jpg"
    },


    {
      name: "Calabaza Asada & Queso Azul",

      front:
        "assets/calabaza-asada-y-queso-azul-frente.jpg",

      back:
        "assets/calabaza-asada-y-queso-azul-atras.jpg",

      right:
        "assets/calabaza-asada-y-queso-azul-lateral-derecha.jpg",

      left:
        "assets/calabaza-asada-y-queso-azul-lateral-izquierda.jpg",

      top:
        "assets/calabaza-asada-y-queso-azul-arriba.jpg",

      bottom:
        "assets/calabaza-asada-y-queso-azul-abajo.jpg"
    },


    {
      name: "Salmón Rosado",

      front:
        "assets/salmon-rosado-frente.jpg",

      back:
        "assets/salmon-rosado-atras.jpg",

      right:
        "assets/salmon-rosado-lateral-derecha.jpg",

      left:
        "assets/salmon-rosado-lateral-izquierda.jpg",

      top:
        "assets/salmon-rosado-arriba.jpg",

      bottom:
        "assets/salmon-rosado-abajo.jpg"
    }

  ];


  /* =======================================================
     CARAS DEL CUBO
     ======================================================= */

  const faces = {

    front:
      document.getElementById("faceFront"),

    back:
      document.getElementById("faceBack"),

    right:
      document.getElementById("faceRight"),

    left:
      document.getElementById("faceLeft"),

    top:
      document.getElementById("faceTop"),

    bottom:
      document.getElementById("faceBottom")

  };


  /* =======================================================
     ESTADO
     ======================================================= */

  let currentFlavor = 0;

  let rotY = -28;
  let rotX = -8;

  let dragging = false;

  let lastX = 0;
  let lastY = 0;

  const MIN_X = -65;
  const MAX_X = 65;


  /* =======================================================
     UTILIDAD
     ======================================================= */

  function clamp(
    value,
    min,
    max
  ) {

    return Math.min(
      Math.max(value, min),
      max
    );

  }


  /* =======================================================
     APLICAR ROTACIÓN
     ======================================================= */

  function applyTransform() {

    cube.style.transform = `
      rotateX(${rotX}deg)
      rotateY(${rotY}deg)
    `;

  }


  /* =======================================================
     ACTUALIZAR TEXTO
     ======================================================= */

  function updateFlavorInfo(flavor) {

    if (title) {

      title.textContent =
        flavor.name;

    }


    if (counter) {

      counter.textContent =
        `${String(currentFlavor + 1).padStart(2, "0")} / ${String(flavors.length).padStart(2, "0")}`;

    }

  }


  /* =======================================================
     ACTUALIZAR DOTS
     ======================================================= */

  function updateDots() {

    if (!dotsContainer) {
      return;
    }

    const dots =
      dotsContainer.querySelectorAll(".pkg-dot");


    dots.forEach(
      (dot, index) => {

        dot.classList.toggle(
          "active",
          index === currentFlavor
        );

      }
    );

  }


  /* =======================================================
     CARGAR SABOR
     ======================================================= */

  function loadFlavor(index) {

    currentFlavor =
      (
        index +
        flavors.length
      ) %
      flavors.length;


    const flavor =
      flavors[currentFlavor];


    /* -----------------------------------------------------
       ACTUALIZAR LAS 6 CARAS
       ----------------------------------------------------- */

    if (faces.front) {

      faces.front.src =
        flavor.front;

      faces.front.alt =
        `Packaging ${flavor.name} — frente`;

    }


    if (faces.back) {

      faces.back.src =
        flavor.back;

      faces.back.alt =
        `Packaging ${flavor.name} — atrás`;

    }


    if (faces.right) {

      faces.right.src =
        flavor.right;

      faces.right.alt =
        `Packaging ${flavor.name} — lateral derecho`;

    }


    if (faces.left) {

      faces.left.src =
        flavor.left;

      faces.left.alt =
        `Packaging ${flavor.name} — lateral izquierdo`;

    }


    if (faces.top) {

      faces.top.src =
        flavor.top;

      faces.top.alt =
        `Packaging ${flavor.name} — parte superior`;

    }


    if (faces.bottom) {

      faces.bottom.src =
        flavor.bottom;

      faces.bottom.alt =
        `Packaging ${flavor.name} — parte inferior`;

    }


    /* -----------------------------------------------------
       ACTUALIZAR INFORMACIÓN
       ----------------------------------------------------- */

    updateFlavorInfo(flavor);

    updateDots();


    /* -----------------------------------------------------
       ANIMACIÓN DE CAMBIO
       ----------------------------------------------------- */

    cube.classList.remove(
      "is-changing"
    );


    /*
      Forzamos reflow para que
      la animación vuelva a ejecutarse.
    */

    void cube.offsetWidth;


    cube.classList.add(
      "is-changing"
    );


    setTimeout(() => {

      cube.classList.remove(
        "is-changing"
      );

    }, 750);

  }


  /* =======================================================
     PRECARGAR IMÁGENES
     ======================================================= */

  function preloadImages() {

    flavors.forEach(
      (flavor) => {

        Object.values(flavor).forEach(
          (value) => {

            if (
              typeof value === "string" &&
              value.includes("assets/")
            ) {

              const image =
                new Image();

              image.src =
                value;

            }

          }
        );

      }
    );

  }


  /* =======================================================
     CREAR DOTS
     ======================================================= */

  function createDots() {

    if (!dotsContainer) {
      return;
    }


    dotsContainer.innerHTML = "";


    flavors.forEach(
      (flavor, index) => {

        const dot =
          document.createElement("button");


        dot.type =
          "button";


        dot.className =
          "pkg-dot";


        dot.setAttribute(
          "aria-label",
          `Mostrar ${flavor.name}`
        );


        dot.addEventListener(
          "click",
          (event) => {

            /*
              Evitamos que el click
              continúe hacia el stage.
            */

            event.stopPropagation();


            loadFlavor(index);

          }
        );


        dotsContainer.appendChild(
          dot
        );

      }
    );

  }


  /* =======================================================
     SIGUIENTE SABOR
     ======================================================= */

  if (nextButton) {

    nextButton.addEventListener(
      "click",
      (event) => {

        event.preventDefault();

        event.stopPropagation();


        loadFlavor(
          currentFlavor + 1
        );

      }
    );

  }


  /* =======================================================
     SABOR ANTERIOR
     ======================================================= */

  if (prevButton) {

    prevButton.addEventListener(
      "click",
      (event) => {

        event.preventDefault();

        event.stopPropagation();


        loadFlavor(
          currentFlavor - 1
        );

      }
    );

  }


  /* =======================================================
     TECLADO
     ======================================================= */

  viewer.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "ArrowRight"
      ) {

        event.preventDefault();

        loadFlavor(
          currentFlavor + 1
        );

      }


      if (
        event.key === "ArrowLeft"
      ) {

        event.preventDefault();

        loadFlavor(
          currentFlavor - 1
        );

      }

    }
  );


  /* =======================================================
     DRAG — INICIO
     ======================================================= */

  stage.addEventListener(
    "pointerdown",
    (event) => {

      /*
        Si se hizo click sobre controles,
        no iniciamos el drag.
      */

      if (
        event.target.closest("#pkgPrev") ||
        event.target.closest("#pkgNext") ||
        event.target.closest(".pkg-dot")
      ) {

        return;

      }


      dragging = true;


      lastX =
        event.clientX;

      lastY =
        event.clientY;


      stage.setPointerCapture(
        event.pointerId
      );


      stage.classList.add(
        "is-dragging"
      );

    }
  );


  /* =======================================================
     DRAG — MOVIMIENTO
     ======================================================= */

  stage.addEventListener(
    "pointermove",
    (event) => {

      if (!dragging) {
        return;
      }


      const dx =
        event.clientX -
        lastX;


      const dy =
        event.clientY -
        lastY;


      /*
        Movimiento horizontal
        = rotación Y
      */

      rotY +=
        dx * 0.4;


      /*
        Movimiento vertical
        = rotación X
      */

      rotX =
        clamp(
          rotX -
          dy * 0.3,

          MIN_X,
          MAX_X
        );


      lastX =
        event.clientX;


      lastY =
        event.clientY;


      applyTransform();

    }
  );


  /* =======================================================
     TERMINAR DRAG
     ======================================================= */

  function endDrag(event) {

    if (!dragging) {
      return;
    }


    dragging = false;


    stage.classList.remove(
      "is-dragging"
    );


    /*
      Liberamos el pointer
      cuando corresponde.
    */

    if (
      event &&
      stage.hasPointerCapture &&
      stage.hasPointerCapture(
        event.pointerId
      )
    ) {

      stage.releasePointerCapture(
        event.pointerId
      );

    }

  }


  stage.addEventListener(
    "pointerup",
    endDrag
  );


  stage.addEventListener(
    "pointercancel",
    endDrag
  );


  stage.addEventListener(
    "lostpointercapture",
    () => {

      dragging = false;

      stage.classList.remove(
        "is-dragging"
      );

    }
  );


  /* =======================================================
     INICIALIZACIÓN
     ======================================================= */

  createDots();

  preloadImages();

  loadFlavor(0);

  applyTransform();

})();