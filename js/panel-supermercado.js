/* =========================================================
   PANEL DE SUPERMERCADO — GALERÍA
========================================================= */

(function () {


  /* =======================================================
     ELEMENTOS
  ======================================================= */

  const image =
    document.getElementById("panelImage");

  const prevButton =
    document.getElementById("panelPrev");

  const nextButton =
    document.getElementById("panelNext");

  const title =
    document.getElementById("panelWorkTitle");

  const counter =
    document.getElementById("panelCounter");


  /* =======================================================
     SEGURIDAD
  ======================================================= */

  if (
    !image ||
    !prevButton ||
    !nextButton
  ) {

    return;

  }


  /* =======================================================
     TRABAJOS
  ======================================================= */

  const works = [

    {
      name:
        "Oferta de Pascua",

      image:
        "assets/pascua-supermercado.png"
    },


    {
      name:
        "Comunicación tecnológica",

      image:
        "assets/tecnologia-supermercado.png"
    },


    {
      name:
        "Oferta de supermercado",

      image:
        "assets/supermercado-supermercado.png"
    }

  ];


  /* =======================================================
     ESTADO
  ======================================================= */

  let current = 0;

  let changing = false;


  /* =======================================================
     ACTUALIZAR INFORMACIÓN
  ======================================================= */

  function updateInfo() {

    const work =
      works[current];


    title.textContent =
      work.name;


    counter.textContent =
      `${String(current + 1).padStart(2, "0")} / ${String(works.length).padStart(2, "0")}`;


    image.alt =
      `Panel de supermercado — ${work.name}`;

  }


  /* =======================================================
     CAMBIAR PIEZA
  ======================================================= */

  function changeWork(direction) {

    if (changing) {
      return;
    }


    changing = true;


    /* -----------------------------------------------
       SALE LA IMAGEN
    ----------------------------------------------- */

    image.classList.add(
      "is-changing"
    );


    setTimeout(() => {


      /* ---------------------------------------------
         NUEVO ÍNDICE
      --------------------------------------------- */

      current =
        (
          current +
          direction +
          works.length
        ) %
        works.length;


      const work =
        works[current];


      /* ---------------------------------------------
         CAMBIAR IMAGEN
      --------------------------------------------- */

      image.src =
        work.image;


      updateInfo();


      /* ---------------------------------------------
         ENTRA LA NUEVA IMAGEN
      --------------------------------------------- */

      requestAnimationFrame(() => {

        requestAnimationFrame(() => {

          image.classList.remove(
            "is-changing"
          );


          setTimeout(() => {

            changing = false;

          }, 300);

        });

      });


    }, 180);

  }


  /* =======================================================
     FLECHA ANTERIOR
  ======================================================= */

  prevButton.addEventListener(
    "click",
    () => {

      changeWork(-1);

    }
  );


  /* =======================================================
     FLECHA SIGUIENTE
  ======================================================= */

  nextButton.addEventListener(
    "click",
    () => {

      changeWork(1);

    }
  );


  /* =======================================================
     TECLADO
  ======================================================= */

  document.addEventListener(
    "keydown",
    (event) => {


      const tag =
        document.activeElement?.tagName;


      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT"
      ) {

        return;

      }


      if (
        event.key === "ArrowLeft"
      ) {

        event.preventDefault();

        changeWork(-1);

      }


      if (
        event.key === "ArrowRight"
      ) {

        event.preventDefault();

        changeWork(1);

      }

    }
  );


  /* =======================================================
     PRECARGAR IMÁGENES
  ======================================================= */

  works.forEach(
    (work) => {

      const preload =
        new Image();

      preload.src =
        work.image;

    }
  );


  /* =======================================================
     INICIALIZAR
  ======================================================= */

  updateInfo();


})();