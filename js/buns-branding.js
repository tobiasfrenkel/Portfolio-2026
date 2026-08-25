/* =========================================================
   BUNS — GALERÍA DE APLICACIONES
========================================================= */

(function () {


  /* =======================================================
     ELEMENTOS
  ======================================================= */

  const image =
    document.getElementById("bunsImage");

  const prevButton =
    document.getElementById("bunsPrev");

  const nextButton =
    document.getElementById("bunsNext");

  const title =
    document.getElementById("bunsWorkTitle");

  const counter =
    document.getElementById("bunsCounter");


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
      name: "Marquesina",

      image:
        "assets/marquesina-buns.png"
    },


    {
      name: "Vaso",

      image:
        "assets/vaso-buns.png"
    },


    {
      name: "Contenedor",

      image:
        "assets/contenedor-buns.png"
    },


    {
      name: "Envoltorio",

      image:
        "assets/envoltorio-buns.png"
    },


    {
      name: "Web",

      image:
        "assets/web-buns.png"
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
      `Buns — ${work.name}`;

  }


  /* =======================================================
     CAMBIAR TRABAJO
  ======================================================= */

  function changeWork(direction) {

    if (changing) {
      return;
    }


    changing = true;


    /*
      Sale la imagen actual
    */

    image.classList.add(
      "is-changing"
    );


    setTimeout(() => {


      /*
        Calculamos el nuevo índice
      */

      current =
        (
          current +
          direction +
          works.length
        ) %
        works.length;


      const work =
        works[current];


      /*
        Cambiamos la imagen
      */

      image.src =
        work.image;


      updateInfo();


      /*
        Esperamos un frame para
        volver a mostrarla
      */

      requestAnimationFrame(() => {

        requestAnimationFrame(() => {

          image.classList.remove(
            "is-changing"
          );

          setTimeout(() => {

            changing = false;

          }, 350);

        });

      });


    }, 220);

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

      /*
        Solamente reaccionamos si
        el usuario no está escribiendo
      */

      const tag =
        document.activeElement?.tagName;

      if (
        tag === "INPUT" ||
        tag === "TEXTAREA"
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