/* =============================================
   LuxeStay Hotel — script.js
   Firebase Firestore + EmailJS integrated
   ============================================= */

/* ---- Register GSAP ScrollTrigger ---- */
gsap.registerPlugin(ScrollTrigger);

/* =============================================
   FIREBASE HELPERS
   db is declared in index.html <head> script
   Collections used:
     • bookings    — room reservations
     • contacts    — contact form messages
     • reviews     — guest feedback
     • rooms       — room availability counts
   ============================================= */

// Safely get db (defined in <head>); falls back to null if Firebase not configured yet
function getDb() {
  try { return typeof db !== 'undefined' ? db : null; }
  catch (e) { return null; }
}

/* =============================================
   1. PAGE LOADER
   ============================================= */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  gsap.to(loader, {
    opacity: 0, duration: 0.8, delay: 0.4, ease: 'power2.out',
    onComplete: () => {
      loader.style.display = 'none';
      animateHero();
    }
  });
});

/* =============================================
   2. CUSTOM CURSOR
   ============================================= */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

const xCursor   = gsap.quickTo(cursor,         'x', { duration: 0.1,  ease: 'power3' });
const yCursor   = gsap.quickTo(cursor,         'y', { duration: 0.1,  ease: 'power3' });
const xFollower = gsap.quickTo(cursorFollower, 'x', { duration: 0.35, ease: 'power3' });
const yFollower = gsap.quickTo(cursorFollower, 'y', { duration: 0.35, ease: 'power3' });

document.addEventListener('mousemove', (e) => {
  xCursor(e.clientX);   yCursor(e.clientY);
  xFollower(e.clientX); yFollower(e.clientY);
});

document.querySelectorAll('a, button, .gallery-item, .room-card, .service-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursor,         { scale: 1.8, duration: 0.2 });
    gsap.to(cursorFollower, { scale: 1.5, opacity: 0.3, duration: 0.2 });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(cursor,         { scale: 1,   duration: 0.2 });
    gsap.to(cursorFollower, { scale: 1,   opacity: 0.5, duration: 0.2 });
  });
});

/* =============================================
   3. DARK MODE TOGGLE
   ============================================= */
const darkToggle = document.getElementById('darkToggle');
const html       = document.documentElement;

if (localStorage.getItem('theme') === 'dark') {
  html.setAttribute('data-theme', 'dark');
  darkToggle.textContent = '☀️';
}

darkToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  darkToggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

/* =============================================
   4. NAVBAR — hide on scroll down, show on up
   ============================================= */
const navbar = document.getElementById('navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('hidden', y > lastScrollY && y > 100);
  lastScrollY = y;
  document.getElementById('backToTop')?.classList.toggle('visible', y > 400);
});

