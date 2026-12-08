/* ================================================================
   Gallery — Adaptive Scroll
   Desktop  : JS drag-to-scroll with RAF parallax
   Mobile   : Native CSS overflow-x scroll + scroll-snap (CSS handles it)
              + native scroll event listener for parallax object-position

   DATA: Edit galleryData below to add / remove / reorder photos.
   Each row is self-contained — changing one row never affects another.
   ================================================================ */

var galleryMain = document.getElementById('gallery-main');

/* ---- Mobile detection ---- */
var MOBILE_BP = 900;
var coarseQuery = window.matchMedia ? window.matchMedia('(pointer: coarse)') : null;

function isMobile() {
  return window.innerWidth <= MOBILE_BP ||
    (coarseQuery && coarseQuery.matches);
}

/* ================================================================
   GALLERY DATA — Row-Based Configuration
   ----------------------------------------------------------------
   Each object in this array becomes one horizontal gallery row.

   For each image use ONE of:
     { src: 'gallery_photos/filename.jpg', alt: '...' }  ← local file
     { id: 'unsplash-photo-id',            alt: '...' }  ← Unsplash placeholder

   To add a photo to a row: add an object to that row's `images` array.
   To add a new row:        add a new object at the end of galleryData.
   To reorder rows:         cut-and-paste the row objects.
   ================================================================ */
