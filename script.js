/* ============================================================
   LUMIERE GALLERY — script.js
   ============================================================ */

'use strict';

/* ── IMAGE DATA ── */
const IMAGES = [
  { id: 1,  title: 'Morning Mist',      cat: 'nature',   filter: 'cool',  shape: 'tall',   src: 'https://picsum.photos/seed/mist/600/800' },
  { id: 2,  title: 'Steel and Glass',   cat: 'urban',    filter: 'mono',  shape: '',        src: 'https://picsum.photos/seed/city1/800/600' },
  { id: 3,  title: 'Golden Hour',       cat: 'nature',   filter: 'warm',  shape: '',        src: 'https://picsum.photos/seed/gold/800/600' },
  { id: 4,  title: 'Street Life',       cat: 'urban',    filter: 'vivid', shape: '',        src: 'https://picsum.photos/seed/street/800/600' },
  { id: 5,  title: 'Solitude',          cat: 'portrait', filter: 'fade',  shape: 'tall',   src: 'https://picsum.photos/seed/port1/600/800' },
  { id: 6,  title: 'Coral Reef Dream',  cat: 'abstract', filter: 'vivid', shape: '',        src: 'https://picsum.photos/seed/coral/800/600' },
  { id: 7,  title: 'Kyoto Dawn',        cat: 'travel',   filter: 'warm',  shape: '',        src: 'https://picsum.photos/seed/kyoto/800/600' },
  { id: 8,  title: 'Shattered Light',   cat: 'abstract', filter: 'cool',  shape: 'square', src: 'https://picsum.photos/seed/shatter/700/700' },
  { id: 9,  title: 'Forest Cathedral',  cat: 'nature',   filter: 'mono',  shape: 'tall',   src: 'https://picsum.photos/seed/forest/600/800' },
  { id: 10, title: 'Night Market',      cat: 'travel',   filter: 'warm',  shape: '',        src: 'https://picsum.photos/seed/market/800/600' },
  { id: 11, title: 'Urban Geometry',    cat: 'urban',    filter: 'mono',  shape: 'square', src: 'https://picsum.photos/seed/geo/700/700' },
  { id: 12, title: 'The Elder',         cat: 'portrait', filter: 'fade',  shape: 'tall',   src: 'https://picsum.photos/seed/elder/600/800' },
  { id: 13, title: 'Sahara Dusk',       cat: 'travel',   filter: 'warm',  shape: 'wide',   src: 'https://picsum.photos/seed/sahara/900/506' },
  { id: 14, title: 'Bloom',             cat: 'nature',   filter: 'vivid', shape: '',        src: 'https://picsum.photos/seed/bloom2/800/600' },
  { id: 15, title: 'Chromatic Drift',   cat: 'abstract', filter: 'vivid', shape: '',        src: 'https://picsum.photos/seed/chroma/800/600' },
  { id: 16, title: 'Midnight Alley',    cat: 'urban',    filter: 'cool',  shape: 'tall',   src: 'https://picsum.photos/seed/alley/600/800' },
  { id: 17, title: 'Gaze',              cat: 'portrait', filter: 'mono',  shape: '',        src: 'https://picsum.photos/seed/gaze1/800/600' },
  { id: 18, title: 'Santorini Blue',    cat: 'travel',   filter: 'cool',  shape: '',        src: 'https://picsum.photos/seed/sant/800/600' },
];

/* ── DOM REFERENCES ── */
const gallery    = document.getElementById('gallery');
const lightbox   = document.getElementById('lightbox');
const lbImg      = document.getElementById('lb-img');
const lbTitle    = document.getElementById('lb-title');
const lbCat      = document.getElementById('lb-cat');
const lbCounter  = document.getElementById('lb-counter');
const lbStrip    = document.getElementById('lb-strip');
const visCount   = document.getElementById('visible-count');

/* ── STATE ── */
let currentCat    = 'all';
let visibleImages = [];
let currentIdx    = 0;

/* ── BUILD GALLERY ── */
function buildGallery(cat) {
  currentCat    = cat;
  visibleImages = (cat === 'all') ? IMAGES : IMAGES.filter(i => i.cat === cat);
  visCount.textContent = visibleImages.length;
  gallery.innerHTML = '';

  if (!visibleImages.length) {
    const empty = document.createElement('div');
    empty.className   = 'empty-state';
    empty.textContent = 'No images in this category.';
    gallery.appendChild(empty);
    return;
  }

  visibleImages.forEach((img, idx) => {
    const item = document.createElement('div');
    item.className = 'gallery-item' + (img.shape ? ' ' + img.shape : '');
    item.setAttribute('data-filter', img.filter);
    item.setAttribute('role', 'listitem');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', img.title + ', ' + img.cat);

    item.innerHTML = `
      <img
        class="thumb"
        src="${img.src}"
        alt="${img.title}"
        loading="lazy"
      >
      <div class="item-overlay">
        <div class="item-title">${img.title}</div>
        <div class="item-cat">${img.cat}</div>
      </div>
      <div class="filter-tag">${img.filter}</div>
      <div class="item-expand" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
        </svg>
      </div>
    `;

    item.addEventListener('click', () => openLightbox(idx));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });

    gallery.appendChild(item);
  });
}

/* ── LIGHTBOX ── */
function openLightbox(idx) {
  currentIdx = idx;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightbox.focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const img = visibleImages[currentIdx];

  lbImg.src         = img.src;
  lbImg.alt         = img.title;
  lbTitle.textContent = img.title;
  lbCat.textContent   = img.cat + '  ·  ' + img.filter + ' filter';
  lbCounter.textContent = (currentIdx + 1) + ' / ' + visibleImages.length;

  buildFilmstrip();
}

function buildFilmstrip() {
  lbStrip.innerHTML = '';

  visibleImages.forEach((im, i) => {
    const thumb = document.createElement('img');
    thumb.className = 'lb-thumb' + (i === currentIdx ? ' active' : '');
    thumb.src       = im.src;
    thumb.alt       = im.title;

    thumb.addEventListener('click', () => {
      currentIdx = i;
      updateLightbox();
    });

    lbStrip.appendChild(thumb);
  });

  const active = lbStrip.querySelector('.active');
  if (active) {
    active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

function navigate(dir) {
  currentIdx = (currentIdx + dir + visibleImages.length) % visibleImages.length;
  updateLightbox();
}

/* ── FILTER BUTTONS ── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildGallery(btn.dataset.cat);
  });
});

/* ── VIEW TOGGLE ── */
const viewMap = {
  v2: 'grid-2',
  v3: '',
  v4: 'grid-4',
};

Object.keys(viewMap).forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    gallery.className = ('gallery ' + viewMap[id]).trim();
  });
});

/* ── LIGHTBOX EVENTS ── */
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => navigate(-1));
document.getElementById('lb-next').addEventListener('click', () => navigate(1));

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

/* ── KEYBOARD NAVIGATION ── */
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;

  if (e.key === 'ArrowLeft')  navigate(-1);
  if (e.key === 'ArrowRight') navigate(1);
  if (e.key === 'Escape')     closeLightbox();
});

/* ── TOUCH / SWIPE ── */
let touchStartX = 0;

lightbox.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

lightbox.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    navigate(diff > 0 ? 1 : -1);
  }
});

/* ── INIT ── */
buildGallery('all');
