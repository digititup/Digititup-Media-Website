/* ============================================================================
   Digititup Media — media.digititup.com
   Sister Company of Digititup Agency Pvt Ltd (digititup.com)
   Main Interactive Logic & VIP Features
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initInteractive3DHeroPhone();
  initReelsShowcase();
  initLongformShowcase();
  initPricingToggle();
  initContactForm();
  initFAQ();
});

/* ================= REELS DATA (LIVE VERIFIED CHANNELS · NOV 2026) ================= */
const REELS_DATA = [
  {
    id: 'yt-luxury-hotel',
    client: 'Shinta Mani Mustang / Luxury Tourism',
    title: 'Nepal\'s Most Luxury Hotel On Earth 🇳🇵',
    category: 'campaigns',
    tag: 'Ultra-Luxury',
    poster: 'assets/images/reel_yt_NK8dD5vUsPw.jpg',
    youtubeId: 'NK8dD5vUsPw',
    ytViews: '6.3K+ YT Views',
    desc: 'A bespoke ultra-luxury visual tour of Shinta Mani Mustang. Breathtaking Himalayan cinematography and high-status brand positioning.',
    distribution: '4 Platforms',
    retention: '6.3K+ YT',
    format: '4K Cinema',
    hookSpeed: '< 2.8s',
    audioMaster: 'Ambient Audio',
    motionVfx: 'FPV Cinematics',
    blueprintDesc: 'High-ticket prestige framing syndicated across YouTube, Reels, TikTok & Meta.'
  },
  {
    id: 'yt-nims-purja',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    title: 'We Will Not Forget What Nirmal Purja Achieved 🇳🇵',
    category: 'campaigns',
    tag: 'National Pride',
    poster: 'assets/images/reel_yt_kv2hh62Tfak.jpg',
    youtubeId: 'kv2hh62Tfak',
    ytViews: '5.3K+ YT Views',
    desc: 'An epic, high-retention tribute to 14 Peaks record-breaker Nimsdai. Cinema pacing, orchestral sound design, and emotional mass resonance.',
    distribution: '4 Platforms',
    retention: '5.3K+ YT',
    format: 'Cinema Grade',
    hookSpeed: '< 2.4s',
    audioMaster: 'Orchestral Mix',
    motionVfx: 'Macro Rigs',
    blueprintDesc: 'Emotional crescendo pacing driving organic shares across all 4 social feeds.'
  },
  {
    id: 'yt-yatri-specs',
    client: 'Yatri Motorcycles · Made In Nepal',
    title: 'Yatri P2: 3.0 kWh vs 5.2 kWh ⚡ Made-In-Nepal EV Specs',
    category: 'commercial',
    tag: 'EV Breakdown',
    poster: 'assets/images/reel_yt_e6RtTvomFzc.jpg',
    youtubeId: 'e6RtTvomFzc',
    ytViews: '5.0K+ YT Views',
    desc: 'Rapid-fire battery architecture breakdown of Nepal\'s flagship electric scooter Yatri P2 with dynamic spec callouts and spatial audio.',
    distribution: '4 Platforms',
    retention: '5.0K+ YT',
    format: '4K Cinema',
    hookSpeed: '< 2.2s',
    audioMaster: 'Spatial Bass',
    motionVfx: 'Kinetic Specs',
    blueprintDesc: 'High-retention automotive spec breakdown engineered for organic EV buyer reach.'
  },
  {
    id: 'yt-redbull',
    client: 'Pratik Chaudhary · Business Case Study',
    title: 'The Red Bull Mystery: 0 Factories, 12 Billion Cans! ⚡',
    category: 'explainers',
    tag: 'Business Strategy',
    poster: 'assets/images/reel_yt_Pumq1tFi45M.jpg',
    youtubeId: 'Pumq1tFi45M',
    ytViews: '3.6K+ YT Views',
    desc: 'How Red Bull built a global beverage empire without owning bottling factories — broken down with kinetic business diagrams and fast pacing.',
    distribution: '4 Platforms',
    retention: '3.6K+ YT',
    format: 'Kinetic 4K',
    hookSpeed: '< 2.3s',
    audioMaster: 'Studio Vocals',
    motionVfx: 'Diagram Motion',
    blueprintDesc: 'Founder-grade business storytelling engineered for bookmarks and executive shares.'
  },
  {
    id: 'yt-iphone-duo',
    client: 'Tech & Hardware · Nepal Market',
    title: 'iPhone Duo Price & Tech Breakdown in Nepal 🇳🇵',
    category: 'explainers',
    tag: 'Tech & Hardware',
    poster: 'assets/images/reel_yt_Or5H-tkyAYY.jpg',
    youtubeId: 'Or5H-tkyAYY',
    ytViews: '3.3K+ YT Views',
    desc: 'Crisp tech pricing and hardware analysis for Apple\'s latest flagship lineup tailored for Nepali buyers and gadget enthusiasts.',
    distribution: '4 Platforms',
    retention: '3.3K+ YT',
    format: '9:16 Cinema',
    hookSpeed: '< 2.5s',
    audioMaster: 'Crisp Vocals',
    motionVfx: '3D UI Overlays',
    blueprintDesc: 'High-intent tech hook driving immediate comments, saves, and cross-platform shares.'
  },
  {
    id: 'yt-rescue-drone',
    client: 'Tech & Engineering · Nepal',
    title: 'Swiss Tunnel-Rescue Drone Tech in Nepal Landslides',
    category: 'explainers',
    tag: 'Drone Engineering',
    poster: 'assets/images/reel_yt_468_kWNXDN8.jpg',
    youtubeId: '468_kWNXDN8',
    ytViews: '2.6K+ YT Views',
    desc: 'Engineering deep-dive examining Flyability rescue drone aerodynamics and why alpine landslide terrain demands specialized hardware.',
    distribution: '4 Platforms',
    retention: '2.6K+ YT',
    format: 'Kinetic 4K',
    hookSpeed: '< 2.5s',
    audioMaster: 'Foley & SFX',
    motionVfx: 'HUD Telemetry',
    blueprintDesc: 'Visual engineering explainer pairing news hooks with clean technical overlays.'
  },
  {
    id: 'yt-cars-customs',
    client: 'DigititUp Research',
    title: 'Indian Number Plate Cars in Nepal: Rules Decoded 🇳🇵',
    category: 'explainers',
    tag: 'Policy Explainer',
    poster: 'assets/images/reel_yt_GSl17LsbpE4.jpg',
    youtubeId: 'GSl17LsbpE4',
    ytViews: '2.6K+ YT Views',
    desc: 'Fact-checked legal and policy explainer reel on cross-border vehicular regulations with dynamic motion graphics and tax breakdowns.',
    distribution: '4 Platforms',
    retention: '2.6K+ YT',
    format: 'Kinetic 4K',
    hookSpeed: '< 2.6s',
    audioMaster: 'Studio Vocals',
    motionVfx: 'Tax Infographics',
    blueprintDesc: 'Curiosity gap hook paired with visual flowcharts for high completion rate.'
  },
  {
    id: 'yt-ramayana-bts',
    client: 'Cinema & VFX Breakdown',
    title: 'Behind the Scenes of Ramayana: Hollywood VFX & Scale 🔥',
    category: 'campaigns',
    tag: 'Cinema & VFX',
    poster: 'assets/images/reel_yt_69PTXmwpzEA.jpg',
    youtubeId: '69PTXmwpzEA',
    ytViews: '2.5K+ YT Views',
    desc: 'Inside the massive VFX pipeline, Hans Zimmer score, and production scale behind South Asia\'s biggest cinematic spectacle.',
    distribution: '4 Platforms',
    retention: '2.5K+ YT',
    format: '4K Cinema',
    hookSpeed: '< 2.4s',
    audioMaster: 'Cinema Score',
    motionVfx: 'Layer Rigs',
    blueprintDesc: 'Pop-culture storytelling powered by theatrical sound design and fast pacing.'
  },
  {
    id: 'yt-heli-truth',
    client: 'Investigative Short-Form',
    title: 'The Truth Behind 13.5 Lakh Helicopter Ride 🚁',
    category: 'campaigns',
    tag: 'Storytelling',
    poster: 'assets/images/reel_yt_8ghmwr5ku4g.jpg',
    youtubeId: '8ghmwr5ku4g',
    ytViews: '1.8K+ YT Views',
    desc: 'Investigative short-form narrative unpacking viral aviation charter rumors in far-west Nepal with verified context and tight editing.',
    distribution: '4 Platforms',
    retention: '1.8K+ YT',
    format: 'Field Cinema',
    hookSpeed: '< 2.4s',
    audioMaster: 'Dynamic SFX',
    motionVfx: 'Headline Cuts',
    blueprintDesc: 'Rapid storytelling structure built for high retention and social sharing.'
  },
  {
    id: 'yt-auto-show',
    client: 'Naima Auto Show',
    title: 'I Visited Naima Auto Show 2026: EV Future 🚗',
    category: 'commercial',
    tag: 'Automotive Expo',
    poster: 'assets/images/reel_yt_2wB8aNNzYoI.jpg',
    youtubeId: '2wB8aNNzYoI',
    ytViews: '1.7K+ YT Views',
    desc: 'Rapid-cut cinematic tour of premier automotive brands, concept EVs, and cutting-edge battery technology in Kathmandu.',
    distribution: '4 Platforms',
    retention: '1.7K+ YT',
    format: '4K Commercial',
    hookSpeed: '< 2.4s',
    audioMaster: 'Exhaust & Bass',
    motionVfx: 'Speed Ramps',
    blueprintDesc: 'High-octane commercial pacing elevating event spectacle and sponsor recall.'
  },
  {
    id: 'yt-npl-icc',
    client: 'Nepal Cricket · Sports Media',
    title: 'Why ICC Recognized NPL Season 3 ⚡ Nepal Cricket History 🏏',
    category: 'campaigns',
    tag: 'Sports Viral',
    poster: 'assets/images/reel_yt_yCwN7Di-WM0.jpg',
    youtubeId: 'yCwN7Di-WM0',
    ytViews: '1.3K+ YT Views',
    desc: 'Celebrating the historic milestone as Nepal Premier League stats enter official ICC global T20 records, edited for maximum hype.',
    distribution: '4 Platforms',
    retention: '1.3K+ YT',
    format: '9:16 Cinema',
    hookSpeed: '< 2.3s',
    audioMaster: 'Stadium SFX',
    motionVfx: 'Score Overlays',
    blueprintDesc: 'High-energy sports commentary synchronized with kinetic scoreboard motion.'
  },
  {
    id: 'yt-yatri-p2',
    client: 'Yatri Motorcycles',
    title: 'I Visited Yatri P2 🤯 Made-In-Nepal EV Revolution',
    category: 'commercial',
    tag: 'Made in Nepal',
    poster: 'assets/images/reel_yt_VJcx64BvP2M.jpg',
    youtubeId: 'VJcx64BvP2M',
    ytViews: '1.1K+ YT Views',
    desc: 'High-voltage on-ground tour of Nepal\'s breakthrough electric mobility startup. Precision cinema sound design, dynamic cuts, and founder engineering vision.',
    distribution: '4 Platforms',
    retention: '1.1K+ YT',
    format: '4K Cinema',
    hookSpeed: '< 2.8s',
    audioMaster: 'Spatial Bass',
    motionVfx: 'Kinetic 4K',
    blueprintDesc: 'Fast-paced founder narrative engineered for multi-platform viral syndication.'
  }
];