var galleryData = [
  /* ── ROW 1 ─────────────────────────────────────────────────── */
  {
    title: 'Meemu Dhiggaru',
    images: [
      { src: 'gallery_photos/meemu/meemu-dhiggaru2.jpg', alt: 'meemu dhiggaru importance of keeping active for positive mental health' },
      { src: 'gallery_photos/meemu/meemu-dhiggaru.jpg', alt: 'meemu dhiggaru' },
      { src: 'gallery_photos/meemu/meemu-dhiggaru-workshop.jpg', alt: 'meemu dhiggaru a workshop for teachers on how they can further support special needs children' },
      { src: 'gallery_photos/meemu/meemu-dhiggaru-awareness.jpg', alt: 'meemu dhiggaru creating mental health awareness' },
      { src: 'gallery_photos/meemu/meemu-dhiggaru-students.jpg', alt: 'meemu dhiggaru the students said they have gained knowledge about mental health issues' },
      { src: 'gallery_photos/meemu/meemu-dhiggaru-students2.jpg', alt: 'meemu dhiggaru creating mental health awareness among students' },
      { src: 'gallery_photos/meemu/meemu-dhiggaru-honored.jpg', alt: 'meemu dhiggaru Honored me with these after the training programs to celebrate world mental health day 2022' }
    ]
  },

  {
    title: 'Hirilandhoo community development program',
    images: [
      { src: 'gallery_photos/hirilandhoo/hirilandhoo-workshop.jpg', alt: 'hirilandhoo  workshop' },
      { src: 'gallery_photos/hirilandhoo/hirilandhoo-community-members.jpg', alt: 'hirilandhoo community members says the awareness content went to their mind and heart' },
      { src: 'gallery_photos/hirilandhoo/hirilandhoo-students2.jpg', alt: 'hirilandhoo students appreciated the awareness program' },
      { src: 'gallery_photos/hirilandhoo/hirilandhoo-students.jpg', alt: 'hirilandhoo a mental health awareness worksop for students' },
      { src: 'gallery_photos/hirilandhoo/th-hirilandhoo-parents.jpg', alt: 'the hirilandhoo A free mental heath awareness workshop for parents' },
      { src: 'gallery_photos/hirilandhoo/hirilandhoo.jpg', alt: 'hirilandhoo honouring with gifts' },
      { src: 'gallery_photos/hirilandhoo/hirilandhoo-community.jpg', alt: 'hirilandhoo Community In dialogue on what can be done to improve the mental health of island community' }
    ]
  },

  {
    title: 'Trainings',
    images: [
      { src: 'gallery_photos/training-and-workshop/ba-atoll-fulhadhoo.jpg', alt: 'Ba Atoll Fulhadhoo and interactive session on mental health issues' },
      { src: 'gallery_photos/training-and-workshop/baa-atoll-kihaadhoo.jpg', alt: 'baa atoll kihaadhoo interactive session on mental health issues' },
      { src: 'gallery_photos/training-and-workshop/hdh-kulhudhifushi.jpg', alt: 'training of Hdh Kulhudhuhfushi Health care staff on Mental health first aid' },
      { src: 'gallery_photos/training-and-workshop/baa-dharavandhoo.jpg', alt: 'Baa Dharavandhoo A workshop on mental health awareness' },
      { src: 'gallery_photos/training-and-workshop/baa-eydhafushi.jpg', alt: 'Baa Eydhafushi a workshop on psychological first aid' },
      { src: 'gallery_photos/training-and-workshop/baa-eydhafushi2.jpg', alt: 'Baa Eydhafushi creating mental health awareness' },
      { src: 'gallery_photos/training-and-workshop/gdh-fiyoari.jpg', alt: 'Gdh Fiyoari the training content went to our head and heart' },
      { src: 'gallery_photos/training-and-workshop/gdh-fiyoree.jpg', alt: 'Gdh Fiyoree a training on mental health awareness' },
    ]
  },

  {
    title: 'Workshops',
    images: [
      { src: 'gallery_photos/training-and-workshop/gdh-thinadhoo.jpg', alt: 'Gdh Thinadhoo A workshop on mental health awareness for teachers' },
      { src: 'gallery_photos/training-and-workshop/hulhumale.jpg', alt: 'Hulhumale creating awareness on mental health and distrubuting my books 2022' },
      { src: 'gallery_photos/training-and-workshop/s-feydhoo.jpg', alt: 'S feydhoo A workshop on mental health awareness' },
      { src: 'gallery_photos/training-and-workshop/sh-foakaidhoo.jpg', alt: 'Sh Foakaidhoo a mental health awareness workshop' },
      { src: 'gallery_photos/training-and-workshop/sh-kanditheemu.jpg', alt: 'Free mental health awareness workshop in Sh Kanditheemu' },
      { src: 'gallery_photos/training-and-workshop/sh-kanditheemu2.jpg', alt: 'Sh Kanditheemu A mental health awareness workshop' },
      { src: 'gallery_photos/training-and-workshop/sh-kanitheemu-workshop.jpg', alt: 'sh kanitheemu a workshop for parents' },
      { src: 'gallery_photos/training-and-workshop/th-thimarafush.jpg', alt: 'Th Thimarafushi A workshop for teacher on mental health awareness' }
    ]
  },


  {
    title: 'Guest Speaker and Honouring ',
    images: [
      { src: 'gallery_photos/chief-guest/welcome-by-th-vandhoo.jpg', alt: 'a warm welcome by the th vandhoo' },
      { src: 'gallery_photos/chief-guest/welcome-by-ha-thuraakunu.jpg', alt: 'A warm welcome by ha thuraakunu island council and WDC members' },
      { src: 'gallery_photos/chief-guest/tv-show.jpg', alt: 'guest speaker of a tv show' },
      { src: 'gallery_photos/chief-guest/welcomed-by-ha-dhidhoo-wdc-members.jpg', alt: 'being welcomed by ha dhidhoo wdc members' },
      { src: 'gallery_photos/chief-guest/welcomed-by-student.jpg', alt: 'being welcomed by noonu atoll school student' },
      { src: 'gallery_photos/chief-guest/mps-chief-guest.jpg', alt: 'honoured to be chief guest for a recreational activity of mps' },
      { src: 'gallery_photos/chief-guest/himmafushi-drc.jpg', alt: 'recieved at himafushi DRC' },
      { src: 'gallery_photos/chief-guest/recognising.jpg', alt: 'recognising my volunteering of training for mps in kulhudhuhfushi' },
      { src: 'gallery_photos/chief-guest/distributing.jpg', alt: 'Th Thimarafushi Honored to distribute the awards' }
    ]
  },

  {
    images: [
      { src: 'gallery_photos/attendee/manchester.jpg', alt: 'at zachonis building the university of manchester' },
      { src: 'gallery_photos/attendee/mental-health-congress.jpg', alt: 'attended the world mental health congress london 2022' },
      { src: 'gallery_photos/attendee/run.jpg', alt: 'celebrating world mental health day by a run organized by mipstar' },
      { src: 'gallery_photos/attendee/londonuk.jpg', alt: 'making presentation in london uk' },
      { src: 'gallery_photos/attendee/run2.jpg', alt: 'mental health run organised by my institute' },
      { src: 'gallery_photos/attendee/colombo.jpg', alt: 'senior lecturer at cirp colombo a photo from classroom' },
      { src: 'gallery_photos/attendee/babcp.jpg', alt: 'attended babcp' },
    ]
  },

  {
    images: [
      { src: 'gallery_photos/conferences/I-CNCNC-Conference.jpg', alt: 'attended the i-cncnc conference' },
      { src: 'gallery_photos/conferences/panelist-i-cncnc.jpg', alt: 'panelists at the 1st i-cncnc conference' },
      { src: 'gallery_photos/attendee/celebrating-mipstar.jpg', alt: 'celebrating the launch of the mipstar' },
      { src: 'gallery_photos/chief-guest/staff.jpg', alt: 'as a chief guest for a mps staff recreational activity' },
      { src: 'gallery_photos/chief-guest/radio.jpg', alt: 'guest speaker at maldives national radio station, dhivedi raajjeyge adu, on mental health issues 2026' },
      { src: 'gallery_photos/chief-guest/giving-awards.jpg', alt: 'honouring psychology award winners of villa college by mipstar' },
      { src: 'gallery_photos/attendee/islands-service.jpg', alt: 'ha dhidhoo taking my services to the islands' }
    ]
  },

  {
    title: 'Awards and Recognition',
    images: [
      { src: 'gallery_photos/awards/superlative-services.jpeg', alt: 'awarded in appreciation of superlative services on "mental health and wellbeing" by npdp officers' },
      { src: 'gallery_photos/awards/student-session.jpeg', alt: 'awarded for conducting sessions for students and parents' },
      { src: 'gallery_photos/awards/srilankan-award.jpeg', alt: 'awarded by the srilankan community' },
      { src: 'gallery_photos/awards/mips.jpeg', alt: 'awarded by maldives institute for psychological services, training and research' },
      { src: 'gallery_photos/awards/maldives-police-service.jpeg', alt: 'in recognition of valuterring in facilitating mental health and wellbeing program for officers' },
      { src: 'gallery_photos/awards/kulhudhuffushi-police-award.jpeg', alt: 'psychological first aid and work life balance' }
    ]
  },

  {
    images: [
      { src: 'gallery_photos/awards/kulhudhuffushi-hospital.jpeg', alt: 'awarded for conducting stress management for the staff of the kulhudhuffushi regional hospital' },
      { src: 'gallery_photos/awards/ipcpap-lanka.jpeg', alt: 'helping towards the needy community' },
      { src: 'gallery_photos/awards/hirilandhoo-award.jpeg', alt: 'guiding hirilandhoo community' },
      { src: 'gallery_photos/awards/emdr.jpeg', alt: 'emdr therapy and coaching by natuional councelling soiety' },
      { src: 'gallery_photos/awards/awards.jpeg', alt: 'maldivian award on psychology' }
    ]
  },

  {
    title: 'Students',
    images: [
      { src: 'gallery_photos/student/signing-life-plan.jpg', alt: 'th thimarafushi students wanted me to sign their life plan document' },
      { src: 'gallery_photos/student/baa-dharavandhoo.jpg', alt: 'helping students at ba dharavandhoo' },
      { src: 'gallery_photos/student/noonu-atoll-student.jpg', alt: 'creating mental health awareness for noonu atoll school students' },
      { src: 'gallery_photos/student/kandoodhoo-student.jpg', alt: 'the kandoodhoo students made a life plan to remain in positive mental health' },
      { src: 'gallery_photos/student/student-mental.jpg', alt: 'moving the hearts and minds of young people and helping them realise the importance of being mentally fit and healthy' }

    ]
  },

  {
    title: 'Parents and Teachers',
    images: [
      { src: 'gallery_photos/for-parents-and-teachers/kulhudhuhfushi-program.jpg', alt: 'hdh kulhudhufushi training program' },
      { src: 'gallery_photos/for-parents-and-teachers/atoll-benefit.jpg', alt: 'noonu atoll a raised hand means they benefitted from the training' },
      { src: 'gallery_photos/for-parents-and-teachers/kandoodhoo-parents.jpg', alt: 'Th Kandhoodhoo parents say the mental health workshop content will remain in their hearts' },
      { src: 'gallery_photos/for-parents-and-teachers/kinbdihoo-parents.jpg', alt: 'Th Kinbdihoo parents will remain mindful of the mental health issues of their children' },
      { src: 'gallery_photos/for-parents-and-teachers/kinbidhoo-parents.jpg', alt: 'Th Kinbidhoo parents will keep mental health issues close to their heart' },
      { src: 'gallery_photos/for-parents-and-teachers/vandhoo-parents.jpg', alt: 'Th Vandhoo creating awareness on mental health issues' },
      { src: 'gallery_photos/for-parents-and-teachers/vandhoo-parents2.jpg', alt: 'Th Vandhoo parents says mental health remains close in their hearts' }
    ]
  },

  {
    title: 'Alumni and Guiding Lights',
    images: [
      { src: 'gallery_photos/alumni/dcs-student.jpg', alt: 'student of dcs giving lectuer to the new dcs students' },
      { src: 'gallery_photos/alumni/banjara-academy.jpg', alt: 'lecture at banjara academy for dcs students 2026' },
      { src: 'gallery_photos/alumni/banjara-academy2.jpg', alt: 'banjara academy bangalore' },
      { src: 'gallery_photos/alumni/first-work-place.jpg', alt: 'DRC Himmafushi was my first place of work in 2020' },
      { src: 'gallery_photos/teachs/nimhans.jpg', alt: 'spoke to students posted at family psychiatry unit nimhans about my journey in maldives in this profession' }
    ]
  },
  {
    images: [
      { src: 'gallery_photos/teachs/dr-darshan.jpg', alt: 'maldivian award on psychology' },
      { src: 'gallery_photos/teachs/anishah-shah.jpg', alt: 'with my teacher of psychology' },
      { src: 'gallery_photos/teachs/prof-suman.jpg', alt: 'With my Mphil Clinincal Psychology supervisor Prof Suman' },
      { src: 'gallery_photos/teachs/gillian-haddock.jpg', alt: 'With my Phd Supervisor Professor Gillian Haddock at The University of Manchester' },
      { src: 'gallery_photos/teachs/prathima-murty.jpg', alt: 'With Prof Prathima Murthy my Professor in Mphil and International Consultant for RSA drug abuse Maldives' },
      { src: 'gallery_photos/teachs/prof-romate-john.jpg', alt: 'With Professor Romate John who was my supervisor of my Msc Clinical Psychology Bangalore University' }
    ]
  }
];

