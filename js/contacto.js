(function () {

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  if (!form) return;


  const DEST_EMAIL = 'Tobi10frenkel@gmail.com';


  form.addEventListener('submit', function (e) {

    e.preventDefault();


    /* =====================================================
       VALIDACIÓN
    ===================================================== */

    if (!form.reportValidity()) {
      return;
    }


    /* =====================================================
       OBTENER DATOS
    ===================================================== */

    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();


    /* =====================================================
       CREAR CORREO
    ===================================================== */

    const subject =
      `Nuevo mensaje de portfolio — ${nombre}`;


    const body =
      `Nombre: ${nombre}\n` +
      `Email: ${email}\n\n` +
      `Mensaje:\n${mensaje}`;


    /* =====================================================
       CREAR MAILTO
    ===================================================== */

    const mailtoUrl =
      `mailto:${DEST_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;


    /* =====================================================
       ABRIR CLIENTE DE CORREO
    ===================================================== */

    window.location.href = mailtoUrl;


    /* =====================================================
       MENSAJE DE ESTADO
    ===================================================== */

    if (status) {

      status.textContent =
        'Se abrió tu cliente de mail con el mensaje listo para enviar.';

    }

  });

})();