/* ================= LONG-FORM FACEBOOK & YOUTUBE SERIES (VERIFIED NOV 2026) ================= */
const LONGFORM_DATA = {
  'qU4_9hUVkEY': {
    title: 'EV Scooter vs Petrol Scooter Ultimate Guide in Nepali 😳',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    tag: 'EV & Consumer Tech',
    desc: 'Comprehensive financial and real-world buyer breakdown comparing EV vs petrol two-wheelers in Nepal — verified 345,893+ plays and 7.4K+ reactions on Facebook.',
    distribution: '4 Platforms',
    retention: '345K+ FB',
    reachLabel: 'Facebook Plays',
    format: '4K Master (14:56)',
    hookSpeed: '< 2.5s',
    audioMaster: 'Dynamic SFX',
    motionVfx: 'Cost Matrix Rigs',
    blueprintDesc: 'Consumer ROI comparison driving 345K+ organic Facebook plays & high shares.'
  },
  'z_js1Cy8wWM': {
    title: 'किन मासिक रु ५०,००० नेपालमा नयाँ Middle Class बन्यो?',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    tag: 'Economy & Cost of Living',
    desc: 'Viral economic deep-dive examining Kathmandu inflation and household budgets — hitting 324,602+ plays and 3.2K+ reactions on Facebook plus 15.4K+ views on YouTube.',
    distribution: '4 Platforms',
    retention: '324K+ FB',
    reachLabel: 'Facebook Plays',
    format: '4K Master (06:40)',
    hookSpeed: '< 2.5s',
    audioMaster: 'Studio Vocals',
    motionVfx: '3D Economic Charts',
    blueprintDesc: 'Data journalism & urban cost breakdowns reaching 324K+ viewers on Facebook.'
  },
  'rhD8SYs8uh0': {
    title: 'देउसी-भैलो कसरी जबरजस्ती चन्दा संकलन बन्यो?',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    tag: 'Culture & Society',
    desc: 'Investigative cultural documentary tracing how Nepal\'s festival tradition shifted into commercialized fundraising — reaching 121,836+ plays and 2.4K+ reactions on Facebook.',
    distribution: '4 Platforms',
    retention: '121K+ FB',
    reachLabel: 'Facebook Plays',
    format: '4K Master (03:42)',
    hookSpeed: '< 2.4s',
    audioMaster: 'Docu Score',
    motionVfx: 'Archive Cuts',
    blueprintDesc: 'Cultural commentary pacing triggering 2.4K+ reactions & widespread debate.'
  },
  'k2UQoAvpHRM': {
    title: 'भैरहवाको आकाश खुल्यो: India ले किन बल्ल दियो Two-Way Air Route?',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    tag: 'Aviation & Geopolitics',
    desc: 'Geopolitical and aviation analysis unpacking Bhairahawa International Airport\'s two-way air corridor — verified 74,608+ plays and 1.1K+ reactions on Facebook.',
    distribution: '4 Platforms',
    retention: '74.6K+ FB',
    reachLabel: 'Facebook Plays',
    format: '4K Master (04:16)',
    hookSpeed: '< 2.5s',
    audioMaster: 'Docu Score',
    motionVfx: '3D Flight Maps',
    blueprintDesc: 'Interactive flight-corridor map animations & policy storytelling.'
  },
  'OryCs6uHhNI': {
    title: 'China\'s 19-Seat Electric Plane Just Flew — Is it for Nepal?',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    tag: 'Aviation & Clean Tech',
    desc: 'Future-of-flight explainer analyzing short-runway electric aircraft economics for Nepal\'s mountain airstrips — earning 40,470+ plays and 647 reactions on Facebook.',
    distribution: '4 Platforms',
    retention: '40.4K+ FB',
    reachLabel: 'Facebook Plays',
    format: '4K Master (05:22)',
    hookSpeed: '< 2.6s',
    audioMaster: 'Aero SFX Mix',
    motionVfx: '3D Aircraft Rigs',
    blueprintDesc: 'Engineering feasibility breakdown built for high share velocity on Meta feeds.'
  },
  'SF0ZxxuGKH8': {
    title: 'अयोध्या–जनकपुर सिधा रेल \'सरयू-कमला एक्सप्रेस\': रुट, समय र टिकट',
    client: 'Pratik Chaudhary · @PratikkChaudhary',
    tag: 'Cross-Border Transit',
    desc: 'Practical cross-border rail transit explainer covering the Sarayu-Kamala Express route, schedule, and booking process — reaching 13,276+ plays on Facebook.',
    distribution: '4 Platforms',
    retention: '13.2K+ FB',
    reachLabel: 'Facebook Plays',
    format: '4K Master (03:26)',
    hookSpeed: '< 2.5s',
    audioMaster: 'Crisp Vocals',
    motionVfx: 'Route Map Overlays',
    blueprintDesc: 'High-utility route map graphics engineered for community bookmarks & shares.'
  }
};