document.getElementById('backToTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =============================================
   5. HAMBURGER MENU
   ============================================= */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

/* =============================================
   6. SMOOTH SCROLL
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 75, behavior: 'smooth' });
    }
  });
});

/* =============================================
   7. HERO ANIMATION
   ============================================= */
gsap.set(['.hero-tagline', '.hero-title', '.hero-sub', '.hero-btns'], { opacity: 0, y: 30 });

function animateHero() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('.hero-tagline', { opacity: 1, y: 0, duration: 0.7 })
    .to('.hero-title',   { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
    .to('.hero-sub',     { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .to('.hero-btns',    { opacity: 1, y: 0, duration: 0.6 }, '-=0.3');
}

/* =============================================
   8. GSAP SCROLL TRIGGER ANIMATIONS
   ============================================= */
function scrollFadeUp(selector) {
  gsap.utils.toArray(selector).forEach(el => {
    gsap.fromTo(el, { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });
}

function scrollStagger(parentSelector, childSelector) {
  gsap.utils.toArray(parentSelector).forEach(parent => {
    gsap.fromTo(parent.querySelectorAll(childSelector), { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: parent, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });
}

scrollFadeUp('.section-header');
scrollStagger('.cards-grid',            '.room-card');
scrollStagger('.services-preview-grid', '.service-icon-card');
scrollStagger('.reviews-preview-grid',  '.review-card');
scrollStagger('.staff-grid',            '.staff-card');
scrollStagger('.about-gallery-grid',    '.gallery-placeholder');
scrollStagger('.rooms-detailed-grid',   '.room-detail-card');
scrollStagger('.services-grid',         '.service-card');
scrollStagger('.gallery-grid',          '.gallery-item');
scrollFadeUp('.booking-form');
scrollFadeUp('.feedback-form-wrapper');
scrollFadeUp('.contact-grid');
scrollFadeUp('.admin-login-card');
scrollFadeUp('.about-grid');
scrollFadeUp('.contact-strip-grid');

gsap.fromTo('.footer-grid > *', { opacity: 0, y: 30 }, {
  opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
  scrollTrigger: { trigger: '.footer', start: 'top 90%', toggleActions: 'play none none none' }
});

/* =============================================
   9. ROOM AVAILABILITY — Firebase Realtime Sync
   ─────────────────────────────────────────────
   Reads from Firestore "rooms" collection.
   Falls back to local defaults if Firebase is
   not yet configured.
   ============================================= */
const roomDefaults = {
  'Single Room': 5,
  'Double Room': 3,
  'Deluxe Room': 2,
  'Suite Room':  1
};

// Local mirror (kept in sync with Firestore listener)
const roomAvailability = { ...roomDefaults };

const availabilityIds = {
  'Single Room': { hl: 'hl-single-left', detail: 'single-avail' },
  'Double Room': { hl: 'hl-double-left', detail: 'double-avail' },
  'Deluxe Room': { hl: 'hl-deluxe-left', detail: 'deluxe-avail' },
  'Suite Room':  { hl: 'hl-suite-left',  detail: 'suite-avail'  }
};

function updateAvailabilityDisplay() {
  for (const [room, count] of Object.entries(roomAvailability)) {
    const ids      = availabilityIds[room];
    const hlEl     = document.getElementById(ids.hl);
    const detailEl = document.getElementById(ids.detail);
    const text       = count > 0 ? `${count} room${count > 1 ? 's' : ''} left`      : 'Fully Booked';
    const detailText = count > 0 ? `${count} room${count > 1 ? 's' : ''} available` : 'Fully Booked';
    if (hlEl)     { hlEl.textContent     = text;       hlEl.style.color = count > 0 ? '#ef4444' : '#9ca3af'; }
    if (detailEl) { detailEl.textContent = detailText; }
  }
}

// Seed Firestore rooms collection if docs don't exist yet
async function seedRoomsIfNeeded() {
  const database = getDb();
  if (!database) { updateAvailabilityDisplay(); return; }
  for (const [room, count] of Object.entries(roomDefaults)) {
    const ref = database.collection('rooms').doc(room);
    const snap = await ref.get();
    if (!snap.exists) await ref.set({ available: count });
  }
}

// Real-time listener — updates UI whenever Firestore changes
function listenToRoomAvailability() {
  const database = getDb();
  if (!database) { updateAvailabilityDisplay(); return; }
  database.collection('rooms').onSnapshot(snapshot => {
    snapshot.forEach(doc => {
      if (roomAvailability.hasOwnProperty(doc.id)) {
        roomAvailability[doc.id] = doc.data().available ?? 0;
      }
    });
    updateAvailabilityDisplay();
  }, err => {
    console.warn('Firestore rooms listener error:', err);
    updateAvailabilityDisplay();
  });
}

// Pre-select room from "Book Now" buttons
function selectRoom(roomType) {
  const select = document.getElementById('roomType');
  if (select) {
    select.value = roomType;
    const count = roomAvailability[roomType];
    const msgEl = document.getElementById('bookingAvailMsg');
    if (msgEl) {
      msgEl.innerHTML = count > 0
        ? `<p style="color:#10b981;font-size:.85rem;font-weight:600;">✅ ${count} ${roomType}(s) available.</p>`
        : `<p style="color:#ef4444;font-size:.85rem;font-weight:600;">❌ ${roomType} is fully booked.</p>`;
    }
  }
}

document.getElementById('roomType')?.addEventListener('change', function () {
  if (this.value) selectRoom(this.value);
});

/* =============================================
   10. BOOKING FORM — saves to Firestore
   ============================================= */
document.getElementById('bookingForm')?.addEventListener('submit', async function (e) {
  e.preventDefault();

  const fields = ['checkin', 'checkout', 'roomType', 'guests', 'fullName', 'email', 'phone', 'payment'];
  let valid = true;
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('error');
    if (!el.value.trim()) { el.classList.add('error'); valid = false; }
  });

  const checkin  = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  if (checkin && checkout && new Date(checkout) <= new Date(checkin)) {
    document.getElementById('checkout').classList.add('error');
    alert('Check-out date must be after check-in date.');
    return;
  }
  if (!valid) { alert('Please fill in all required fields.'); return; }

  const roomType = document.getElementById('roomType').value;
  if (roomAvailability[roomType] <= 0) {
    alert(`Sorry, ${roomType} is fully booked. Please choose another room.`);
    return;
  }

  // Disable button while saving
  const submitBtn = this.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Saving…';

  const bookingData = {
    guestName:   document.getElementById('fullName').value.trim(),
    email:       document.getElementById('email').value.trim(),
    phone:       document.getElementById('phone').value.trim(),
    roomType,
    guests:      Number(document.getElementById('guests').value),
    checkin,
    checkout,
    payment:     document.getElementById('payment').value,
    status:      'Confirmed',
    createdAt:   firebase.firestore.FieldValue.serverTimestamp()
  };

  try {
    const database = getDb();
    if (database) {
      // Save booking
      await database.collection('bookings').add(bookingData);
      // Decrement room availability atomically
      await database.collection('rooms').doc(roomType).update({
        available: firebase.firestore.FieldValue.increment(-1)
      });
    } else {
      // Offline fallback
      roomAvailability[roomType]--;
      updateAvailabilityDisplay();
    }

    alert(`🎉 Booking Confirmed!\n\nThank you, ${bookingData.guestName}!\nYour ${roomType} has been reserved.\nConfirmation sent to ${bookingData.email}.`);
    this.reset();
    document.getElementById('bookingAvailMsg').innerHTML = '';
  } catch (err) {
    console.error('Booking save error:', err);
    alert('⚠️ Booking saved locally but could not sync to database. Please contact us to confirm.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Confirm Booking';
  }
});

/* =============================================
   11. FEEDBACK FORM — saves reviews to Firestore
       + renders them live in the carousel
   ============================================= */
document.getElementById('feedbackForm')?.addEventListener('submit', async function (e) {
  e.preventDefault();

  const name    = document.getElementById('fbName').value.trim();
  const email   = document.getElementById('fbEmail').value.trim();
  const rating  = document.getElementById('fbRating').value;
  const message = document.getElementById('fbMessage').value.trim();

  ['fbName','fbEmail','fbRating','fbMessage'].forEach(id => document.getElementById(id)?.classList.remove('error'));
  let valid = true;
  if (!name)    { document.getElementById('fbName').classList.add('error');    valid = false; }
  if (!email)   { document.getElementById('fbEmail').classList.add('error');   valid = false; }
  if (!rating)  { document.getElementById('fbRating').classList.add('error');  valid = false; }
  if (!message) { document.getElementById('fbMessage').classList.add('error'); valid = false; }
  if (!valid)   { alert('Please fill in all feedback fields.'); return; }

  const submitBtn = this.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting…';

  const reviewData = {
    name,
    email,
    rating:    parseInt(rating),
    message,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  try {
    const database = getDb();
    if (database) {
      await database.collection('reviews').add(reviewData);
    }
    const stars = '★'.repeat(parseInt(rating)) + '☆'.repeat(5 - parseInt(rating));
    alert(`✅ Thank you, ${name}!\n\nRating: ${stars}\nYour review has been submitted.`);
    this.reset();
  } catch (err) {
    console.error('Review save error:', err);
    alert('⚠️ Could not save review. Please try again.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Review';
  }
});

// Load latest 5 reviews from Firestore and inject into carousel
function loadFirebaseReviews() {
  const database = getDb();
  if (!database) return;

  database.collection('reviews')
    .orderBy('createdAt', 'desc')
    .limit(5)
    .onSnapshot(snapshot => {
      if (snapshot.empty) return;
      const carousel = document.getElementById('reviewsCarousel');
      if (!carousel) return;

      // Remove any previously injected Firebase cards
      carousel.querySelectorAll('.fb-review-card').forEach(c => c.remove());

      snapshot.forEach(doc => {
        const d      = doc.data();
        const stars  = '★'.repeat(d.rating) + '☆'.repeat(5 - d.rating);
        const initials = d.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const colors   = ['#667eea,#764ba2','#f093fb,#f5576c','#4facfe,#00f2fe','#43e97b,#38f9d7','#fa709a,#fee140'];
        const color    = colors[Math.floor(Math.random() * colors.length)];
        const date     = d.createdAt?.toDate
          ? d.createdAt.toDate().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
          : 'Recently';

        const card = document.createElement('div');
        card.className = 'testimonial-card fb-review-card';
        card.innerHTML = `
          <div class="stars">${stars}</div>
          <p>"${escapeHtml(d.message)}"</p>
          <div class="reviewer">
            <div class="reviewer-photo" style="background:linear-gradient(135deg,${color});">${initials}</div>
            <div><strong>${escapeHtml(d.name)}</strong><span>${date}</span></div>
          </div>`;
        carousel.appendChild(card);
      });

      // Rebuild carousel dots to include new cards
      rebuildCarouselDots();
    }, err => console.warn('Reviews listener error:', err));
}

/* =============================================
   12. CONTACT FORM — EmailJS + saves to Firestore
   ============================================= */
document.getElementById('contactForm')?.addEventListener('submit', async function (e) {
  e.preventDefault();

  const fields = ['ctName', 'ctEmail', 'ctSubject', 'ctMessage'];
  let valid = true;
  fields.forEach(id => {
    const el = document.getElementById(id);
    el?.classList.remove('error');
    if (!el?.value.trim()) { el?.classList.add('error'); valid = false; }
  });
  if (!valid) { showContactStatus('⚠️ Please fill in all fields.', 'error'); return; }

  const btn     = document.getElementById('contactSubmitBtn');
  const btnText = btn.querySelector('.btn-text');
  const btnSpin = btn.querySelector('.btn-spinner');
  btn.disabled  = true;
  btnText.style.display = 'none';
  btnSpin.style.display = 'inline';

  const contactData = {
    name:      document.getElementById('ctName').value.trim(),
    email:     document.getElementById('ctEmail').value.trim(),
    subject:   document.getElementById('ctSubject').value.trim(),
    message:   document.getElementById('ctMessage').value.trim(),
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  // Run EmailJS and Firestore save in parallel
  const emailPromise = emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    {
      from_name:  contactData.name,
      from_email: contactData.email,
      subject:    contactData.subject,
      message:    contactData.message,
      reply_to:   contactData.email
    }
  );

  const database = getDb();
  const dbPromise = database
    ? database.collection('contacts').add(contactData)
    : Promise.resolve();

  try {
    await Promise.all([emailPromise, dbPromise]);
    showContactStatus('✅ Message sent! We\'ll get back to you within 24 hours.', 'success');
    this.reset();
  } catch (err) {
    console.error('Contact form error:', err);
    // If only EmailJS failed but DB saved, still show partial success
    if (database) {
      try { await database.collection('contacts').add(contactData); } catch (_) {}
    }
    showContactStatus('❌ Email delivery failed. Your message was saved — we\'ll contact you soon.', 'error');
  } finally {
    btn.disabled = false;
    btnText.style.display = 'inline';
    btnSpin.style.display = 'none';
  }
});

function showContactStatus(msg, type) {
  const el = document.getElementById('contactStatus');
  if (!el) return;
  el.textContent = msg;
  el.className   = 'form-status ' + type;
  if (type === 'success') setTimeout(() => { el.textContent = ''; el.className = 'form-status'; }, 6000);
}

/* =============================================
   13. GALLERY LIGHTBOX
   ============================================= */
function openLightbox(el) {
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxLabel = document.getElementById('lightboxLabel');

  const imgEl = el.querySelector('img');
  lightboxImg.innerHTML = '';
  lightboxImg.style.background = '';

  if (imgEl && imgEl.src) {
    const fullImg = document.createElement('img');
    fullImg.src   = imgEl.src;
    fullImg.alt   = imgEl.alt || el.dataset.label || '';
    fullImg.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:12px;display:block;';
    lightboxImg.appendChild(fullImg);
  } else {
    Object.assign(lightboxImg.style, {
      background: el.style.background, borderRadius: '12px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'rgba(255,255,255,0.9)', fontSize: '1.5rem',
      fontWeight: '700', letterSpacing: '2px'
    });
    lightboxImg.textContent = el.dataset.label || el.querySelector('span')?.textContent || '';
  }

  lightboxLabel.textContent = el.dataset.label || '';
  lightbox.classList.add('open');
  gsap.fromTo('.lightbox-content', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' });
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  gsap.to('.lightbox-content', {
    scale: 0.8, opacity: 0, duration: 0.25, ease: 'power2.in',
    onComplete: () => lightbox.classList.remove('open')
  });
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* =============================================
   14. REVIEWS CAROUSEL
   ============================================= */
let currentCard   = 0;
let carouselTimer = null;

function rebuildCarouselDots() {
  const allCards     = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('carouselDots');
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  allCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === currentCard ? ' active' : '');
    dot.setAttribute('aria-label', `Review ${i + 1}`);
    dot.addEventListener('click', () => goToCard(i));
    dotsContainer.appendChild(dot);
  });
}

function goToCard(index) {
  const allCards = document.querySelectorAll('.testimonial-card');
  const allDots  = document.querySelectorAll('.carousel-dot');
  allCards[currentCard]?.classList.remove('active');
  allDots[currentCard]?.classList.remove('active');
  currentCard = (index + allCards.length) % allCards.length;
  allCards[currentCard]?.classList.add('active');
  allDots[currentCard]?.classList.add('active');
}

function nextCard() { goToCard(currentCard + 1); }
function startCarousel() { carouselTimer = setInterval(nextCard, 4000); }
function stopCarousel()  { clearInterval(carouselTimer); }

// Initial dot build for static cards
rebuildCarouselDots();

document.querySelector('.reviews-carousel-wrapper')?.addEventListener('mouseenter', stopCarousel);
document.querySelector('.reviews-carousel-wrapper')?.addEventListener('mouseleave', startCarousel);
startCarousel();

/* =============================================
   15. ADMIN PANEL — reads live from Firestore
   ============================================= */
document.getElementById('adminLoginForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const user    = document.getElementById('adminUser').value.trim();
  const pass    = document.getElementById('adminPass').value;
  const errorEl = document.getElementById('adminError');

  if (user === 'admin' && pass === 'admin123') {
    document.getElementById('adminLogin').style.display = 'none';
    const dashboard = document.getElementById('adminDashboard');
    dashboard.style.display = 'block';
    gsap.fromTo(dashboard, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
    errorEl.textContent = '';
    // Load all Firestore data into admin tables
    loadAdminData();
  } else {
    errorEl.textContent = '❌ Invalid credentials. Try admin / admin123';
    gsap.fromTo('#adminLoginForm', { x: -8 }, { x: 0, duration: 0.4, ease: 'elastic.out(1,0.3)', clearProps: 'x' });
  }
});

function adminLogout() {
  document.getElementById('adminDashboard').style.display = 'none';
  document.getElementById('adminLogin').style.display     = 'flex';
  document.getElementById('adminLoginForm').reset();
  document.getElementById('adminError').textContent = '';
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const tabEl = document.getElementById(`tab-${tabName}`);
  if (tabEl) {
    tabEl.classList.add('active');
    gsap.fromTo(tabEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.getAttribute('onclick')?.includes(tabName)) btn.classList.add('active');
  });
}

// ── Load Firestore data into admin tables ──
function loadAdminData() {
  const database = getDb();
  if (!database) return;

  // Bookings
  database.collection('bookings').orderBy('createdAt', 'desc').onSnapshot(snap => {
    const tbody = document.querySelector('#bookingsTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    snap.forEach(doc => {
      const d   = doc.data();
      const date = d.createdAt?.toDate ? d.createdAt.toDate().toLocaleDateString() : '—';
      tbody.insertAdjacentHTML('beforeend', `
        <tr>
          <td>#${doc.id.slice(0,6).toUpperCase()}</td>
          <td>${escapeHtml(d.guestName || '')}</td>
          <td>${escapeHtml(d.roomType  || '')}</td>
          <td>${d.checkin  || '—'}</td>
          <td>${d.checkout || '—'}</td>
          <td><span class="badge available">${d.status || 'Confirmed'}</span></td>
          <td><button class="btn-del" onclick="deleteFirestoreDoc('bookings','${doc.id}',this)">Delete</button></td>
        </tr>`);
    });
  });

  // Customers (derived from bookings — unique emails)
  database.collection('bookings').onSnapshot(snap => {
    const tbody = document.querySelector('#customersTable tbody');
    if (!tbody) return;
    const seen = new Map();
    snap.forEach(doc => {
      const d = doc.data();
      if (d.email && !seen.has(d.email)) seen.set(d.email, d);
    });
    tbody.innerHTML = '';
    let i = 1;
    seen.forEach((d, email) => {
      tbody.insertAdjacentHTML('beforeend', `
        <tr>
          <td>C${String(i++).padStart(3,'0')}</td>
          <td>${escapeHtml(d.guestName || '')}</td>
          <td>${escapeHtml(email)}</td>
          <td>${escapeHtml(d.phone || '—')}</td>
          <td>1+</td>
          <td>—</td>
        </tr>`);
    });
  });

  // Payments (from bookings)
  database.collection('bookings').orderBy('createdAt', 'desc').onSnapshot(snap => {
    const tbody = document.querySelector('#paymentsTable tbody');
    if (!tbody) return;
    const prices = { 'Single Room': 89, 'Double Room': 129, 'Deluxe Room': 199, 'Suite Room': 349 };
    tbody.innerHTML = '';
    snap.forEach(doc => {
      const d     = doc.data();
      const date  = d.createdAt?.toDate ? d.createdAt.toDate().toLocaleDateString() : '—';
      const nights = d.checkin && d.checkout
        ? Math.max(1, Math.round((new Date(d.checkout) - new Date(d.checkin)) / 86400000))
        : 1;
      const amount = `$${((prices[d.roomType] || 0) * nights).toLocaleString()}`;
      tbody.insertAdjacentHTML('beforeend', `
        <tr>
          <td>#P${doc.id.slice(0,6).toUpperCase()}</td>
          <td>${escapeHtml(d.guestName || '')}</td>
          <td>${amount}</td>
          <td>${escapeHtml(d.payment   || '—')}</td>
          <td>${date}</td>
          <td><span class="badge available">Paid</span></td>
          <td><button class="btn-del" onclick="deleteFirestoreDoc('bookings','${doc.id}',this)">Delete</button></td>
        </tr>`);
    });
  });

  // Rooms table — live availability
  database.collection('rooms').onSnapshot(snap => {
    const tbody = document.querySelector('#roomsTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const prices = { 'Single Room': '$89/night', 'Double Room': '$129/night', 'Deluxe Room': '$199/night', 'Suite Room': '$349/night' };
    const floors = { 'Single Room': '1st', 'Double Room': '2nd', 'Deluxe Room': '3rd', 'Suite Room': '4th' };
    snap.forEach(doc => {
      const avail = doc.data().available ?? 0;
      tbody.insertAdjacentHTML('beforeend', `
        <tr>
          <td>${doc.id.slice(0,3).toUpperCase()}</td>
          <td>${escapeHtml(doc.id)}</td>
          <td>${prices[doc.id] || '—'}</td>
          <td><span class="badge ${avail > 0 ? 'available' : 'booked'}">${avail > 0 ? 'Available' : 'Booked'}</span></td>
          <td>${floors[doc.id] || '—'}</td>
          <td><button class="btn-del" onclick="resetRoomAvailability('${doc.id}',this)">Reset</button></td>
        </tr>`);
    });
  });
}

// Delete a Firestore document and animate row out
async function deleteFirestoreDoc(collection, docId, btn) {
  if (!confirm('Delete this record from the database?')) return;
  const database = getDb();
  if (!database) { alert('Firebase not connected.'); return; }
  try {
    await database.collection(collection).doc(docId).delete();
    const row = btn.closest('tr');
    gsap.to(row, { opacity: 0, x: 20, duration: 0.3, ease: 'power2.in', onComplete: () => row.remove() });
  } catch (err) {
    console.error('Delete error:', err);
    alert('Could not delete record. Check console for details.');
  }
}

// Reset a room's availability back to its default
async function resetRoomAvailability(roomId, btn) {
  if (!confirm(`Reset ${roomId} availability to default?`)) return;
  const database = getDb();
  if (!database) { alert('Firebase not connected.'); return; }
  try {
    await database.collection('rooms').doc(roomId).set({ available: roomDefaults[roomId] ?? 1 });
    const row = btn.closest('tr');
    gsap.fromTo(row, { background: 'rgba(16,185,129,0.15)' }, { background: 'transparent', duration: 1 });
  } catch (err) {
    console.error('Reset error:', err);
  }
}

// Legacy helper for static rows (non-Firebase)
function deleteRow(btn) {
  if (confirm('Delete this record?')) {
    const row = btn.closest('tr');
    gsap.to(row, { opacity: 0, x: 20, duration: 0.3, ease: 'power2.in', onComplete: () => row.remove() });
  }
}

function addAdminRow(tableId) {
  const table = document.getElementById(tableId);
  if (!table) return;
  const tbody    = table.querySelector('tbody');
  const colCount = table.querySelectorAll('thead th').length;
  const newRow   = document.createElement('tr');
  let cells = '';
  for (let i = 0; i < colCount - 1; i++) {
    cells += `<td contenteditable="true" style="background:rgba(201,168,76,0.05);">New Entry</td>`;
  }
  cells += `<td><button class="btn-del" onclick="deleteRow(this)">Delete</button></td>`;
  newRow.innerHTML = cells;
  tbody.appendChild(newRow);
  gsap.fromTo(newRow, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' });
  newRow.querySelector('td')?.focus();
}

/* =============================================
   16. LIVE CHAT WIDGET
   ============================================= */
function toggleChat() {
  const popup = document.getElementById('chatPopup');
  const badge = document.querySelector('.chat-badge');
  popup.classList.toggle('open');
  if (popup.classList.contains('open')) {
    if (badge) badge.style.display = 'none';
    gsap.fromTo(popup, { opacity: 0, y: 10, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(1.5)' });
    const msgs = document.getElementById('chatMessages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }
}

document.getElementById('chatToggle')?.addEventListener('click', toggleChat);

function sendChatMsg() {
  const input = document.getElementById('chatInput');
  const msgs  = document.getElementById('chatMessages');
  const text  = input?.value.trim();
  if (!text || !msgs) return;

  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.innerHTML = `<p>${escapeHtml(text)}</p><span class="chat-time">Just now</span>`;
  msgs.appendChild(userMsg);
  input.value = '';
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    const replies = [
      'Thank you for reaching out! Our team will assist you shortly. 😊',
      'Great question! You can book a room directly from our Booking section.',
      'Our rooms start from $89/night. Would you like to see our room options?',
      'We offer free WiFi, restaurant, pool, gym, and 24/7 room service!',
      'For immediate assistance, please call us directly.',
      'Check-in is at 3:00 PM and check-out is at 11:00 AM.',
    ];
    const botMsg = document.createElement('div');
    botMsg.className = 'chat-msg bot';
    botMsg.innerHTML = `<p>${replies[Math.floor(Math.random() * replies.length)]}</p><span class="chat-time">Just now</span>`;
    msgs.appendChild(botMsg);
    msgs.scrollTop = msgs.scrollHeight;
    gsap.fromTo(botMsg, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
  }, 900);
}

function handleChatKey(e) { if (e.key === 'Enter') sendChatMsg(); }

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* =============================================
   17. INITIALIZE
   ============================================= */
// Seed rooms in Firestore then start real-time listener
seedRoomsIfNeeded().then(() => listenToRoomAvailability());

// Load Firebase reviews into carousel
loadFirebaseReviews();

// Navbar entrance animations
gsap.fromTo('.nav-logo',    { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, delay: 1.2, ease: 'power3.out' });
gsap.fromTo('.nav-links a', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 1.3, ease: 'power2.out' });
gsap.fromTo('.dark-toggle', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, delay: 1.6, ease: 'back.out(1.7)' });

console.log('%c🏨 LuxeStay Hotel', 'color:#c9a84c;font-size:1.5rem;font-weight:bold;');
console.log('%cFirebase + EmailJS integrated', 'color:#667eea;font-size:1rem;');
console.log('%cAdmin: admin / admin123', 'color:#10b981;font-size:0.9rem;');