/* ================================================================
   RENDERING ENGINE — reads galleryData; no manual indexes needed
   ================================================================ */
var buildUnsplashUrl = function (id, width, quality) {
  return 'https://images.unsplash.com/photo-' + id +
    '?auto=format&fit=crop&w=' + (width || 1200) + '&q=' + (quality || 72);
};

var createImageNode = function (data, isEager) {
  var img = document.createElement('img');
  img.className = 'image';
  img.alt = data.alt;
  img.draggable = false;
  img.width = 480;
  img.height = 680;
  img.loading = isEager ? 'eager' : 'lazy';
  img.decoding = 'async';

  if (data.src) {
    /* Local file — use path directly */
    img.src = data.src;
  } else {
    /* Unsplash placeholder */
    img.src = buildUnsplashUrl(data.id, 1200, 72);
    img.srcset = buildUnsplashUrl(data.id, 600, 70) + ' 600w, ' +
      buildUnsplashUrl(data.id, 1200, 72) + ' 1200w';
    img.sizes = '(max-width: 900px) 75vw, 34vmin';
  }
  return img;
};

/* ---- Build rows from galleryData ---- */
var trackStates = [];

var createNavButton = function (direction, title) {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gallery-nav-btn ' + direction;
  btn.setAttribute('aria-label', (direction === 'prev' ? 'Scroll left in ' : 'Scroll right in ') + title);
  btn.innerHTML = direction === 'prev'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  return btn;
};

