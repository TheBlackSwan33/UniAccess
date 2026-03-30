/* ════════════════════════════════════════════════
   DIAGRAM LIGHTBOX - Zoom & Pan for CIF/UDL diagrams
════════════════════════════════════════════════ */

(function() {
  let lightbox = null;
  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let lastTouchDist = 0;

  function openLightbox(svgElement) {
    if (lightbox) return;

    scale = 1;
    translateX = 0;
    translateY = 0;

    lightbox = document.createElement('div');
    lightbox.className = 'diagram-lightbox';
    lightbox.innerHTML = `
      <div class="lightbox-backdrop"></div>
      <div class="lightbox-controls">
        <button class="lightbox-zoom-btn" data-action="zoom-in" aria-label="Zoom avant">+</button>
        <button class="lightbox-zoom-btn" data-action="zoom-out" aria-label="Zoom arrière">−</button>
        <button class="lightbox-zoom-btn" data-action="reset" aria-label="Réinitialiser">⟲</button>
        <button class="lightbox-close-btn" aria-label="Fermer">✕</button>
      </div>
      <div class="lightbox-viewport">
        <div class="lightbox-content">
          ${svgElement.outerHTML}
        </div>
      </div>
      <p class="lightbox-hint">Pincez ou utilisez la molette pour zoomer • Glissez pour déplacer</p>
    `;

    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';

    // Force reflow then animate in
    requestAnimationFrame(() => lightbox.classList.add('active'));

    const viewport = lightbox.querySelector('.lightbox-viewport');
    const content = lightbox.querySelector('.lightbox-content');
    const svg = content.querySelector('svg');

    // Make SVG fill the lightbox nicely
    if (svg) {
      svg.style.width = '100%';
      svg.style.height = '100%';
      svg.style.maxWidth = 'none';
      svg.style.maxHeight = 'none';
    }

    // Close
    lightbox.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-close-btn').addEventListener('click', closeLightbox);

    // Zoom buttons
    lightbox.querySelectorAll('.lightbox-zoom-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const action = this.getAttribute('data-action');
        if (action === 'zoom-in') zoomBy(0.3);
        else if (action === 'zoom-out') zoomBy(-0.3);
        else if (action === 'reset') resetView();
        applyTransform(content);
      });
    });

    // Mouse wheel zoom
    viewport.addEventListener('wheel', function(e) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.15 : 0.15;
      zoomBy(delta);
      applyTransform(content);
    }, { passive: false });

    // Mouse drag
    viewport.addEventListener('mousedown', function(e) {
      if (e.button !== 0) return;
      isDragging = true;
      startX = e.clientX - translateX;
      startY = e.clientY - translateY;
      viewport.style.cursor = 'grabbing';
      e.preventDefault();
    });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    // Touch events
    viewport.addEventListener('touchstart', handleTouchStart, { passive: false });
    viewport.addEventListener('touchmove', handleTouchMove, { passive: false });
    viewport.addEventListener('touchend', handleTouchEnd);

    // Escape key
    document.addEventListener('keydown', handleKeyDown);

    function handleMouseMove(e) {
      if (!isDragging || !lightbox) return;
      translateX = e.clientX - startX;
      translateY = e.clientY - startY;
      applyTransform(content);
    }

    function handleMouseUp() {
      isDragging = false;
      if (lightbox) {
        const vp = lightbox.querySelector('.lightbox-viewport');
        if (vp) vp.style.cursor = 'grab';
      }
    }

    function handleTouchStart(e) {
      if (e.touches.length === 2) {
        e.preventDefault();
        lastTouchDist = getTouchDistance(e.touches);
      } else if (e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX - translateX;
        startY = e.touches[0].clientY - translateY;
      }
    }

    function handleTouchMove(e) {
      if (e.touches.length === 2) {
        e.preventDefault();
        const dist = getTouchDistance(e.touches);
        if (lastTouchDist > 0) {
          const pinchDelta = (dist - lastTouchDist) * 0.008;
          zoomBy(pinchDelta);
          applyTransform(content);
        }
        lastTouchDist = dist;
      } else if (e.touches.length === 1 && isDragging) {
        e.preventDefault();
        translateX = e.touches[0].clientX - startX;
        translateY = e.touches[0].clientY - startY;
        applyTransform(content);
      }
    }

    function handleTouchEnd(e) {
      if (e.touches.length < 2) lastTouchDist = 0;
      if (e.touches.length === 0) isDragging = false;
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') closeLightbox();
    }

    // Store cleanup references
    lightbox._cleanup = function() {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox._cleanup();
    setTimeout(() => {
      if (lightbox && lightbox.parentNode) {
        lightbox.parentNode.removeChild(lightbox);
      }
      lightbox = null;
      document.body.style.overflow = '';
    }, 300);
  }

  function zoomBy(delta) {
    scale = Math.min(Math.max(scale + delta, 0.5), 5);
  }

  function resetView() {
    scale = 1;
    translateX = 0;
    translateY = 0;
  }

  function applyTransform(el) {
    el.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  }

  function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Initialize: make diagram containers clickable
  function init() {
    const containers = document.querySelectorAll('#cifDiagramContainer, #udl-diagram-container');
    containers.forEach(container => {
      container.style.cursor = 'zoom-in';
      container.setAttribute('title', 'Cliquez pour agrandir le diagramme');
      container.setAttribute('role', 'button');
      container.setAttribute('tabindex', '0');

      container.addEventListener('click', function() {
        const svg = this.querySelector('svg');
        if (svg) openLightbox(svg);
      });

      container.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const svg = this.querySelector('svg');
          if (svg) openLightbox(svg);
        }
      });
    });
  }

  // Handle both immediate and deferred init (diagrams may load later)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-attach after profile changes regenerate the SVG
  const observer = new MutationObserver(function() {
    const containers = document.querySelectorAll('#cifDiagramContainer, #udl-diagram-container');
    containers.forEach(c => {
      c.style.cursor = 'zoom-in';
    });
  });

  document.addEventListener('DOMContentLoaded', function() {
    const containers = document.querySelectorAll('#cifDiagramContainer, #udl-diagram-container');
    containers.forEach(c => {
      observer.observe(c, { childList: true });
    });
  });
})();
