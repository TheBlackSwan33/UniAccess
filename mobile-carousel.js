/* ════════════════════════════════════════════════
   MOBILE CAROUSEL — Infinite swipe on all pages
   Approach: touch/mouse gesture detection + CSS transform animation
   No scroll-snap, no native scroll hijacking
════════════════════════════════════════════════ */

class MobileCarousel {
  constructor(container) {
    this.container = container;
    this.buttons = Array.from(container.querySelectorAll('.advice-btn'));
    this.contentView = container.querySelector('.advice-content');
    this.itemCount = this.buttons.length;
    this.isAnimating = false;

    if (this.itemCount > 1 && this.contentView) {
      this.setup();
    }
  }

  get currentIndex() {
    const idx = this.buttons.findIndex(b => b.classList.contains('active'));
    return idx === -1 ? 0 : idx;
  }

  setup() {
    this.contentView.classList.add('carousel-ready');

    // --- Dot indicators ---
    this.dots = document.createElement('div');
    this.dots.className = 'carousel-dots';
    for (let i = 0; i < this.itemCount; i++) {
      const dot = document.createElement('span');
      dot.className = 'carousel-dot' + (i === this.currentIndex ? ' active' : '');
      dot.addEventListener('click', () => this.goTo(i));
      this.dots.appendChild(dot);
    }
    this.contentView.parentElement.appendChild(this.dots);

    // --- Touch events ---
    let startX = 0, startY = 0;

    this.contentView.addEventListener('touchstart', (e) => {
      if (this.isAnimating) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    this.contentView.addEventListener('touchend', (e) => {
      if (this.isAnimating) return;
      const dx = startX - e.changedTouches[0].clientX;
      const dy = startY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        dx > 0 ? this.next() : this.prev();
      }
    }, { passive: true });

    // --- Mouse events (desktop responsive mode) ---
    let mouseDown = false;

    this.contentView.addEventListener('mousedown', (e) => {
      if (this.isAnimating) return;
      mouseDown = true;
      startX = e.clientX;
      e.preventDefault(); // prevent text selection while swiping
    });

    const endMouse = (e) => {
      if (!mouseDown) return;
      mouseDown = false;
      const dx = startX - e.clientX;
      if (Math.abs(dx) > 40) {
        dx > 0 ? this.next() : this.prev();
      }
    };
    this.contentView.addEventListener('mouseup', endMouse);
    this.contentView.addEventListener('mouseleave', endMouse);
  }

  next() {
    const newIdx = (this.currentIndex + 1) % this.itemCount;
    this.animateTo(newIdx, 'left');
  }

  prev() {
    const newIdx = (this.currentIndex - 1 + this.itemCount) % this.itemCount;
    this.animateTo(newIdx, 'right');
  }

  goTo(newIndex) {
    if (newIndex === this.currentIndex) return;
    const direction = newIndex > this.currentIndex ? 'left' : 'right';
    this.animateTo(newIndex, direction);
  }

  animateTo(newIndex, direction) {
    if (this.isAnimating) return;
    this.isAnimating = true;

    const outgoing = this.contentView.querySelector('.advice-item.active');
    const exitX = direction === 'left' ? '-100%' : '100%';
    const enterX = direction === 'left' ? '100%' : '-100%';

    // 1) Slide the current item out
    if (outgoing) {
      outgoing.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
      outgoing.style.transform = 'translateX(' + exitX + ')';
      outgoing.style.opacity = '0';
    }

    // 2) After the exit animation, switch content and slide in
    setTimeout(() => {
      // Clean outgoing styles
      if (outgoing) {
        outgoing.style.transition = '';
        outgoing.style.transform = '';
        outgoing.style.opacity = '';
      }

      // Click the target button to activate new content
      this.buttons[newIndex].click();

      // Grab the newly active item
      const incoming = this.contentView.querySelector('.advice-item.active');
      if (incoming) {
        // Position off-screen
        incoming.style.transition = 'none';
        incoming.style.transform = 'translateX(' + enterX + ')';
        incoming.style.opacity = '0';

        // Force reflow, then animate in
        incoming.offsetHeight; // eslint-disable-line no-unused-expressions
        incoming.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        incoming.style.transform = 'translateX(0)';
        incoming.style.opacity = '1';

        // Cleanup after animation
        setTimeout(() => {
          incoming.style.transition = '';
          incoming.style.transform = '';
          incoming.style.opacity = '';
          this.isAnimating = false;
          this.updateDots();
        }, 320);
      } else {
        this.isAnimating = false;
        this.updateDots();
      }
    }, 300);
  }

  updateDots() {
    if (!this.dots) return;
    const active = this.currentIndex;
    Array.from(this.dots.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === active);
    });
  }
}

// --- Initialization ---
function initMobileCarousels() {
  // Only activate on narrow viewports
  if (window.innerWidth > 768) return;

  document.querySelectorAll('.advice-container').forEach(container => {
    if (!container._carousel) {
      container._carousel = new MobileCarousel(container);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileCarousels();

  // Re-check on resize (e.g. rotating device)
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initMobileCarousels, 250);
  });
});