for (var r = 0; r < galleryData.length; r++) {
  var rowConfig = galleryData[r];

  var rowEl = document.createElement('div');
  rowEl.className = 'gallery-row';

  var titleEl = document.createElement('h2');
  titleEl.className = 'row-title';
  titleEl.textContent = rowConfig.title;
  rowEl.appendChild(titleEl);

  var trackWrap = document.createElement('div');
  trackWrap.className = 'track-wrap';

  var prevBtn = createNavButton('prev', rowConfig.title);
  var nextBtn = createNavButton('next', rowConfig.title);

  var trackEl = document.createElement('div');
  trackEl.className = 'image-track';
  trackEl.setAttribute('data-row', r);

  var frag = document.createDocumentFragment();
  var rowImages = rowConfig.images;
  for (var i = 0; i < rowImages.length; i++) {
    var isEager = r === 0 && i < 2;
    frag.appendChild(createImageNode(rowImages[i], isEager));
  }
  trackEl.appendChild(frag);
  trackWrap.appendChild(prevBtn);
  trackWrap.appendChild(trackEl);
  trackWrap.appendChild(nextBtn);
  rowEl.appendChild(trackWrap);
  galleryMain.appendChild(rowEl);

  trackStates.push({
    el: trackEl, prevBtn: prevBtn, nextBtn: nextBtn,
    dragged: false, pointerDownAt: 0,
    prevPercentage: 0, targetPercentage: 0, currentPercentage: 0,
    rafId: null, scrollRafId: null
  });
}

