window.addEventListener('load', function () {
  const magazineContainer = document.getElementById('magazine');
  if (!magazineContainer) return;

  const rawImages = Array.from(magazineContainer.querySelectorAll('img'));
  const originalSources = rawImages.map(img => img.getAttribute('src'));
  
  magazineContainer.innerHTML = '';

  rawImages.forEach((img, index) => {
    const src = img.getAttribute('src');
    const isSingle = img.hasAttribute('data-single');
    const isHard = img.hasAttribute('data-hard') || index === 0;

    if (isSingle) {
      const pageDiv = document.createElement('div');
      pageDiv.className = `page ${isHard ? '--hard' : ''}`;
      pageDiv.innerHTML = `<img src="${src}" alt="Tapa" />`;
      magazineContainer.appendChild(pageDiv);
    } else {
      const pageLeft = document.createElement('div');
      pageLeft.className = 'page';
      pageLeft.innerHTML = `<img src="${src}" class="spread-left" alt="Página Izquierda" />`;
      magazineContainer.appendChild(pageLeft);

      const pageRight = document.createElement('div');
      pageRight.className = `page ${isHard ? '--hard' : ''}`;
      pageRight.innerHTML = `<img src="${src}" class="spread-right" alt="Página Derecha" />`;
      magazineContainer.appendChild(pageRight);
    }
  });

  if (typeof St === 'undefined' || !St.PageFlip) return;

  // 1. Configuración dinámica
const isMobile = window.innerWidth < 640;

const mobilePageWidth = Math.floor((window.innerWidth - 32) / 2);
const mobilePageHeight = Math.floor(mobilePageWidth * (580 / 420));

const pageFlip = new St.PageFlip(magazineContainer, {
  width: isMobile ? mobilePageWidth : 420,
  height: isMobile ? mobilePageHeight : 580,

  size: "fixed",

  showCover: true,

  // IMPORTANTE:
  // obliga a mostrar las páginas de a dos en mobile
  usePortrait: false,

  maxShadowOpacity: isMobile ? 0.2 : 0.35,
  mobileScrollSupport: true,
  clickEventForward: true
});

  pageFlip.loadFromHTML(magazineContainer.querySelectorAll('.page'));

  // 2. Control de centrado (mantiene la clase is-cover siempre para desktop)
  pageFlip.on('flip', function (e) {
    const currentPage = e.data;
    if (currentPage === 0) {
      magazineContainer.classList.add('is-cover');
    } else {
      magazineContainer.classList.remove('is-cover');
    }
  });

  // 3. Sistema de Zoom (sin cambios)
  const btnZoom = document.getElementById('btnZoom');
  const zoomModal = document.getElementById('zoomModal');
  const zoomImage = document.getElementById('zoomImage');
  const btnCloseZoom = document.getElementById('btnCloseZoom');

  if (btnZoom) btnZoom.addEventListener('click', () => {
    const imgIndex = Math.ceil(pageFlip.getCurrentPageIndex() / 2);
    if (originalSources[imgIndex]) {
      zoomImage.src = originalSources[imgIndex];
      zoomModal.classList.add('active');
    }
  });

  if (btnCloseZoom) btnCloseZoom.addEventListener('click', () => zoomModal.classList.remove('active'));
});