/* ================= ADAPTIVE CINEMA MODAL MANAGER ================= */
function openCinemaModal({ youtubeId, title, client, tag, desc, distribution, retention, reachLabel, format, hookSpeed, audioMaster, motionVfx, blueprintDesc, metrics = {}, youtube = {}, facebook = {}, mode = 'mode-vertical', poster = '' }) {
  const modal = document.getElementById('reelModal');
  const container = document.getElementById('modalContainer');
  const videoBox = document.getElementById('modalVideoBox');
  const titleEl = document.getElementById('modalTitle');
  const tagEl = document.getElementById('modalTag');
  const descEl = document.getElementById('modalDesc');

  // Multi-Platform Combined & Blueprint Target Elements
  const distEl = document.getElementById('modalDistribution');
  const retEl = document.getElementById('modalRetention');
  const retLblEl = document.getElementById('modalRetentionLabel');
  const formatEl = document.getElementById('modalFormat');

  const hookEl = document.getElementById('modalHookVelocity');
  const audioEl = document.getElementById('modalAudioMaster');
  const motionEl = document.getElementById('modalKineticMotion');
  const blueprintEl = document.getElementById('modalBlueprintDesc');

  const orderBtn = document.getElementById('modalOrderBtn');
  const ytBtn = document.getElementById('modalYtBtn');

  if (!modal || !container || !videoBox) return;

  // Set Modal Display Mode
  container.className = `reel-modal-container ${mode}`;

  // Reset scroll positions so modal always starts at top
  const infoBox = container.querySelector('.modal-info-box');
  if (infoBox) infoBox.scrollTop = 0;
  container.scrollTop = 0;

  titleEl.textContent = title;
  tagEl.textContent = `${client} · ${tag}`;
  descEl.textContent = desc;

  // Populate Combined Omnichannel Performance Card
  if (distEl) distEl.textContent = distribution || '4 Platforms';
  if (retEl) retEl.textContent = retention || 'Verified YT';
  if (retLblEl) retLblEl.textContent = reachLabel || 'Verified YT';
  if (formatEl) formatEl.textContent = format || (mode === 'mode-widescreen' ? '4K Master' : '9:16 Cinema');

  // Populate Production & Strategy Blueprint Card
  if (hookEl) hookEl.textContent = hookSpeed || '< 3s';
  if (audioEl) audioEl.textContent = audioMaster || 'Spatial Mix';
  if (motionEl) motionEl.textContent = motionVfx || 'Cinema';
  if (blueprintEl) blueprintEl.textContent = blueprintDesc || 'Engineered for high retention and organic syndication across all 4 feeds';

  // Pre-filled WhatsApp CTA
  const waText = encodeURIComponent(`Hi Digititup Media! I watched "${title}". I want to produce a high-retention video project like this for my brand!`);
  orderBtn.href = `https://wa.me/9779812414094?text=${waText}`;

  // Direct YouTube Link
  if (ytBtn) {
    if (youtubeId) {
      ytBtn.href = `https://www.youtube.com/watch?v=${youtubeId}`;
      ytBtn.style.display = 'inline-flex';
    } else {
      ytBtn.href = 'https://www.youtube.com/@PratikkChaudhary';
      ytBtn.style.display = 'inline-flex';
    }
  }

  // Inject Iframe with Autoplay
  if (youtubeId) {
    videoBox.innerHTML = `
      <iframe 
        src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1" 
        title="${title}" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
      </iframe>
    `;
  } else {
    videoBox.innerHTML = `
      <div style="position:relative;width:100%;height:100%;overflow:hidden;background:#000;">
        <img src="${poster}" style="width:100%;height:100%;object-fit:cover;" alt="${title}" />
        <div style="position:absolute;inset:0;background:radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.85) 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;">
          <div style="width:72px;height:72px;border-radius:50%;background:#21d800;color:#050a06;display:flex;align-items:center;justify-content:center;box-shadow:0 0 35px rgba(33,216,0,0.7);margin-bottom:16px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <div style="font-size:17px;font-weight:800;color:#fff;margin-bottom:6px;">${client}</div>
          <div style="font-size:13px;color:rgba(255,255,255,0.7);max-width:280px;line-height:1.4;">Official Short-Form Reel Campaign produced by Digititup Media</div>
          <a href="${orderBtn.href}" target="_blank" class="btn btn-whatsapp btn-sm" style="margin-top:20px;">
            <span>Order Similar Reel on WhatsApp</span>
          </a>
        </div>
      </div>
    `;
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCinemaModal() {
  const modal = document.getElementById('reelModal');
  const videoBox = document.getElementById('modalVideoBox');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  if (videoBox) videoBox.innerHTML = '';
}

// Global modal backdrop and close bindings
document.addEventListener('DOMContentLoaded', () => {
  const modalClose = document.getElementById('modalClose');
  const backdrop = document.getElementById('modalBackdrop');
  if (modalClose) modalClose.addEventListener('click', closeCinemaModal);
  if (backdrop) backdrop.addEventListener('click', closeCinemaModal);

  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('reelModal');
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeCinemaModal();
    }
  });
});