/* ================================================================
   DESKTOP — drag helpers
   ================================================================ */
var clamp = function (num, min, max) { return Math.max(min, Math.min(num, max)); };

var createRenderer = function (state) {
  return function render() {
    state.currentPercentage += (state.targetPercentage - state.currentPercentage) * 0.14;
    if (Math.abs(state.targetPercentage - state.currentPercentage) < 0.01) {
      state.currentPercentage = state.targetPercentage;
    }
    state.el.style.transform = 'translateX(' + state.currentPercentage + '%)';
    var objectX = 100 + state.currentPercentage;
    var imgs = state.el.getElementsByClassName('image');
    for (var j = 0; j < imgs.length; j++) {
      imgs[j].style.objectPosition = objectX + '% center';
    }
    state.rafId = (state.currentPercentage !== state.targetPercentage)
      ? requestAnimationFrame(render) : null;
  };
};

var scheduleRender = function (state) {
  if (state.rafId === null) {
    state.rafId = requestAnimationFrame(createRenderer(state));
  }
};

/* Reset a track to neutral mobile state */
var resetTrackForMobile = function (state) {
  if (state.rafId !== null) { cancelAnimationFrame(state.rafId); state.rafId = null; }
  state.el.style.transform = 'translateX(0%)';
  state.el.style.touchAction = 'pan-x pan-y';
  state.targetPercentage = state.currentPercentage = state.prevPercentage = 0;
  var imgs = state.el.getElementsByClassName('image');
  for (var k = 0; k < imgs.length; k++) { imgs[k].style.objectPosition = ''; }
};

/* ---- Button scroll helper ---- */
var DESKTOP_STEP_PCT = 25;

var updateNavButtons = function (state) {
  if (!state.prevBtn || !state.nextBtn) return;
  if (isMobile()) {
    var track = state.el;
    var maxScroll = track.scrollWidth - track.clientWidth;
    state.prevBtn.disabled = track.scrollLeft <= 2;
    state.nextBtn.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
  } else {
    state.prevBtn.disabled = state.targetPercentage >= -0.01;
    state.nextBtn.disabled = state.targetPercentage <= -99.99;
  }
};

var scrollTrackBy = function (state, direction) {
  /* direction: -1 = next (scroll right), +1 = prev (scroll left) */
  if (isMobile()) {
    var delta = state.el.clientWidth * 0.75 * -direction;
    state.el.scrollBy({ left: delta, behavior: 'smooth' });
    return;
  }
  state.targetPercentage = clamp(state.targetPercentage + (direction * DESKTOP_STEP_PCT), -100, 0);
  state.prevPercentage = state.targetPercentage;
  scheduleRender(state);
  updateNavButtons(state);
};

