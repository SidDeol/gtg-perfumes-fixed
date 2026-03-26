/* ═══════════════════════════════════════════════════════════
   GTG Perfumes – Main JavaScript
   ═══════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────────
   1. HAMBURGER MENU
   ────────────────────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navList   = document.getElementById('navList');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navList.classList.toggle('open');
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navList.contains(e.target)) {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
  }
});


/* ──────────────────────────────────────────────────────────
   2. IMAGE GALLERY
   ────────────────────────────────────────────────────────── */
const images = [
  'assets/thumb-1.png',
  'assets/thumb-2.png',
  'assets/thumb-3.png',
  'assets/thumb-4.png',
  'assets/thumb-5.png',
  'assets/thumb-6.png',
  'assets/thumb-7.png',
  'assets/thumb-8.png',
];

let currentIndex = 0;

const mainImage   = document.getElementById('mainImage');
const dotsWrap    = document.getElementById('galleryDots');
const thumbs      = document.querySelectorAll('.gallery__thumb');
const prevBtn     = document.getElementById('prevBtn');
const nextBtn     = document.getElementById('nextBtn');

// Build dots
images.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'gallery__dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Image ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(dot);
});

function goTo(index) {
  currentIndex = (index + images.length) % images.length;

  // Update main image with fade
  mainImage.style.opacity = '0';
  setTimeout(() => {
    mainImage.src = images[currentIndex];
    mainImage.style.opacity = '1';
  }, 200);

  // Update dots
  document.querySelectorAll('.gallery__dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentIndex);
  });

  // Update thumbnails
  thumbs.forEach((t, i) => {
    t.classList.toggle('active', i === currentIndex);
  });
}

prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

thumbs.forEach((thumb, i) => {
  thumb.addEventListener('click', () => goTo(i));
});

// Set initial main image to first thumb src
if (thumbs.length > 0) {
  mainImage.src = thumbs[0].src;
  images[0] = thumbs[0].src;  // sync
  thumbs.forEach((t, i) => { images[i] = t.src; });
}


/* ──────────────────────────────────────────────────────────
   3. SUBSCRIPTION TOGGLE (Single / Double expand)
   ────────────────────────────────────────────────────────── */
const radioSingle = document.getElementById('radioSingle');
const radioDouble = document.getElementById('radioDouble');
const singleCard  = document.getElementById('singleCard');
const doubleCard  = document.getElementById('doubleCard');

function updateSubscriptionCards() {
  if (radioSingle.checked) {
    singleCard.classList.remove('subscription-card--collapsed');
    doubleCard.classList.add('subscription-card--collapsed');
    singleCard.classList.add('subscription-card--active');
    doubleCard.classList.remove('subscription-card--active');
  } else {
    doubleCard.classList.remove('subscription-card--collapsed');
    singleCard.classList.add('subscription-card--collapsed');
    doubleCard.classList.add('subscription-card--active');
    singleCard.classList.remove('subscription-card--active');
  }
  updateCartLink();
}

radioSingle.addEventListener('change', updateSubscriptionCards);
radioDouble.addEventListener('change', updateSubscriptionCards);

// Also allow clicking on the card header label to toggle
document.querySelectorAll('.subscription-card__header').forEach(header => {
  header.addEventListener('click', () => {
    const radio = header.querySelector('input[type="radio"]');
    if (radio) {
      radio.checked = true;
      updateSubscriptionCards();
    }
  });
});


/* ──────────────────────────────────────────────────────────
   4. ADD TO CART – 9 VARIATIONS
      Plan: single | double  (2)
      Fragrance: original | lily | rose  (3)
      = 6 combos (Single plan) + 3 combos (Double plan) = 9 total
   ────────────────────────────────────────────────────────── */

/**
 * Cart URL map:  plan_fragrance → dummy URL
 */
const cartLinks = {
  single_original: 'https://shop.gtgperfumes.com/cart?plan=single&fragrance=original',
  single_lily:     'https://shop.gtgperfumes.com/cart?plan=single&fragrance=lily',
  single_rose:     'https://shop.gtgperfumes.com/cart?plan=single&fragrance=rose',
  double_original: 'https://shop.gtgperfumes.com/cart?plan=double&fragrance=original',
  double_lily:     'https://shop.gtgperfumes.com/cart?plan=double&fragrance=lily',
  double_rose:     'https://shop.gtgperfumes.com/cart?plan=double&fragrance=rose',
};

const addToCartBtn = document.getElementById('addToCartBtn');

function updateCartLink() {
  const plan      = document.querySelector('input[name="purchasePlan"]:checked')?.value || 'single';
  const fragKey   = plan === 'double' ? 'fragranceDouble' : 'fragrance';
  const fragrance = document.querySelector(`input[name="${fragKey}"]:checked`)?.value || 'original';

  const key  = `${plan}_${fragrance}`;
  const link = cartLinks[key] || '#';

  addToCartBtn.href = link;
  addToCartBtn.dataset.selection = key; // useful for debugging
}

// Listen on all fragrance + plan radios
document.querySelectorAll('input[name="fragrance"], input[name="fragranceDouble"], input[name="purchasePlan"]')
  .forEach(radio => radio.addEventListener('change', updateCartLink));

// Initial set
updateCartLink();


/* ──────────────────────────────────────────────────────────
   5. ACCORDION
   ────────────────────────────────────────────────────────── */
document.querySelectorAll('.accordion__header').forEach(header => {
  header.addEventListener('click', () => {
    const item    = header.closest('.accordion__item');
    const isOpen  = item.classList.contains('accordion__item--open');
    const icon    = header.querySelector('.accordion__icon');

    // Close all
    document.querySelectorAll('.accordion__item').forEach(i => {
      i.classList.remove('accordion__item--open');
      const svg = i.querySelector('.accordion__icon');
      if (svg) svg.innerHTML = '<path d="M12 5v14M5 12h14"/>'; // plus
    });

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('accordion__item--open');
      if (icon) icon.innerHTML = '<path d="M5 12h14"/>'; // minus
    }
  });
});


/* ──────────────────────────────────────────────────────────
   6. STATS COUNT-UP (IntersectionObserver)
   ────────────────────────────────────────────────────────── */
const statsSection = document.getElementById('statsSection');
let statsAnimated  = false;

function animateCountUp(el, target, duration = 1800) {
  const start   = performance.now();
  const update  = (time) => {
    const elapsed  = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const ease     = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      document.querySelectorAll('.stats__num[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        animateCountUp(el, target);
      });
    }
  });
}, { threshold: 0.3 });

if (statsSection) statsObserver.observe(statsSection);


/* ──────────────────────────────────────────────────────────
   7. HEADER SCROLL SHADOW
   ────────────────────────────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 4px 20px rgba(26,58,42,.1)'
    : 'none';
}, { passive: true });


/* ──────────────────────────────────────────────────────────
   8. LAZY LOAD IMAGES (native + fallback)
   ────────────────────────────────────────────────────────── */
if ('loading' in HTMLImageElement.prototype) {
  // Native lazy load already applied via HTML `loading="lazy"`
} else {
  // Fallback: IntersectionObserver
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        obs.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imgObserver.observe(img));
}