/* ================= REELS SHOWCASE (3D INTERACTIVE & AUTO-PULSE) ================= */
function initReelsShowcase() {
  const track = document.getElementById('reelTrack');
  const prevBtn = document.getElementById('scrollLeft');
  const nextBtn = document.getElementById('scrollRight');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!track) return;

  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function renderReels(category = 'all') {
    track.innerHTML = '';
    const filtered = category === 'all' 
      ? REELS_DATA 
      : REELS_DATA.filter(r => r.category === category);

    filtered.forEach(reel => {
      const card = document.createElement('div');
      card.className = 'reel-card';
      card.dataset.id = reel.id;

      card.innerHTML = `
        <img class="reel-poster" src="${reel.poster}" alt="${reel.title}" loading="lazy" />
        <div class="reel-card-gradient"></div>
        <div class="reel-card-header">
          <span class="reel-tag-badge">${reel.tag}</span>
          <span class="reel-views">✦ Multi-Platform</span>
        </div>
        <div class="reel-play-overlay">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <div class="reel-card-footer">
          <span class="reel-client-name">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
            ${reel.client}
          </span>
          <h4 class="reel-card-title">${reel.title}</h4>

          <!-- Multi-Platform Syndication Badges with 4 official logos -->
          <div class="reel-platform-chips combined-chips">
            <div class="reel-mini-logos">
              <!-- YouTube -->
              <svg class="m-ico-yt" width="13" height="13" viewBox="0 0 24 24" fill="#ff0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              <!-- Instagram -->
              <svg class="m-ico-ig" width="13" height="13" viewBox="0 0 24 24" fill="#E4405F"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              <!-- TikTok -->
              <svg class="m-ico-tk" width="13" height="13" viewBox="0 0 24 24" fill="#00f2fe"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47c1.37-1.37 2.13-3.23 2.13-5.17V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76c-.38-.01-.76-.03-1.14-.07z"/></svg>
              <!-- Facebook -->
              <svg class="m-ico-fb" width="13" height="13" viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </div>
            <span class="platform-chip chip-syndicated">Cross-Platform Distribution</span>
          </div>

          <div class="reel-stats-bar">
            <span class="reel-retention-rate">
              <span class="retention-dot"></span>
              ${reel.ytViews || reel.retention || 'Verified'}
            </span>
            <span class="reel-play-callout">Click to watch ↗</span>
          </div>
        </div>
      `;

      // 3D Parallax Tilt on Mouse Move
      if (isDesktopPointer) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `translateY(-10px) scale(1.03) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg)`;
        });

        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      }

      // Open Modal on Card Click
      card.addEventListener('click', () => {
        openCinemaModal({
          youtubeId: reel.youtubeId,
          title: reel.title,
          client: reel.client,
          tag: reel.tag,
          desc: reel.desc,
          distribution: reel.distribution,
          retention: reel.retention,
          format: reel.format,
          hookSpeed: reel.hookSpeed,
          audioMaster: reel.audioMaster,
          motionVfx: reel.motionVfx,
          blueprintDesc: reel.blueprintDesc,
          mode: 'mode-vertical',
          poster: reel.poster
        });
      });

      track.appendChild(card);
    });
  }

  renderReels('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderReels(btn.dataset.filter);
    });
  });

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -320, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }

  // Drag to scroll
  let isDown = false;
  let startX, scrollLeft;
  track.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  track.addEventListener('mouseleave', () => { isDown = false; });
  track.addEventListener('mouseup', () => { isDown = false; });
  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.6;
    track.scrollLeft = scrollLeft - walk;
  });
}

