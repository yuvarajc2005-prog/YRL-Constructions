(() => {
  'use strict';

  const CONTACT_PHONE = '919986530333';
  const CONTACT_EMAIL = 'richardrichs369@gmail.com';

  /* Curated image refresh: these fixed Unsplash assets keep the visual system
     fresh without changing any of the project names or captions on the site. */
  const NEW_IMAGES = {
    'hero-dusk.webp': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=88',
    'hero-sketch.webp': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88',
    'about-terrace.webp': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=88',
    'about-courtyard.webp': 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=88',
    'srivastava-front.webp': 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=88',
    'srivastava-interior.webp': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=88',
    'srivastava-g1.webp': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=88',
    'srivastava-g2.webp': 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=88',
    'srivastava-g3.webp': 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=88',
    'srivastava-g4.webp': 'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=88',
    'srivastava-g5.webp': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=88',
    'srivastava-g6.webp': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=88',
    'praveen-living.webp': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=88',
    'praveen-exterior.webp': 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=88',
    'praveen-g1.webp': 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=88',
    'praveen-g2.webp': 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=88',
    'praveen-g3.webp': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=88',
    'praveen-g4.webp': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=88',
    'praveen-g5.webp': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=88',
    'praveen-g6.webp': 'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=88',
    'venkat-front.webp': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=88',
    'venkat-g1.webp': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=88',
    'venkat-g2.webp': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=88',
    'venkat-g3.webp': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=88',
    'venkat-g4.webp': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=88',
    'venkat-g5.webp': 'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=88',
    'venkat-g6.webp': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=88',
    'ganesh-exterior.webp': 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=88',
    'ganesh-aerial.webp': 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=88',
    'ganesh-g1.webp': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=88',
    'ganesh-g2.webp': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=88',
    'ganesh-g3.webp': 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=88',
    'ganesh-g4.webp': 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=88',
    'ganesh-g5.webp': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=88',
    'ganesh-g6.webp': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=88',
    'shaswat.webp': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=88',
    'shaswat-g2.webp': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=88',
    'shaswat-g3.webp': 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=88',
    'shaswat-g4.webp': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=88',
    'shaswat-g5.webp': 'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=88',
    'venkateswarlu.webp': 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=88',
    'dhritiman-aerial.webp': 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=88',
    'richard-living.webp': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=88',
    'venkat-living.webp': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=88',
    'teak-door.webp': 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1000&q=88',
    'staircase.webp': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=88'
  };

  const refreshedSrc = src => NEW_IMAGES[src.split('/').pop()] || src;
  document.querySelectorAll('img[src^="images/"]').forEach(img => {
    img.src = refreshedSrc(img.src);
  });

  /* ========================================================================
     Gallery Datasets
     ======================================================================== */
  const GALLERIES = {
    srivastava: [
      { src: 'images/srivastava-front.webp', cap: 'The Srivastava residence — White classical villa with arched balconies and front garden' },
      { src: 'images/srivastava-interior.webp', cap: 'Living room in the Srivastava residence with wall panelling, a carved panel and pendant lights' },
      { src: 'images/srivastava-g1.webp', cap: 'Living room with panelled feature wall, teak beam and full-height sliding windows' },
      { src: 'images/srivastava-g2.webp', cap: 'Kitchen with arched wrought-iron windows and wood-finish cabinets' },
      { src: 'images/srivastava-g3.webp', cap: 'Study with arched windows and built-in desk' },
      { src: 'images/srivastava-g4.webp', cap: 'Bedroom wardrobe in white and teal with open shelving' },
      { src: 'images/srivastava-g5.webp', cap: 'Hand-carved tree panel on a bedroom wall' },
      { src: 'images/srivastava-g6.webp', cap: 'Rooftop terrace with a jaali pergola and outdoor kitchen' }
    ],
    praveen: [
      { src: 'images/praveen-living.webp', cap: 'The Neela Praveen villa — Double-height living room with chandelier and marble feature wall' },
      { src: 'images/praveen-exterior.webp', cap: 'Street view of the Neela Praveen villa' },
      { src: 'images/praveen-g1.webp', cap: 'Rooftop terrace with a steel-and-glass pergola and jaali screen' },
      { src: 'images/praveen-g2.webp', cap: 'Staircase seen from above with glass railing and teak handrail' },
      { src: 'images/praveen-g3.webp', cap: 'Modular kitchen in teal and white' },
      { src: 'images/praveen-g4.webp', cap: 'Bedroom in soft blue with storage bed and wardrobe' },
      { src: 'images/praveen-g5.webp', cap: 'Bedroom with upholstered bed and full-height wardrobes' },
      { src: 'images/praveen-g6.webp', cap: 'Pooja room with teak frame and glass doors' }
    ],
    venkat: [
      { src: 'images/venkat-front.webp', cap: 'The Venkat residence — Front elevation with full-height glazing and timber panels' },
      { src: 'images/about-courtyard.webp', cap: 'Courtyard with a jaali screen wall and timber-framed sliding glass doors' },
      { src: 'images/venkat-g1.webp', cap: 'Double-height dining area with sculpted wall and open staircase' },
      { src: 'images/venkat-g2.webp', cap: 'Crystal chandelier in the double-height stairwell' },
      { src: 'images/venkat-g3.webp', cap: 'Kitchen in sage green with backlit glass cabinets' },
      { src: 'images/venkat-g4.webp', cap: 'Bedroom with upholstered headboard and cove lighting' },
      { src: 'images/venkat-g5.webp', cap: "Children's room with a cloud-shaped ceiling and colourful wardrobes" },
      { src: 'images/venkat-g6.webp', cap: 'Pooja room with carved jaali doors' }
    ],
    ganesh: [
      { src: 'images/ganesh-exterior.webp', cap: 'The Jai Ganesh residence from the street, with timber screens and a tiled roof canopy' },
      { src: 'images/ganesh-aerial.webp', cap: 'Aerial view of the Jai Ganesh residence among trees' },
      { src: 'images/ganesh-g1.webp', cap: 'Living room with marble TV wall and tall teak doors' },
      { src: 'images/ganesh-g2.webp', cap: 'Pooja unit with a cut-work mandala door' },
      { src: 'images/ganesh-g3.webp', cap: 'Staircase seen from above with a patterned railing' },
      { src: 'images/ganesh-g4.webp', cap: 'Main entrance with double teak doors' },
      { src: 'images/ganesh-g5.webp', cap: 'Covered terrace with a tiled roof canopy' },
      { src: 'images/ganesh-g6.webp', cap: 'Bedroom with full-height wardrobes' }
    ],
    shaswat: [
      { src: 'images/shaswat.webp', cap: 'The Shaswat Kumar residence at dusk, with a curved frame, glass balconies and rooftop solar' },
      { src: 'images/shaswat-g2.webp', cap: 'Courtyard corner with a red jaali block wall and a teak chair' },
      { src: 'images/shaswat-g3.webp', cap: 'Open veranda with a swing, built-in bench and blue tiled floor' },
      { src: 'images/shaswat-g4.webp', cap: 'Staircase with skylights and lit wall niches' },
      { src: 'images/shaswat-g5.webp', cap: 'Stair landing with a patterned steel railing and teak doors' }
    ],
    archive: [
      { src: 'images/venkateswarlu.webp', cap: 'The Neela Venkateswarlu villa from above — G + 3, 2,640 sq.ft, 2024' },
      { src: 'images/dhritiman-aerial.webp', cap: 'The Dhritiman villa from above — G + 2, 2,785 sq.ft, 2023' },
      { src: 'images/richard-living.webp', cap: 'Double-height living room with a floating staircase and glass railing' },
      { src: 'images/venkat-living.webp', cap: 'Living room with a coffered ceiling and timber-slat TV wall' }
    ],
    craft: [
      { src: 'images/teak-door.webp', cap: 'Hand-carved teak main door' },
      { src: 'images/staircase.webp', cap: 'Open staircase with glass railing' },
      { src: 'images/about-terrace.webp', cap: 'Rooftop terrace at dusk with a steel and glass pergola' }
    ]
  };

  Object.values(GALLERIES).forEach(gallery => {
    gallery.forEach(item => { item.src = refreshedSrc(item.src); });
  });

  /* Interactive package selector */
  const packageTabs = [...document.querySelectorAll('.package-tab')];
  const packageColumns = [...document.querySelectorAll('[data-col]')];
  const packageCurrentName = document.getElementById('packageCurrentName');
  const packageCurrentRate = document.getElementById('packageCurrentRate');
  const PACKAGE_RATES = {
    basic: { name: 'Basic', rate: '₹1,850 / sq.ft' },
    essential: { name: 'Essential', rate: '₹2,150 / sq.ft' },
    signature: { name: 'Signature', rate: '₹2,450 / sq.ft' },
    prestige: { name: 'Prestige', rate: '₹2,750 / sq.ft' }
  };

  function selectPackage(key) {
    const chosen = PACKAGE_RATES[key] || PACKAGE_RATES.signature;
    packageTabs.forEach(tab => {
      const active = tab.dataset.package === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    packageColumns.forEach(cell => cell.classList.toggle('is-selected', cell.dataset.col === key));
    if (packageCurrentName) packageCurrentName.textContent = chosen.name;
    if (packageCurrentRate) packageCurrentRate.textContent = chosen.rate;
  }

  packageTabs.forEach(tab => tab.addEventListener('click', () => selectPackage(tab.dataset.package)));

  /* ========================================================================
     Toast Notification Helper
     ======================================================================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ========================================================================
     Scroll Progress, Sticky Nav & Scroll Spy
     ======================================================================== */
  const progressBar = document.getElementById('progressBar');
  const siteNav = document.getElementById('siteNav');
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const spySections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean)
    .sort((a, b) => a.offsetTop - b.offsetTop);

  function onScroll() {
    const sc = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = max > 0 ? `${Math.min(100, (sc / max) * 100)}%` : '0%';
    }
    if (siteNav) {
      siteNav.classList.toggle('scrolled', sc > 24);
    }
    let current = '';
    const ordered = [...spySections].sort((a, b) => a.offsetTop - b.offsetTop);
    ordered.forEach(sec => {
      if (sc >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ========================================================================
     Mobile Drawer Navigation
     ======================================================================== */
  const drawer = document.getElementById('mobileDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function setDrawer(open) {
    document.body.classList.toggle('drawer-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    drawer.inert = !open;
    if (open) drawerClose.focus();
    else menuToggle.focus();
  }

  menuToggle.addEventListener('click', () => setDrawer(true));
  drawerClose.addEventListener('click', () => setDrawer(false));
  drawerBackdrop.addEventListener('click', () => setDrawer(false));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) setDrawer(false);
  });

  /* ========================================================================
     Interactive Hero Sketch <-> Built Comparator
     ======================================================================== */
  const compareRange = document.getElementById('compareRange');
  const compareOverlay = document.getElementById('compareOverlay');
  const compareDivider = document.getElementById('compareDivider');
  const compareHandle = document.getElementById('compareHandle');
  const tagLeft = document.getElementById('tagLeft');
  const tagRight = document.getElementById('tagRight');
  const viewButtons = [...document.querySelectorAll('.view-pills button')];

  function applySplit(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    compareRange.value = pct;
    compareOverlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    compareDivider.style.left = `${pct}%`;
    compareHandle.style.left = `${pct}%`;
    const edge = pct <= 2 || pct >= 98;
    compareDivider.style.opacity = edge ? '0' : '1';
    compareHandle.style.opacity = edge ? '0' : '1';
    tagLeft.style.opacity = pct < 12 ? '0' : '1';
    tagRight.style.opacity = pct > 88 ? '0' : '1';
    viewButtons.forEach(btn => {
      const target = Number(btn.dataset.split);
      btn.classList.toggle('active', Math.abs(target - pct) < 12);
    });
  }

  if (compareRange) {
    compareRange.addEventListener('input', e => applySplit(e.target.value));
    viewButtons.forEach(btn => {
      btn.addEventListener('click', () => applySplit(btn.dataset.split));
    });
    applySplit(48);
  }

  /* ========================================================================
     Portfolio Filter Pills
     ======================================================================== */
  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  const homeCards = [...document.querySelectorAll('.home-card')];

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      homeCards.forEach(card => {
        const tags = (card.dataset.tags || '').split(' ');
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ========================================================================
     More Homes Carousel
     ======================================================================== */
  const strip = document.getElementById('homesStrip');
  const stripPrev = document.getElementById('stripPrev');
  const stripNext = document.getElementById('stripNext');

  if (strip) {
    const getStep = () => {
      const first = strip.firstElementChild;
      return first ? first.getBoundingClientRect().width + 20 : 360;
    };
    stripPrev.addEventListener('click', () => strip.scrollBy({ left: -getStep(), behavior: 'smooth' }));
    stripNext.addEventListener('click', () => strip.scrollBy({ left: getStep(), behavior: 'smooth' }));
    strip.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') strip.scrollBy({ left: getStep(), behavior: 'smooth' });
      if (e.key === 'ArrowLeft') strip.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });
  }

  /* ========================================================================
     Lightbox Gallery Viewer
     ======================================================================== */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbCount = document.getElementById('lbCount');
  const lbThumbs = document.getElementById('lbThumbs');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let activeSet = [];
  let activeIdx = 0;
  let lastOpener = null;

  function renderLightbox() {
    if (!activeSet.length) return;
    const item = activeSet[activeIdx];
    lbImg.src = item.src;
    lbImg.alt = item.cap;
    lbCap.textContent = item.cap;
    lbCount.textContent = `${activeIdx + 1} / ${activeSet.length}`;
    lbThumbs.innerHTML = '';
    activeSet.forEach((it, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lb-thumb${idx === activeIdx ? ' active' : ''}`;
      btn.setAttribute('aria-label', `View photo ${idx + 1}`);
      const im = document.createElement('img');
      im.src = it.src;
      im.alt = '';
      btn.appendChild(im);
      btn.addEventListener('click', () => {
        activeIdx = idx;
        renderLightbox();
      });
      lbThumbs.appendChild(btn);
    });
  }

  function openGallery(name, index = 0, opener = null) {
    const items = GALLERIES[name];
    if (!items || !lb || !lb.showModal) return;
    activeSet = items;
    activeIdx = Math.max(0, Math.min(items.length - 1, index));
    lastOpener = opener;
    renderLightbox();
    lb.showModal();
  }

  function stepGallery(delta) {
    if (!activeSet.length) return;
    activeIdx = (activeIdx + delta + activeSet.length) % activeSet.length;
    renderLightbox();
  }

  document.querySelectorAll('.lb-trigger').forEach(el => {
    el.addEventListener('click', () => {
      openGallery(el.dataset.gallery, Number(el.dataset.index || 0), el);
    });
  });

  document.querySelectorAll('.lb-open-home').forEach(el => {
    el.addEventListener('click', () => {
      openGallery(el.dataset.gallery, 0, el);
    });
  });

  lbPrev.addEventListener('click', () => stepGallery(-1));
  lbNext.addEventListener('click', () => stepGallery(1));
  lbClose.addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close();
  });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') stepGallery(-1);
    if (e.key === 'ArrowRight') stepGallery(1);
  });
  lb.addEventListener('close', () => {
    lbImg.removeAttribute('src');
    if (lastOpener && lastOpener.focus) lastOpener.focus();
  });

  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) stepGallery(dx < 0 ? 1 : -1);
  });

  /* ========================================================================
     Ambient Film Play/Pause Toggle
     ======================================================================== */
  const filmVideo = document.getElementById('filmVideo');
  const filmToggle = document.getElementById('filmToggle');

  if (filmVideo && filmToggle) {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      filmVideo.pause();
      filmToggle.textContent = 'Play Film';
      filmToggle.setAttribute('aria-label', 'Play video');
    }
    filmToggle.addEventListener('click', () => {
      if (filmVideo.paused) {
        filmVideo.play().catch(() => {});
        filmToggle.textContent = 'Pause Film';
        filmToggle.setAttribute('aria-label', 'Pause video');
      } else {
        filmVideo.pause();
        filmToggle.textContent = 'Play Film';
        filmToggle.setAttribute('aria-label', 'Play video');
      }
    });
  }

  /* ========================================================================
     Interactive 5-Step Process
     ======================================================================== */
  const STEPS = [
    {
      title: 'Stage 01: Plot Visit & Free Consultation',
      desc: "We inspect your plot dimensions, soil conditions, road access and setback requirements in Bengaluru, then map your family's room needs and project budget."
    },
    {
      title: 'Stage 02: Architectural & Structural Design',
      desc: 'Our in-house architects and engineers produce detailed floor plans, structural drawings, electrical and plumbing layouts, plus a realistic 3D elevation before excavation begins.'
    },
    {
      title: 'Stage 03: BBMP / BDA Plan Approval Assistance',
      desc: 'We prepare compliant submission drawings and assist with BBMP or BDA plan submission and liaison. Government approval fees are paid separately and transparently.'
    },
    {
      title: 'Stage 04: Supervised Turnkey Construction',
      desc: 'Built using M25 ready-mix concrete, branded steel and cement with engineer supervision at every slab, masonry, plastering, waterproofing, flooring and finishing milestone.'
    },
    {
      title: 'Stage 05: Testing, Walkthrough & Key Handover',
      desc: 'Every home completes pressure-tested plumbing checks, a joint snag walkthrough, and formal handover backed by a 10-year waterproofing warranty and 1-year installation warranties.'
    }
  ];

  const stepCards = [...document.querySelectorAll('.step-card')];
  const stepDetailTitle = document.getElementById('stepDetailTitle');
  const stepDetailDesc = document.getElementById('stepDetailDesc');
  const stepDetailCta = document.getElementById('stepDetailCta');

  stepCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      stepCards.forEach(c => {
        const active = c === card;
        c.classList.toggle('active', active);
        c.setAttribute('aria-selected', String(active));
      });
      stepDetailTitle.textContent = STEPS[idx].title;
      stepDetailDesc.textContent = STEPS[idx].desc;
      if (stepDetailCta) {
        const n = String(idx + 1).padStart(2, '0');
        stepDetailCta.textContent = `Start Stage ${n} \u2192`;
      }
    });
  });

  /* ========================================================================
     FAQ Accordion
     ======================================================================== */
  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ========================================================================
     Copy Buttons (Phone & Email)
     ======================================================================== */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => (btn.textContent = prev), 1600);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  /* ========================================================================
     Lead Consultation Form -> WhatsApp & Email
     ======================================================================== */
  const leadForm = document.getElementById('leadForm');
  const submitEmailBtn = document.getElementById('submitEmail');

  function validateAndBuildMessage() {
    const nameEl = document.getElementById('fName');
    const phoneEl = document.getElementById('fPhone');
    const areaEl = document.getElementById('fArea');
    const sizeEl = document.getElementById('fSize');
    const whenEl = document.getElementById('fWhen');
    const visitEl = document.getElementById('fVisit');

    const name = nameEl.value.trim();
    const rawPhone = phoneEl.value.trim();
    const okName = name.length > 1;
    const okPhone = /^(\+?91)?[6-9]\d{9}$/.test(rawPhone.replace(/[\s-]/g, ''));

    nameEl.setAttribute('aria-invalid', String(!okName));
    document.getElementById('fNameErr').hidden = okName;
    phoneEl.setAttribute('aria-invalid', String(!okPhone));
    document.getElementById('fPhoneErr').hidden = okPhone;

    if (!okName || !okPhone) {
      (okName ? phoneEl : nameEl).focus();
      return null;
    }

    const lines = [
      "Hello YPL Constructions, I'd like a consultation.",
      `Name: ${name}`,
      `Phone: ${rawPhone}`,
      `Plot: ${areaEl.value.trim() || '-'} (${sizeEl.value})`,
      `Start: ${whenEl.value}`
    ];
    if (visitEl.checked) lines.push('Would like to visit a finished YPL Constructions home');
    return { name, body: lines.join('\n') };
  }

  leadForm.addEventListener('submit', e => {
    e.preventDefault();
    const data = validateAndBuildMessage();
    if (!data) return;
    const url = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(data.body)}`;
    window.open(url, '_blank', 'noopener');
    showToast('Opening WhatsApp chat with +91 99865 30333...');
  });

  submitEmailBtn.addEventListener('click', () => {
    const data = validateAndBuildMessage();
    if (!data) return;
    const subject = `YPL Constructions Consultation Request — ${data.name}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.body)}`;
    showToast('Opening your email app to richardrichs369@gmail.com...');
  });

  /* ========================================================================
     Scroll Reveal Animations
     ======================================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }
})();
