/* ========================================
   COMPONENT DATA
   ======================================== */
const COMPONENTS = {
  display: {
    icon: '📱',
    title: 'Display & Glass',
    materials: [
      { name: 'Recyclable Glass', status: 'recyclable' },
      { name: 'Rare-earth Metals', status: 'both' },
      { name: 'Indium Tin Oxide', status: 'both' },
    ],
    overallStatus: 'both',
    statusLabel: 'Recyclable if handled correctly',
    note: 'Modern smartphone displays use OLED technology with organic compounds sandwiched between ultra-thin glass. The glass itself is highly recyclable, but the rare-earth metals used in the display coating require specialized recovery.',
    funFact: 'The glass on your phone is engineered to withstand up to 100,000 times its own weight in pressure — yet it\'s thinner than a credit card.',
  },

  cameras: {
    icon: '📸',
    title: 'Cameras',
    materials: [
      { name: 'Lens Glass', status: 'recyclable' },
      { name: 'Aluminum', status: 'recyclable' },
      { name: 'Rare-earth Magnets', status: 'both' },
      { name: 'Sapphire Crystal', status: 'recyclable' },
    ],
    overallStatus: 'recyclable',
    statusLabel: 'Mostly Recyclable',
    note: 'Camera modules contain precision-ground lens elements, image stabilization magnets, and sapphire crystal lens covers. The aluminum housing is easily recycled, while the rare-earth magnets need specialized processing.',
    funFact: 'A single smartphone camera lens can contain up to 7 individual glass elements, each ground to nanometer precision.',
  },

  speakers: {
    icon: '🔊',
    title: 'Speakers & Microphone',
    materials: [
      { name: 'Neodymium Magnets', status: 'both' },
      { name: 'Copper Coils', status: 'recyclable' },
      { name: 'Aluminum', status: 'recyclable' },
      { name: 'Rare-earth Elements', status: 'both' },
    ],
    overallStatus: 'both',
    statusLabel: 'Recyclable if handled correctly',
    note: 'The tiny speakers pack powerful neodymium magnets — the strongest permanent magnets available. The copper voice coils and aluminum diaphragms are easily recyclable, but extracting the rare-earth magnets requires specialized facilities.',
    funFact: 'Neodymium magnets are so strong that a piece the size of a coin can lift over 1,000 times its own weight.',
  },

  motherboard: {
    icon: '🔧',
    title: 'Motherboard',
    materials: [
      { name: 'Gold', status: 'both' },
      { name: 'Silver', status: 'recyclable' },
      { name: 'Copper', status: 'recyclable' },
      { name: 'Palladium', status: 'both' },
      { name: 'Tin', status: 'recyclable' },
      { name: 'Lead', status: 'toxic' },
    ],
    overallStatus: 'both',
    statusLabel: 'Contains valuable & hazardous materials',
    note: 'The motherboard is the most materially complex component. It contains precious metals in its circuitry alongside hazardous lead solder. Professional recyclers can recover gold, silver, and palladium worth more per ton than mined ore.',
    funFact: 'One ton of circuit boards contains 40–800 times more gold than one ton of gold ore. Urban mining from e-waste is becoming more profitable than traditional mining.',
  },

  frame: {
    icon: '🏗️',
    title: 'Frame & Housing',
    materials: [
      { name: 'Aluminum', status: 'recyclable' },
      { name: 'Stainless Steel', status: 'recyclable' },
      { name: 'Recycled Plastics', status: 'recyclable' },
    ],
    overallStatus: 'recyclable',
    statusLabel: 'Fully Recyclable',
    note: 'The frame and housing are the most recyclable parts of your phone. Aluminum can be recycled indefinitely without losing quality. Many manufacturers now use recycled aluminum and plastics in new devices.',
    funFact: 'Recycling aluminum uses 95% less energy than producing it from raw bauxite ore. Your phone\'s frame could become part of a new device in as little as 60 days.',
  },

  battery: {
    icon: '🔋',
    title: 'Battery',
    materials: [
      { name: 'Lithium', status: 'both' },
      { name: 'Cobalt', status: 'toxic' },
      { name: 'Nickel', status: 'toxic' },
      { name: 'Graphite', status: 'recyclable' },
      { name: 'Manganese', status: 'both' },
      { name: 'Lead', status: 'toxic' },
    ],
    overallStatus: 'toxic',
    statusLabel: 'Harmful — Must be separated',
    note: 'Lithium-ion batteries are the most hazardous component. They contain toxic heavy metals like cobalt and lead, and can catch fire or explode if damaged. NEVER throw batteries in regular trash — they must be recycled at certified facilities.',
    funFact: 'If all the lithium-ion batteries discarded annually were recycled, we could recover enough cobalt to build 1 million new electric vehicle batteries per year.',
  },

  charging: {
    icon: '🔌',
    title: 'Charging Port',
    materials: [
      { name: 'Copper', status: 'recyclable' },
      { name: 'Gold-plated Contacts', status: 'both' },
      { name: 'Stainless Steel', status: 'recyclable' },
    ],
    overallStatus: 'recyclable',
    statusLabel: 'Mostly Recyclable',
    note: 'The charging port uses copper conductors with gold plating on the contacts to resist corrosion and ensure reliable connections. Both metals are highly valuable and recoverable through recycling.',
    funFact: 'Gold plating on charging contacts is typically only 0.5 micrometers thick — about 100 times thinner than a human hair — yet it prevents corrosion for years.',
  },
};