/* ================= LONG-FORM YOUTUBE SHOWCASE ================= */
function initLongformShowcase() {
  const cards = document.querySelectorAll('.longform-card');

  cards.forEach(card => {
    const playBtn = card.querySelector('.longform-play-btn');
    const triggerBtn = card.querySelector('.longform-trigger-btn');
    const thumbWrap = card.querySelector('.longform-thumb-wrap');
    const ytId = (playBtn && playBtn.dataset.ytId) || (triggerBtn && triggerBtn.dataset.ytId);

    function triggerVideo(e) {
      if (e) e.stopPropagation();
      const data = LONGFORM_DATA[ytId];
      if (!data) return;

      openCinemaModal({
        youtubeId: ytId,
        title: data.title,
        client: data.client,
        tag: data.tag,
        desc: data.desc,
        distribution: data.distribution,
        retention: data.retention,
        reachLabel: data.reachLabel,
        format: data.format,
        hookSpeed: data.hookSpeed,
        audioMaster: data.audioMaster,
        motionVfx: data.motionVfx,
        blueprintDesc: data.blueprintDesc,
        mode: 'mode-widescreen',
        poster: ''
      });
    }

    if (playBtn) playBtn.addEventListener('click', triggerVideo);
    if (triggerBtn) triggerBtn.addEventListener('click', triggerVideo);
    if (thumbWrap) thumbWrap.addEventListener('click', triggerVideo);
  });
}

