(function () {

  const stage = document.getElementById('stage');
  const track = document.getElementById('cardsTrack');
  const dotsHost = document.getElementById('stageDots');

  if (!stage || !track) return;

  const cards = Array.from(track.querySelectorAll('.card'));
  const total = cards.length;
  const centerIndex = Math.floor((total - 1) / 2);

  const reduceMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* =========================================================
     DOTS
  ========================================================= */

  if (dotsHost) {

    cards.forEach((_, i) => {

      const dot = document.createElement('span');

      dot.className =
        'dot' + (i === centerIndex ? ' active' : '');

      dot.addEventListener('click', () => {

        target = i / (total - 1);

      });

      dotsHost.appendChild(dot);

    });

  }


  const dots =
    dotsHost ? Array.from(dotsHost.children) : [];


  /* =========================================================
     UTILIDADES
  ========================================================= */

  function isMobile() {

    return window.innerWidth <= 780;

  }


  function clamp(v, min, max) {

    return Math.min(
      Math.max(v, min),
      max
    );

  }


  /* =========================================================
     ESTADO DEL CARRUSEL
  ========================================================= */

  let target =
    centerIndex / (total - 1);

  let current =
    target;


  /* =========================================================
     LAYOUT
  ========================================================= */

  function layout(progress) {

    const activeFloat =
      progress * (total - 1);

    const mobile =
      isMobile();

    const spacingVW =
      mobile ? 34 : 13.5;


    cards.forEach((card, i) => {

      const diff =
        activeFloat - i;

      const absDiff =
        Math.abs(diff);


      const translateX =
        diff * spacingVW;


      const translateY =
        Math.pow(absDiff, 1.2) *
        (mobile ? 8 : 16) -
        20;


      const translateZ =
        -absDiff *
        (mobile ? 60 : 110);


      const rotateY =
        diff *
        (mobile ? -3 : -6);


      const scale =
        Math.max(
          1.02 -
          absDiff *
          (mobile ? 0.2 : 0.12),
          0.6
        );


      const opacity =
        Math.max(
          1 -
          absDiff *
          (mobile ? 0.5 : 0.22),
          0.35
        );


      const zIndex =
        Math.round(
          1000 -
          absDiff * 100
        );


      const brightness =
        1 -
        Math.min(
          absDiff * 0.32,
          0.6
        );


      const isActive =
        absDiff < 0.45;


      card.classList.toggle(
        'is-active',
        isActive
      );


      card.style.transform = `
        translate(-50%, -50%)
        translateX(${translateX}vw)
        translateY(${translateY}px)
        translateZ(${translateZ}px)
        rotateY(${rotateY}deg)
        scale(${scale})
      `;


      card.style.left = '50%';
      card.style.top = '55%';

      card.style.opacity =
        opacity.toFixed(2);

      card.style.zIndex =
        zIndex;

      card.style.filter =
        `brightness(${brightness.toFixed(2)})`;


      card.style.pointerEvents =
        absDiff < 0.5
          ? 'auto'
          : 'none';

    });

  }


  /* =========================================================
     WHEEL
  ========================================================= */

  stage.addEventListener(
    'wheel',
    (e) => {

      e.preventDefault();

      const delta =
        Math.abs(e.deltaY) >
        Math.abs(e.deltaX)
          ? e.deltaY
          : e.deltaX;


      target =
        clamp(
          target +
          delta * 0.00045,
          0,
          1
        );

    },
    { passive: false }
  );


  /* =========================================================
     TOUCH
  ========================================================= */

  let touchStartX = 0;
  let touchStartY = 0;


  stage.addEventListener(
    'touchstart',
    (e) => {

      touchStartX =
        e.touches[0].clientX;

      touchStartY =
        e.touches[0].clientY;

    },
    { passive: true }
  );


  stage.addEventListener(
    'touchmove',
    (e) => {

      e.preventDefault();

      const x =
        e.touches[0].clientX;

      const y =
        e.touches[0].clientY;


      const dx =
        x - touchStartX;

      const dy =
        y - touchStartY;


      const delta =
        Math.abs(dx) >
        Math.abs(dy)
          ? dx
          : 0;


      target =
        clamp(
          target +
          delta * 0.0015,
          0,
          1
        );


      touchStartX = x;
      touchStartY = y;

    },
    { passive: false }
  );


  /* =========================================================
     TRANSICIÓN A PROYECTO
  ========================================================= */

  function startProjectTransition(
    card,
    url,
    projectInfo
  ) {

    /*
      Evitar doble click.
    */

    if (
      document.body.classList.contains(
        'is-project-transitioning'
      )
    ) {

      return;

    }


    document.body.classList.add(
      'is-project-transitioning'
    );


    const link =
      card.querySelector('.card-link');


    /*
      Si por alguna razón no existe
      el link, navegamos normalmente.
    */

    if (!link) {

      window.location.href =
        url;

      return;

    }


    /* =====================================================
       ORIGEN DE LA TRANSICIÓN
    ===================================================== */

    const rect =
      card.getBoundingClientRect();


    const originX =
      rect.left +
      rect.width / 2;


    const originY =
      rect.top +
      rect.height / 2;


    /* =====================================================
       CONTENEDOR
    ===================================================== */

    const transition =
      document.createElement('div');


    transition.className =
      'project-transition';


    transition.style.setProperty(
      '--origin-x',
      `${originX}px`
    );


    transition.style.setProperty(
      '--origin-y',
      `${originY}px`
    );


    /* =====================================================
       UNIVERSO
    ===================================================== */

    transition.innerHTML = `

      <div class="project-transition-dark"></div>

      <div class="project-transition-halo"></div>

      <div class="project-transition-ring ring-1"></div>

      <div class="project-transition-ring ring-2"></div>

      <div class="project-transition-ring ring-3"></div>

      <div class="project-transition-portal"></div>

      <div class="project-transition-white"></div>

      <div class="project-transition-line"></div>

      <div class="project-transition-title">

        <span>
          ${projectInfo.category}
        </span>

        <strong>
          ${projectInfo.title}
        </strong>

      </div>

    `;


    /* =====================================================
       INSERTAR TRANSICIÓN
    ===================================================== */

    document.body.appendChild(
      transition
    );


    /* =====================================================
       MARCAR CARD DE ORIGEN
    ===================================================== */

    cards.forEach(c => {

      c.classList.remove(
        'transition-origin'
      );

    });


    card.classList.add(
      'transition-origin'
    );


    track.classList.add(
      'is-transitioning'
    );


    /* =====================================================
       BLOQUEAR INTERACCIÓN
    ===================================================== */

    stage.style.pointerEvents =
      'none';


    /* =====================================================
       NAVEGACIÓN
    ===================================================== */

    const navigationDelay =
      1050;


    setTimeout(() => {

      /*
        IMPORTANTE:

        Navegamos directamente al proyecto.
        No usamos history.pushState(),
        no usamos hash y no guardamos
        ningún estado de transición.

        Por eso, al volver atrás,
        el navegador vuelve al home
        sin reproducir la transición.
      */

      window.location.href =
        url;

    }, navigationDelay);

  }


  /* =========================================================
     INFORMACIÓN DE LOS PROYECTOS
  ========================================================= */

  const projectData = {

    'stream-radar': {

      title: 'Stream Radar',

      category:
        'BRANDING / AUDIOVISUAL'

    },


    'revista-mundo': {

      title: 'Revista Mundo',

      category:
        'EDITORIAL DESIGN'

    },


    'video-explicativo': {

      title: 'Video Explicativo',

      category:
        'MOTION GRAPHICS'

    },


    'trastes-web': {

      title: 'Trastes Web',

      category:
        'UX UI DESIGN'

    },


    'dremel-web': {

      title: 'Dremel Web',

      category:
        'UX/UI DESIGN'

    }

  };


  /* =========================================================
     CLICK EN CARDS
  ========================================================= */

  cards.forEach((card) => {

    const link =
      card.querySelector('.card-link');


    if (!link) return;


    link.addEventListener(
      'click',
      (e) => {

        e.preventDefault();


        const href =
          link.getAttribute('href');


        const projectKey =
          Object.keys(projectData)
            .find(key =>
              href.includes(key)
            );


        const fallbackTitle =
          card.querySelector('h3')
            ? card.querySelector('h3').innerText
            : 'PROYECTO';


        const fallbackCategory =
          card.querySelector('.card-tag')
            ? card.querySelector('.card-tag').innerText
            : 'DESIGN';


        const projectInfo =
          projectKey
            ? projectData[projectKey]
            : {
                title: fallbackTitle,
                category: fallbackCategory
              };


        startProjectTransition(
          card,
          href,
          projectInfo
        );

      }
    );

  });


  /* =========================================================
     TECLADO — CARRUSEL
  ========================================================= */

  window.addEventListener(
    'keydown',
    (e) => {

      const step =
        1 / (total - 1);


      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown'
      ) {

        target =
          clamp(
            target + step,
            0,
            1
          );

      }


      if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp'
      ) {

        target =
          clamp(
            target - step,
            0,
            1
          );

      }

    }
  );


  /* =========================================================
     LIMPIEZA AL VOLVER AL HOME
  ========================================================= */

  window.addEventListener(
    'pageshow',
    () => {

      /*
        Si el navegador restaura
        la página desde BFCache,
        eliminamos cualquier resto
        visual de la transición.
      */

      document.body.classList.remove(
        'is-project-transitioning'
      );


      track.classList.remove(
        'is-transitioning'
      );


      cards.forEach(card => {

        card.classList.remove(
          'transition-origin'
        );

      });


      const transition =
        document.querySelector(
          '.project-transition'
        );


      if (transition) {

        transition.remove();

      }


      stage.style.pointerEvents =
        '';

    }
  );


  /* =========================================================
     ANIMACIÓN DEL CARRUSEL
  ========================================================= */

  function tick() {

    const easing =
      isMobile()
        ? 0.09
        : 0.14;


    current +=
      (
        target -
        current
      ) *
      (
        reduceMotion
          ? 1
          : easing
      );


    layout(current);


    requestAnimationFrame(
      tick
    );

  }


  /* =========================================================
     RESIZE
  ========================================================= */

  window.addEventListener(
    'resize',
    () => {

      layout(current);

    }
  );


  /* =========================================================
     INICIAR
  ========================================================= */

  requestAnimationFrame(
    tick
  );

})();