/* ========================================
   DOM REFERENCES
   ======================================== */
const overlay = document.getElementById('popupOverlay');
const card = document.getElementById('popupCard');
const closeBtn = document.getElementById('popupClose');
const popupIcon = document.getElementById('popupIcon');
const popupTitle = document.getElementById('popupTitle');
const popupMaterials = document.getElementById('popupMaterials');
const popupStatus = document.getElementById('popupStatus');
const popupNote = document.getElementById('popupNote');
const popupFunFact = document.getElementById('popupFunFact');

/* ========================================
   STATUS HELPERS
   ======================================== */
const STATUS_COLORS = {
  recyclable: '#16a34a',
  toxic: '#dc2626',
  both: '#d97706',
};

const STATUS_ICONS = {
  recyclable: '♻️',
  toxic: '⚠️',
  both: '🔄',
};

/* ========================================
   POPUP OPEN / CLOSE
   ======================================== */
function openPopup(componentKey) {
  const data = COMPONENTS[componentKey];
  if (!data) return;

  popupIcon.textContent = data.icon;
  popupTitle.textContent = data.title;

  popupMaterials.innerHTML = data.materials
    .map(
      (m) => `
      <span class="material-chip">
        <span class="material-chip__dot" style="background:${STATUS_COLORS[m.status]}"></span>
        ${m.name}
      </span>`
    )
    .join('');

  popupStatus.innerHTML = `
    <span class="popup-status-badge popup-status-badge--${data.overallStatus}">
      ${STATUS_ICONS[data.overallStatus]} ${data.statusLabel}
    </span>`;

  popupNote.textContent = data.note;

  popupFunFact.innerHTML = `<strong>Did you know?</strong> ${data.funFact}`;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePopup() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ========================================
   EVENT LISTENERS — COMPONENTS
   ======================================== */
document.querySelectorAll('.component').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const key = btn.dataset.component;
    if (key) openPopup(key);
  });
});

/* Frame edges need special handling since they wrap the internals */
document.querySelectorAll('.frame-edge').forEach((edge) => {
  edge.addEventListener('click', (e) => {
    e.stopPropagation();
    openPopup('frame');
  });
});

closeBtn.addEventListener('click', closePopup);

overlay.addEventListener('mousedown', (e) => {
  if (e.target === overlay) closePopup();
});

card.addEventListener('click', (e) => {
  e.stopPropagation();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('active')) {
    closePopup();
  }
});

/* ========================================
   SCROLL REVEAL
   ======================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ========================================
   STAT COUNTER ANIMATION
   ======================================== */
function animateCounters() {
  document.querySelectorAll('.stat-card__number').forEach((counter) => {
    const target = +counter.dataset.target;
    const duration = 2000;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

if (statsSection) statsObserver.observe(statsSection);