/* ================= INTERACTIVE 3D HERO PHONE ================= */
function initInteractive3DHeroPhone() {
  const stage = document.getElementById('heroVisualStage');
  const anchor = document.getElementById('phone3dAnchor');
  const sheen = document.getElementById('phoneGlassSheen');
  const badge1 = document.getElementById('heroBadge1');
  const badge2 = document.getElementById('heroBadge2');

  const heroImg = document.getElementById('heroPhoneImg');
  const heroBadge = document.getElementById('heroPhoneBadge');
  const heroViews = document.getElementById('heroPhoneViews');
  const heroClient = document.getElementById('heroPhoneClient');
  const heroCaption = document.getElementById('heroPhoneCaption');
  const heroPlayBtn = document.getElementById('heroPhonePlayBtn');
  const switcherBtns = document.querySelectorAll('.switcher-pill');

  if (!stage || !anchor) return;

  // 3D Parallax on Mouse Move (only on devices with hover capability)
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
  let isHovering = false;

  if (!isTouch) {
    stage.addEventListener('mousemove', (e) => {
      isHovering = true;
      const rect = stage.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    });

    stage.addEventListener('mouseenter', () => {
      isHovering = true;
    });

    stage.addEventListener('mouseleave', () => {
      isHovering = false;
      mouseX = 0;
      mouseY = 0;
    });
  }

  // Smooth animation loop using lerp for ultra-satisfying inertia
  function render3D() {
    const lerpSpeed = 0.08;
    currentX += (mouseX - currentX) * lerpSpeed;
    currentY += (mouseY - currentY) * lerpSpeed;

    const tiltX = -currentY * 16;
    const tiltY = currentX * 18;
    const liftZ = isHovering ? 28 : 8;

    anchor.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(${liftZ}px)`;

    if (sheen) {
      const sheenOffset = (currentX * 60) + 50;
      sheen.style.transform = `translateX(${sheenOffset}%) skewX(-25deg)`;
    }

    if (badge1) {
      badge1.style.transform = `translate3d(${-currentX * 24}px, ${-currentY * 18}px, 60px)`;
    }
    if (badge2) {
      badge2.style.transform = `translate3d(${currentX * 24}px, ${currentY * 18}px, 75px)`;
    }

    requestAnimationFrame(render3D);
  }

  requestAnimationFrame(render3D);

  // Interactive Story Data Switcher
  const STORIES = {
    vip: {
      img: 'assets/images/hero_phone_vip.jpg',
      badge: '<i>●</i> VIP FOUNDER REEL',
      views: '✦ 21.2K+ Network Reach',
      client: 'Founder & Executive Suite',
      caption: 'Scaling digital authority across YouTube, TikTok, Instagram & Meta with 4K shoots and high-retention ghost-scripting.',
      targetReelId: 'yt-redbull'
    },
    dew: {
      img: 'assets/images/card_mountain_dew.png',
      badge: '<i>●</i> VIRAL CAMPAIGN',
      views: '✦ Multi-Channel Campaign',
      client: 'Mountain Dew Nepal',
      caption: 'Yamaha FZ-F1 Giveaway campaign featuring high-energy pacing and interactive QR scan integration.',
      targetReelId: 'yt-auto-show'
    },
    mg: {
      img: 'assets/images/card_mg_s5.png',
      badge: '<i>●</i> EV & AUTO FEATURE',
      views: '✦ 5.0K+ YT Views (+3 Nets)',
      client: 'EV Automotive Breakdown',
      caption: 'High-impact EV vertical breakdown and commercial cinema production built for buyer conversion.',
      targetReelId: 'yt-yatri-specs'
    }
  };

  let activeStory = 'vip';

  switcherBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const storyKey = btn.dataset.reel;
      if (!STORIES[storyKey] || storyKey === activeStory) return;

      switcherBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeStory = storyKey;

      const story = STORIES[storyKey];
      heroImg.style.opacity = '0';
      heroImg.style.transform = 'scale(1.06)';

      setTimeout(() => {
        heroImg.src = story.img;
        heroBadge.innerHTML = story.badge;
        heroViews.textContent = story.views;
        heroClient.innerHTML = `${story.client} <span class="verified-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></span>`;
        heroCaption.textContent = story.caption;

        heroImg.style.opacity = '1';
        heroImg.style.transform = 'scale(1)';
      }, 180);
    });
  });

  // Play button on hero phone triggers the cinema modal
  if (heroPlayBtn) {
    heroPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = STORIES[activeStory]?.targetReelId || 'yt-redbull';
      const reel = REELS_DATA.find(r => r.id === targetId) || REELS_DATA[0];
      openCinemaModal({
        youtubeId: reel.youtubeId,
        title: reel.title,
        client: reel.client,
        tag: reel.tag,
        desc: reel.desc,
        distribution: reel.distribution,
        retention: reel.retention,
        format: reel.format,
        hookSpeed: reel.hookSpeed,
        audioMaster: reel.audioMaster,
        motionVfx: reel.motionVfx,
        blueprintDesc: reel.blueprintDesc,
        mode: 'mode-vertical',
        poster: reel.poster
      });
    });
  }
}

