(() => {
  const HERO_SLIDES = [
    { src: '/assets/aistudio/exterior_7312d91e.webp', caption: 'Nile View Hotel — Evening Welcome' },
    { src: '/assets/aistudio/Bridege_8eb8fca7.webp', caption: 'Bahir Dar — New Blue Nile Cable-Stayed Bridge' },
    { src: '/assets/aistudio/Nile_View_Hotel_Reception_Lobby_6a7f3a75.webp', caption: '24-Hour Reception & Welcome Lobby' },
    { src: '/assets/aistudio/Radiant_Atrium_Welcome_Chandelier_0cd6f133.webp', caption: 'Grand Atrium & Chandelier' },
    { src: '/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp', caption: 'Celebration & Romance Suite Setup' },
    { src: '/assets/aistudio/Twin_rooms_in_bahir_Dar_cb51543a.webp', caption: 'Twin Room — Bahir Dar' },
    { src: '/assets/aistudio/Dining_Hall_320260b4.webp', caption: 'Main Dining Hall & Banquet Seating' },
    { src: '/assets/aistudio/Elegant_Illuminated_Modern_Bar_fcf48b76.webp', caption: 'Bar' },
    { src: '/assets/aistudio/Golden_Horizon_Over_Tranquil_Waters_4d70a44d.webp', caption: 'Golden Sunset' },
    { src: '/assets/aistudio/View_2779de33.jpg', caption: 'Panoramic Rooftop View — Bahir Dar' },
    { src: '/assets/aistudio/Elegant_Marble_Elevator_Lobby_and_Hallway_7364e495.webp', caption: 'Marble Elevator Lobby & Suites Floor' },
    { src: '/assets/aistudio/Luxury_Tan_Massage_Chairs_in_Modern_Lounge_1d31844e.webp', caption: 'Spa & Wellness — Relaxation Lounge' }
  ];

  const I18N = {
    en: {
      brand: 'ናይል ቪው ሆቴል',
      'nav.home': 'Home', 'nav.hotels': 'Our Hotels', 'nav.rooms': 'Rooms & Suites',
      'nav.experiences': 'Experiences & Spa', 'nav.meetings': 'Meetings & Events',
      'nav.offers': 'Special Offers', 'nav.bookNow': 'Book Now',
      'booking.selectHotel': 'Property', 'booking.checkIn': 'Check-in', 'booking.checkOut': 'Check-out',
      'booking.adults': 'Adults', 'booking.children': 'Children', 'booking.search': 'Search Availability',
      'booking.note': 'Book directly with us for exclusive offers, personalized service, and a seamless reservation experience — such as early check-in/out and shuttle service.'
    },
    am: {
      brand: 'ናይል ቪው ሆቴል',
      'nav.home': 'መነሻ', 'nav.hotels': 'ሆቴሎቻችን', 'nav.rooms': 'ክፍሎች እና ስዊቶች',
      'nav.experiences': 'ልምዶች እና ስፓ', 'nav.meetings': 'ስብሰባ እና ዝግጅቶች',
      'nav.offers': 'ልዩ ቅናሾች', 'nav.bookNow': 'አሁን ይያዙ',
      'booking.selectHotel': 'ሆቴል', 'booking.checkIn': 'መግቢያ ቀን', 'booking.checkOut': 'መውጫ ቀን',
      'booking.adults': 'አዋቂዎች', 'booking.children': 'ሕፃናት', 'booking.search': 'ክፍሎችን ፈልግ',
      'booking.note': 'ልዩ ቅናሾችን፣ የግል አገልግሎትን እና ምቹ የቦኪንግ ልምድን (እንደ ቀድሞ መግባት/ዘግይቶ መውጣት እና የትራንስፖርት አገልግሎት) ለማግኘት በቀጥታ ከእኛ ጋር ይያዙ።'
    },
    om: {
      brand: 'Hoteela Naayil Viiw',
      'nav.home': 'Fuula Duraa', 'nav.hotels': 'Hoteelota Keenya', 'nav.rooms': 'Kutaalee fi Iswiitii',
      'nav.experiences': 'Muuxannoo fi Spa', 'nav.meetings': 'Walgahii fi Taateewwan',
      'nav.offers': 'Hir’ina Addaa', 'nav.bookNow': 'Amma Qabadhaa',
      'booking.selectHotel': 'Hoteela', 'booking.checkIn': 'Guyyaa Seensaa', 'booking.checkOut': 'Guyyaa Ba’umsaa',
      'booking.adults': 'Gurguddoo', 'booking.children': 'Daa’imman', 'booking.search': 'Kutaalee Barbaadi',
      'booking.note': 'Hir’ina addaa, tajaajila dhuunfaa fi muuxannoo qabannaa mijataa argachuuf kallattiin nu biraa qabadhaa.'
    },
    ti: {
      brand: 'ናይል ቪው ሆቴል',
      'nav.home': 'መበገሲ', 'nav.hotels': 'ሆቴላትና', 'nav.rooms': 'ክፍልታትን ስዊታትን',
      'nav.experiences': 'ተመኩሮታትን ስፓን', 'nav.meetings': 'ኣኼባን መደባትን',
      'nav.offers': 'ፍሉይ ቅናሳት', 'nav.bookNow': 'ሕጂ ሓዙ',
      'booking.selectHotel': 'ሆቴል', 'booking.checkIn': 'መእተዊ ዕለት', 'booking.checkOut': 'መውጽኢ ዕለት',
      'booking.adults': 'ዓበይቲ', 'booking.children': 'ህጻናት', 'booking.search': 'ክፍልታት ድለይ',
      'booking.note': 'ፍሉይ ቅናሳት፣ ውልቃዊ ኣገልግሎትን ቀሊል ምዝገባን ንምርካብ ቀጥታ ምሳና ሓዙ።'
    }
  };

  let state = {
    lang: 'en',
    currency: 'ETB',
    activeSlide: 0,
    activePropTab: 'bahir-dar',
    activeRoomType: 'all',
    properties: [],
    offers: []
  };

  function formatMoney(etb, usd) {
    return state.currency === 'USD'
      ? `$${Number(usd).toLocaleString()} USD`
      : `${Number(etb).toLocaleString()} ETB`;
  }

  function applyLanguage() {
    const dict = I18N[state.lang] || I18N.en;
    document.getElementById('brand-name').textContent = dict.brand;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function initDates() {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    const inStr = today.toISOString().slice(0, 10);
    const outStr = tomorrow.toISOString().slice(0, 10);
    document.getElementById('search-checkin').value = inStr;
    document.getElementById('search-checkout').value = outStr;
    document.getElementById('spa-date').value = inStr;
    document.getElementById('modal-checkin').value = inStr;
    document.getElementById('modal-checkout').value = outStr;
    const mtgDate = document.getElementById('mtg-date');
    if (mtgDate) mtgDate.value = new Date(today.getTime() + 86400000 * 14).toISOString().slice(0, 10);
  }

  function renderHero() {
    const slidesEl = document.getElementById('hero-slides');
    const dotsEl = document.getElementById('hero-dots');
    slidesEl.innerHTML = HERO_SLIDES.map((s, i) => `
      <div class="hero-slide ${i === 0 ? 'active' : ''}">
        <img ${i === 0 ? `src="${s.src}" fetchpriority="high"` : `data-src="${s.src}"`} alt="${s.caption}" />
      </div>
    `).join('');
    dotsEl.innerHTML = HERO_SLIDES.map((_, i) => `
      <button type="button" class="hero-dot ${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>
    `).join('');

    dotsEl.querySelectorAll('.hero-dot').forEach((btn) => {
      btn.addEventListener('click', () => setSlide(Number(btn.dataset.idx)));
    });
  }

  function setSlide(idx) {
    state.activeSlide = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    const nextIdx = (state.activeSlide + 1) % HERO_SLIDES.length;
    document.querySelectorAll('.hero-slide').forEach((el, i) => {
      const img = el.querySelector('img');
      if (img && img.dataset.src && (i === state.activeSlide || i === nextIdx)) {
        img.src = img.dataset.src;
        delete img.dataset.src;
      }
      el.classList.toggle('active', i === state.activeSlide);
    });
    document.querySelectorAll('.hero-dot').forEach((el, i) => el.classList.toggle('active', i === state.activeSlide));
    document.getElementById('hero-caption').textContent = HERO_SLIDES[state.activeSlide].caption;
    document.getElementById('hero-counter').textContent =
      `${String(state.activeSlide + 1).padStart(2, '0')} / ${String(HERO_SLIDES.length).padStart(2, '0')}`;
  }

  function renderCatalog() {
    // Destinations
    const destEl = document.getElementById('destinations-grid');
    destEl.innerHTML = state.properties.map((p) => {
      const isComingSoon = p.status === 'coming_soon';
      const minEtb = Math.min(...p.rooms.map((r) => r.rackRateEtb));
      const minUsd = Math.min(...p.rooms.map((r) => r.rackRateUsd));
      return `
        <article class="dest-card">
          <img src="${p.image}" alt="${p.nameEn}" />
          <div class="dest-body">
            <p class="eyebrow">${p.regionEn}${isComingSoon ? ' · Coming Soon' : ''}</p>
            <h3>${p.nameEn}</h3>
            <p>${p.taglineEn}</p>
            <div class="dest-foot">
              <strong>${isComingSoon ? 'Coming Soon' : formatMoney(minEtb, minUsd)}</strong>
              ${isComingSoon
                ? '<button type="button" class="btn-outline" disabled>Coming Soon</button>'
                : `<button type="button" class="btn-navy" data-book-prop="${p.id}">Book Now</button>`}
            </div>
          </div>
        </article>
      `;
    }).join('');
    destEl.querySelectorAll('[data-book-prop]').forEach((btn) => {
      btn.addEventListener('click', () => openBookingModal(btn.dataset.bookProp));
    });

    // Meeting spaces
    const tbody = document.getElementById('meetings-tbody');
    tbody.innerHTML = state.properties.flatMap((p) =>
      p.meetingSpaces.map((m) => `
        <tr>
          <td>${p.cityEn}</td>
          <td><strong>${m.nameEn}</strong></td>
          <td>${m.areaSqm} m²</td>
          <td>${m.capacityTheater}</td>
          <td>${m.capacityBoardroom}</td>
        </tr>
      `)
    ).join('');

    // Special Offers
    const offersEl = document.getElementById('offers-grid');
    offersEl.innerHTML = state.offers.map((o) => `
      <div class="offer-card">
        <p class="eyebrow">${o.code} · -${o.discountPercent}%</p>
        <h3>${o.titleEn}</h3>
        <p class="body-muted">${o.subtitleEn}</p>
        <div class="dest-foot">
          <span>${o.validThrough}</span>
          <button type="button" class="btn-outline" data-offer-code="${o.code}">Apply</button>
        </div>
      </div>
    `).join('');
    offersEl.querySelectorAll('[data-offer-code]').forEach((btn) => {
      btn.addEventListener('click', () => openBookingModal('bahir-dar', null, btn.dataset.offerCode));
    });

    renderRoomsTab();
    updateMeetingCustomizer();
  }

  function updateMeetingCustomizer() {
    const propSel = document.getElementById('mtg-property');
    const hallSel = document.getElementById('mtg-hall');
    const layoutSel = document.getElementById('mtg-layout');
    const attInput = document.getElementById('mtg-attendees');
    const badge = document.getElementById('mtg-estimate-badge');
    const waLink = document.getElementById('mtg-wa-link');
    if (!propSel || !hallSel || !state.properties.length) return;

    const prop = state.properties.find((p) => p.id === propSel.value) || state.properties[0];
    const attendees = Math.max(10, Math.min(520, Number(attInput.value || 80)));
    const layout = layoutSel.value;

    const capFor = (m) => {
      if (layout === 'theater') return m.capacityTheater;
      if (layout === 'boardroom') return m.capacityBoardroom;
      if (layout === 'u_shape') return Math.max(m.capacityBoardroom, Math.round(m.capacityBoardroom * 1.15));
      if (layout === 'classroom') return Math.max(m.capacityBoardroom, Math.round(m.capacityTheater * 0.56));
      return Math.max(m.capacityBoardroom, Math.round(m.capacityTheater * 0.62));
    };

    const prevHall = hallSel.value;
    const sorted = [...prop.meetingSpaces].sort((a, b) => {
      const fa = capFor(a) >= attendees;
      const fb = capFor(b) >= attendees;
      if (fa !== fb) return fa ? -1 : 1;
      return fa ? capFor(a) - capFor(b) : capFor(b) - capFor(a);
    });

    hallSel.innerHTML = sorted.map((m) => {
      const cap = capFor(m);
      const tag = cap >= attendees ? 'Fits' : 'Compact';
      return `<option value="${m.nameEn}">${m.nameEn} (${m.areaSqm} m² · ${cap} ${layout} · ${tag})</option>`;
    }).join('');

    if (sorted.some((m) => m.nameEn === prevHall)) hallSel.value = prevHall;
    const selectedSpace = sorted.find((m) => m.nameEn === hallSel.value) || sorted[0];

    const baseEtb = 14000 + (selectedSpace?.areaSqm || 120) * 125;
    let totalEtb = baseEtb;
    let totalUsd = Math.round(baseEtb / 125);
    const chosenAddons = [];
    document.querySelectorAll('.mtg-addon:checked').forEach((cb) => {
      chosenAddons.push(cb.value);
      const perGuest = cb.dataset.perguest === '1';
      totalEtb += Number(cb.dataset.etb || 0) * (perGuest ? attendees : 1);
      totalUsd += Number(cb.dataset.usd || 0) * (perGuest ? attendees : 1);
    });

    badge.textContent = `Est: ${formatMoney(totalEtb, totalUsd)}`;

    const waDigits = prop.id === 'gondar' ? '251975787878' : '251909919191';
    const purpose = document.getElementById('mtg-purpose')?.value || 'Conference';
    const mtgDate = document.getElementById('mtg-date')?.value || '';
    const msg = [
      `Hello ${prop.nameEn} Events Desk,`,
      `Custom Meeting Hall Request: ${selectedSpace?.nameEn || 'Hall'}`,
      `Type: ${purpose} | Layout: ${layout} | Guests: ${attendees}`,
      mtgDate ? `Date: ${mtgDate}` : '',
      chosenAddons.length ? `Preferences: ${chosenAddons.join(', ')}` : '',
      `Est: ${formatMoney(totalEtb, totalUsd)}`
    ].filter(Boolean).join('\n');
    waLink.href = `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;
  }

  function renderRoomsTab() {
    const prop = state.properties.find((p) => p.id === state.activePropTab) || state.properties[0];
    if (!prop) return;
    const roomsEl = document.getElementById('rooms-list');
    const matchingRooms = state.activeRoomType === 'all'
      ? prop.rooms
      : prop.rooms.filter((r) => (r.roomType || '').toLowerCase() === state.activeRoomType || r.nameEn.toLowerCase().includes(state.activeRoomType));
    const isComingSoon = prop.status === 'coming_soon';
    roomsEl.innerHTML = matchingRooms.map((r) => {
      const imgs = r.images && r.images.length ? r.images : ['/assets/aistudio/Single_Room_Bahir_Dar_3eaa4d4b.jpg'];
      return `
        <article class="room-card" data-room-id="${r.id}">
          <div class="room-slider" data-slides='${JSON.stringify(imgs)}' data-idx="0">
            <img src="${imgs[0]}" alt="${r.nameEn}" />
            ${imgs.length > 1 ? `
              <button type="button" class="slider-nav slider-prev" aria-label="Previous">&#10094;</button>
              <button type="button" class="slider-nav slider-next" aria-label="Next">&#10095;</button>
            ` : ''}
          </div>
          <div class="room-body">
            <h3>${r.nameEn}</h3>
            <p class="eyebrow">${r.sizeSqm} m² · ${r.bedTypeEn}${isComingSoon ? ' · Coming Soon' : ''}</p>
            <p class="body-muted">${r.descriptionEn}</p>
            <div class="room-foot">
              <strong>${isComingSoon ? 'Opening Soon' : `${formatMoney(r.rackRateEtb, r.rackRateUsd)} / night`}</strong>
              ${isComingSoon
                ? '<button type="button" class="btn-outline" disabled>Coming Soon</button>'
                : `<button type="button" class="btn-navy" data-room-book="${r.id}">Enquire</button>`}
            </div>
          </div>
        </article>
      `;
    }).join('');

    roomsEl.querySelectorAll('.room-slider').forEach((slider) => {
      const imgs = JSON.parse(slider.dataset.slides);
      const imgEl = slider.querySelector('img');
      slider.querySelector('.slider-prev')?.addEventListener('click', () => {
        const next = (Number(slider.dataset.idx) - 1 + imgs.length) % imgs.length;
        slider.dataset.idx = String(next);
        imgEl.src = imgs[next];
      });
      slider.querySelector('.slider-next')?.addEventListener('click', () => {
        const next = (Number(slider.dataset.idx) + 1) % imgs.length;
        slider.dataset.idx = String(next);
        imgEl.src = imgs[next];
      });
    });

    roomsEl.querySelectorAll('[data-room-book]').forEach((btn) => {
      btn.addEventListener('click', () => openBookingModal(prop.id, btn.dataset.roomBook));
    });
  }

  function populateModalRooms(propId, selectedRoomId) {
    const prop = state.properties.find((p) => p.id === propId) || state.properties[0];
    if (!prop) return;
    const roomSel = document.getElementById('modal-room');
    roomSel.innerHTML = prop.rooms.map((r) => `
      <option value="${r.id}" ${r.id === selectedRoomId ? 'selected' : ''}>
        ${r.nameEn} — ${formatMoney(r.rackRateEtb, r.rackRateUsd)}
      </option>
    `).join('');
  }

  function openBookingModal(propId = 'bahir-dar', roomId = null, promo = '') {
    const requested = state.properties.find((p) => p.id === propId);
    const activeProp = requested && requested.status === 'active'
      ? requested
      : state.properties.find((p) => p.status === 'active') || state.properties[0];
    const targetId = activeProp ? activeProp.id : propId;
    const propSel = document.getElementById('modal-property');
    propSel.innerHTML = state.properties.map((p) => `
      <option value="${p.id}" ${p.id === targetId ? 'selected' : ''} ${p.status !== 'active' ? 'disabled' : ''}>
        ${p.nameEn}${p.status === 'coming_soon' ? ' (Coming Soon)' : ''}
      </option>
    `).join('');
    populateModalRooms(targetId, requested && requested.status === 'active' ? roomId : null);
    if (promo) document.getElementById('modal-promo').value = promo;
    document.getElementById('modal-feedback').textContent = '';
    document.getElementById('booking-modal').classList.remove('hidden');
  }

  async function boot() {
    initDates();
    renderHero();
    setInterval(() => setSlide(state.activeSlide + 1), 6000);

    document.getElementById('hero-prev').addEventListener('click', () => setSlide(state.activeSlide - 1));
    document.getElementById('hero-next').addEventListener('click', () => setSlide(state.activeSlide + 1));

    window.addEventListener('scroll', () => {
      document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 36);
    });

    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const langMenu = document.getElementById('lang-menu');
    const langCodeLabel = document.getElementById('lang-code-label');
    langToggleBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = langMenu.classList.contains('hidden');
      langMenu.classList.toggle('hidden', !willOpen);
      langToggleBtn.setAttribute('aria-expanded', String(willOpen));
    });
    langMenu?.querySelectorAll('.lang-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        state.lang = opt.dataset.lang;
        if (langCodeLabel) langCodeLabel.textContent = opt.dataset.short || state.lang.toUpperCase();
        langMenu.querySelectorAll('.lang-opt').forEach((b) => b.classList.toggle('active', b === opt));
        langMenu.classList.add('hidden');
        langToggleBtn?.setAttribute('aria-expanded', 'false');
        applyLanguage();
      });
    });
    document.addEventListener('click', (e) => {
      if (langMenu && !document.getElementById('lang-dropdown')?.contains(e.target)) {
        langMenu.classList.add('hidden');
        langToggleBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    document.getElementById('currency-btn').addEventListener('click', (e) => {
      state.currency = state.currency === 'ETB' ? 'USD' : 'ETB';
      e.target.textContent = state.currency;
      renderCatalog();
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.activePropTab = btn.dataset.prop;
        renderRoomsTab();
      });
    });

    document.querySelectorAll('.room-type-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.room-type-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeRoomType = btn.dataset.roomType || 'all';
        renderRoomsTab();
      });
    });

    const flipPanel = document.getElementById('flip-dock-panel');
    const flipOpenBtn = document.getElementById('flip-dock-open');
    const flipCloseBtn = document.getElementById('flip-dock-close');
    const dockProp = document.getElementById('dock-property');
    const dockMsg = document.getElementById('dock-message');
    const dockWaLink = document.getElementById('dock-wa-link');

    function updateWhatsAppHref() {
      const opt = dockProp.options[dockProp.selectedIndex];
      const phone = opt?.dataset?.phone || '251582204800';
      const label = opt?.textContent || 'Nile View Hotels';
      const note = dockMsg.value.trim();
      const text = `Hello ${label},${note ? `\n${note}` : ''}\nPlease assist with direct availability and rates.`;
      dockWaLink.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    }

    function setFlipOpen(open) {
      flipPanel.classList.toggle('is-open', open);
      flipPanel.setAttribute('aria-hidden', String(!open));
      flipOpenBtn.classList.toggle('hidden-tab', open);
      flipOpenBtn.setAttribute('aria-expanded', String(open));
    }

    flipOpenBtn?.addEventListener('click', () => {
      updateWhatsAppHref();
      setFlipOpen(true);
    });
    flipCloseBtn?.addEventListener('click', () => setFlipOpen(false));
    dockProp?.addEventListener('change', updateWhatsAppHref);
    dockMsg?.addEventListener('input', updateWhatsAppHref);
    document.getElementById('dock-book-btn')?.addEventListener('click', () => {
      setFlipOpen(false);
      openBookingModal(dockProp.value);
    });
    updateWhatsAppHref();

    document.getElementById('booking-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('modal-checkin').value = document.getElementById('search-checkin').value;
      document.getElementById('modal-checkout').value = document.getElementById('search-checkout').value;
      openBookingModal(document.getElementById('search-property').value);
    });
    document.getElementById('close-booking-modal').addEventListener('click', () =>
      document.getElementById('booking-modal').classList.add('hidden')
    );
    document.getElementById('modal-property').addEventListener('change', (e) =>
      populateModalRooms(e.target.value, null)
    );
    document.getElementById('modal-vip-transfer')?.addEventListener('change', (e) => {
      document.getElementById('modal-vip-vehicle-wrap')?.classList.toggle('hidden', !e.target.checked);
    });

    document.getElementById('booking-submit-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const propId = document.getElementById('modal-property').value;
      const roomId = document.getElementById('modal-room').value;
      const prop = state.properties.find((p) => p.id === propId);
      const room = prop?.rooms.find((r) => r.id === roomId);
      const vipEnabled = document.getElementById('modal-vip-transfer')?.checked;
      const vipVehicle = document.querySelector('input[name="modal-vip-vehicle"]:checked')?.value || 'Luxury';
      const notesRaw = document.getElementById('modal-notes').value.trim();
      const combinedNotes = [vipEnabled ? `VIP Airport Transfer: ${vipVehicle}` : '', notesRaw]
        .filter(Boolean)
        .join(' · ');
      const payload = {
        propertyId: propId,
        roomId,
        roomName: room ? room.nameEn : roomId,
        checkIn: document.getElementById('modal-checkin').value,
        checkOut: document.getElementById('modal-checkout').value,
        nights: 1,
        adults: Number(document.getElementById('search-adults').value || 2),
        children: Number(document.getElementById('search-children').value || 0),
        roomsCount: 1,
        promoCode: document.getElementById('modal-promo').value,
        guestName: document.getElementById('modal-name').value,
        guestEmail: document.getElementById('modal-email').value,
        guestPhone: document.getElementById('modal-phone').value,
        specialRequests: combinedNotes,
        displayCurrency: state.currency,
        quotedTotalEtb: room ? room.rackRateEtb : 0,
        quotedTotalUsd: room ? room.rackRateUsd : 0
      };
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      document.getElementById('modal-feedback').textContent = res.ok
        ? `Enquiry received (${data.referenceCode}). Our reservation desk will confirm shortly.`
        : 'Unable to submit enquiry. Please check your details.';
    });

    document.getElementById('spa-booking-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        propertyId: document.getElementById('spa-property').value,
        category: 'general',
        department: 'Concierge',
        guestName: document.getElementById('spa-guest').value,
        details: `Spa Appointment: ${document.getElementById('spa-treatment').value} on ${document.getElementById('spa-date').value} at ${document.getElementById('spa-time').value}`
      };
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      document.getElementById('spa-feedback').textContent = res.ok
        ? `Spa request received (${data.ticketCode}).`
        : 'Please check your request fields.';
    });

    const drawer = document.getElementById('concierge-drawer');
    document.getElementById('concierge-fab').addEventListener('click', () => drawer.classList.toggle('hidden'));
    document.getElementById('concierge-close').addEventListener('click', () => drawer.classList.add('hidden'));
    document.getElementById('concierge-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('concierge-input');
      const msg = input.value.trim();
      if (!msg) return;
      const box = document.getElementById('concierge-messages');
      const userBubble = document.createElement('div');
      userBubble.className = 'msg-user';
      userBubble.textContent = msg;
      box.appendChild(userBubble);
      input.value = '';
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, language: state.lang })
      });
      const data = await res.json();
      const botBubble = document.createElement('div');
      botBubble.className = 'msg-bot';
      botBubble.textContent = data.reply || data.error || 'Please try again.';
      box.appendChild(botBubble);
      box.scrollTop = box.scrollHeight;
    });

    ['mtg-property', 'mtg-layout', 'mtg-purpose', 'mtg-attendees', 'mtg-hall', 'mtg-date'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', updateMeetingCustomizer);
      document.getElementById(id)?.addEventListener('input', updateMeetingCustomizer);
    });
    document.querySelectorAll('.mtg-addon').forEach((cb) =>
      cb.addEventListener('change', updateMeetingCustomizer)
    );
    document.getElementById('mtg-customizer-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const addons = [...document.querySelectorAll('.mtg-addon:checked')].map((c) => c.value).join(', ');
      const payload = {
        propertyId: document.getElementById('mtg-property').value,
        category: 'general',
        department: 'Management',
        guestName: document.getElementById('mtg-guest-name').value,
        guestEmail: document.getElementById('mtg-guest-email').value,
        details: `Custom Meeting Hall: ${document.getElementById('mtg-hall').value} · ${document.getElementById('mtg-purpose').value} · ${document.getElementById('mtg-layout').value} (${document.getElementById('mtg-attendees').value} guests) on ${document.getElementById('mtg-date').value}. Add-ons: ${addons || 'Standard'}`
      };
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      document.getElementById('mtg-feedback').textContent = res.ok
        ? `Custom hall proposal logged (${data.ticketCode}).`
        : 'Please complete your organizer name and email.';
    });

    const resp = await fetch('/api/properties');
    const catalog = await resp.json();
    state.properties = catalog.properties || [];
    state.offers = catalog.offers || [];
    renderCatalog();
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