trackStates.forEach(function (state) {
  state.prevBtn.addEventListener('click', function () { scrollTrackBy(state, 1); });
  state.nextBtn.addEventListener('click', function () { scrollTrackBy(state, -1); });
  updateNavButtons(state);
});

/* ---- Drag listeners (desktop only) ---- */
var activeState = null;

galleryMain.addEventListener('pointerdown', function (e) {
  if (isMobile()) return;
  var track = e.target.closest('.image-track');
  if (!track) return;
  activeState = trackStates[parseInt(track.getAttribute('data-row'), 10)];
  activeState.dragged = false;
  activeState.pointerDownAt = e.clientX;
});

window.addEventListener('pointerup', function () {
  if (!activeState) return;
  activeState.pointerDownAt = 0;
  activeState.prevPercentage = activeState.targetPercentage;
  updateNavButtons(activeState);
  activeState = null;
});

window.addEventListener('pointermove', function (e) {
  if (isMobile() || !activeState || !activeState.pointerDownAt) return;
  var delta = activeState.pointerDownAt - e.clientX;
  if (Math.abs(delta) > 4) activeState.dragged = true;
  var pct = (delta / (window.innerWidth / 2)) * -100;
  activeState.targetPercentage = clamp(activeState.prevPercentage + pct, -100, 0);
  scheduleRender(activeState);
  updateNavButtons(activeState);
});

/* ================================================================
   MOBILE — native scroll parallax
   Mirrors the desktop object-position effect on touch devices using
   the native CSS overflow-x scroll position as the input signal.
   ================================================================ */
trackStates.forEach(function (state) {
  state.el.addEventListener('scroll', function () {
    if (!isMobile()) return;
    if (state.scrollRafId) return; /* throttle to one frame per scroll event */
    state.scrollRafId = requestAnimationFrame(function () {
      state.scrollRafId = null;
      var track = state.el;
      var maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;
      /* scrollPct: 0 (leftmost) → 100 (rightmost) */
      var scrollPct = (track.scrollLeft / maxScroll) * 100;
      /* Map scroll 0–100 → objectPosition 100% → 0%
         (start fully right, shift left as user swipes left, mimicking desktop) */
      var objectX = 100 - scrollPct;
      var imgs = track.getElementsByClassName('image');
      for (var j = 0; j < imgs.length; j++) {
        imgs[j].style.objectPosition = objectX + '% center';
      }
      updateNavButtons(state);
    });
  }, { passive: true });
});

/* ---- Resize handler — reset if crossing mobile breakpoint ---- */
var lastMobileState = isMobile();
window.addEventListener('resize', function () {
  var nowMobile = isMobile();
  if (nowMobile && !lastMobileState) { trackStates.forEach(resetTrackForMobile); }
  trackStates.forEach(updateNavButtons);
  lastMobileState = nowMobile;
});

/* ---- Entrance animation ---- */
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });
  trackStates.forEach(function (s) { io.observe(s.el); });
} else {
  trackStates.forEach(function (s) { s.el.classList.add('visible'); });
}

/* ---- Lightbox ---- */
var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightbox-img');
var lightboxClose = document.querySelector('.lightbox-close');

var closeLightbox = function () {
  lightbox.classList.remove('active');
  document.body.classList.remove('lightbox-open');
};

/*
 * Click/tap handler — works on both desktop and mobile.
 * Native scroll fires 'click' on tap-without-drag, so lightbox
 * opens correctly. Desktop drags are suppressed via state.dragged.
 */
galleryMain.addEventListener('click', function (e) {
  var img = e.target.closest('.image');
  if (!img) return;
  var track = img.closest('.image-track');
  if (!track) return;
  var state = trackStates[parseInt(track.getAttribute('data-row'), 10)];
  if (!isMobile() && state.dragged) return;   /* desktop: suppress if dragged */
  lightbox.classList.add('active');
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  document.body.classList.add('lightbox-open');
});

lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
if (lightboxClose) { lightboxClose.addEventListener('click', closeLightbox); }
window.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

/* Initial desktop render */
if (!isMobile()) { scheduleRender(trackStates[0]); }