/* ================= NAVBAR & MOBILE DRAWER ================= */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.burger-btn');
  const drawer = document.getElementById('mobileDrawer') || document.querySelector('.mobile-drawer');
  const drawerClose = document.getElementById('mobileDrawerClose');
  const drawerLinks = document.querySelectorAll(
    '.mobile-minimal-menu a, .mobile-nav-item, .mobile-cta-btn, .m-social-btn, .mobile-drawer a'
  );

  // Glass header scroll transformation
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Mobile luxury drawer open / close
  function openDrawer() {
    if (!drawer) return;
    if (burger) {
      burger.classList.add('open');
      burger.classList.add('active');
    }
    drawer.classList.add('open');
    drawer.classList.add('active');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer) return;
    if (burger) {
      burger.classList.remove('open');
      burger.classList.remove('active');
    }
    drawer.classList.remove('open');
    drawer.classList.remove('active');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (burger) {
    burger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = drawer && (drawer.classList.contains('open') || drawer.classList.contains('active'));
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeDrawer();
    });
  }

  // Close drawer on link click
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && (drawer.classList.contains('open') || drawer.classList.contains('active'))) {
      closeDrawer();
    }
  });
}

/* ================= PRICING TOGGLE (MONTHLY VS ANNUALLY 20% OFF) ================= */
function initPricingToggle() {
  const switchBtn = document.getElementById('pricingSwitch');
  const labelMonthly = document.getElementById('lblMonthly');
  const labelAnnually = document.getElementById('lblAnnually');
  const saveBadge = document.querySelector('.pricing-toggle-wrap .save-badge');

  const priceStarter = document.getElementById('priceStarter');
  const periodStarter = document.getElementById('periodStarter');
  const discountStarter = document.getElementById('discountStarter');
  const btnStarter = document.getElementById('btnStarter');

  const priceFlow = document.getElementById('priceFlow');
  const periodFlow = document.getElementById('periodFlow');
  const discountFlow = document.getElementById('discountFlow');
  const btnFlow = document.getElementById('btnFlow');

  const btnViral = document.getElementById('btnViral');

  if (!switchBtn) return;

  let isAnnual = false;

  function updatePricing() {
    if (isAnnual) {
      switchBtn.classList.add('checked');
      if (labelAnnually) labelAnnually.classList.add('active');
      if (labelMonthly) labelMonthly.classList.remove('active');

      // Starter Plan: 25,000 -> 20,000 (-20%)
      if (priceStarter) priceStarter.textContent = '20,000';
      if (periodStarter) periodStarter.textContent = '/ month (billed monthly)';
      if (discountStarter) {
        discountStarter.textContent = '⚡ Save NPR 5,000/mo (NPR 60,000/year)';
        discountStarter.style.display = 'inline-block';
      }
      if (btnStarter) {
        btnStarter.href = `https://wa.me/9779812414094?text=${encodeURIComponent("Hi Digititup Media! I want to lock the Starter Plan with Annual 20% Discount (NPR 20,000/month - 4 reels/month). Let's discuss!")}`;
      }

      // Flow Plan: 50,000 -> 40,000 (-20%)
      if (priceFlow) priceFlow.textContent = '40,000';
      if (periodFlow) periodFlow.textContent = '/ month (billed monthly)';
      if (discountFlow) {
        discountFlow.textContent = '⚡ Save NPR 10,000/mo (NPR 1,20,000/year)';
        discountFlow.style.display = 'inline-block';
      }
      if (btnFlow) {
        btnFlow.href = `https://wa.me/9779812414094?text=${encodeURIComponent("Hi Digititup Media! I want to lock the Flow Plan with Annual 20% Discount (NPR 40,000/month - 10-12 reels/month). Let's discuss!")}`;
      }

      if (btnViral) {
        btnViral.href = `https://wa.me/9779812414094?text=${encodeURIComponent("Hi Digititup Media! I want to discuss an Annual Custom Viral Plan for enterprise video production.")}`;
      }
    } else {
      switchBtn.classList.remove('checked');
      if (labelMonthly) labelMonthly.classList.add('active');
      if (labelAnnually) labelAnnually.classList.remove('active');

      // Starter Plan: 25,000
      if (priceStarter) priceStarter.textContent = '25,000';
      if (periodStarter) periodStarter.textContent = '/ month';
      if (discountStarter) {
        discountStarter.textContent = '';
        discountStarter.style.display = 'none';
      }
      if (btnStarter) {
        btnStarter.href = `https://wa.me/9779812414094?text=${encodeURIComponent("Hi Digititup Media! I want to get started with the Starter Plan (NPR 25,000/month - 4 reels/month). Let's discuss!")}`;
      }

      // Flow Plan: 50,000
      if (priceFlow) priceFlow.textContent = '50,000';
      if (periodFlow) periodFlow.textContent = '/ month';
      if (discountFlow) {
        discountFlow.textContent = '';
        discountFlow.style.display = 'none';
      }
      if (btnFlow) {
        btnFlow.href = `https://wa.me/9779812414094?text=${encodeURIComponent("Hi Digititup Media! I want to get started with the Flow Plan (NPR 50,000/month - 10-12 reels/month). Let's discuss!")}`;
      }

      if (btnViral) {
        btnViral.href = `https://wa.me/9779812414094?text=${encodeURIComponent("Hi Digititup Media! I want to discuss a Custom Viral Plan for enterprise video production.")}`;
      }
    }
  }

  // Click on the switch slider
  switchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    isAnnual = !isAnnual;
    updatePricing();
  });

  // Click on "Pay Monthly" label
  if (labelMonthly) {
    labelMonthly.addEventListener('click', (e) => {
      e.preventDefault();
      if (isAnnual) {
        isAnnual = false;
        updatePricing();
      }
    });
  }

  // Click on "Contracted Annually" label
  if (labelAnnually) {
    labelAnnually.addEventListener('click', (e) => {
      e.preventDefault();
      if (!isAnnual) {
        isAnnual = true;
        updatePricing();
      }
    });
  }

  // Click on "20% OFF" badge
  if (saveBadge) {
    saveBadge.style.cursor = 'pointer';
    saveBadge.addEventListener('click', (e) => {
      e.preventDefault();
      isAnnual = true;
      updatePricing();
    });
  }

  // Keyboard accessibility (Space / Enter)
  switchBtn.setAttribute('tabindex', '0');
  switchBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      isAnnual = !isAnnual;
      updatePricing();
    }
  });

  // Initialize correct prices and WhatsApp links on page load
  updatePricing();
}

/* ================= CONTACT FORM ================= */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toastNotice');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cName')?.value || 'Client';
    const brand = document.getElementById('cBrand')?.value || 'Brand';
    const service = document.getElementById('cService')?.value || 'Vertical Video Production';
    const shoot = document.getElementById('cShoot')?.value || 'Not sure';
    const msg = document.getElementById('cMsg')?.value || '';

    const text = encodeURIComponent(
      `Hello Digititup Media!\n\n` +
      `*Name:* ${name}\n` +
      `*Brand / Handle:* ${brand}\n` +
      `*Service Required:* ${service}\n` +
      `*On-Location Shoot:* ${shoot}\n` +
      `*Project Details:* ${msg}\n\n` +
      `I want to book a free 30-minute creative strategy call.`
    );

    const waUrl = `https://wa.me/9779812414094?text=${text}`;

    if (toast) {
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
        window.open(waUrl, '_blank');
      }, 1200);
    } else {
      window.open(waUrl, '_blank');
    }
  });
}

/* ================= FAQ ACCORDION ================= */
function initFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}
