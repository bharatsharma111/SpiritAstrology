/**
 * Luxury Hindu & Vedic Astrology Vector Artwork (Inline SVG)
 * Palette: Deep Midnight Navy (#070E24), Celestial Blue (#0F1B3D),
 *          Royal Luminous Gold (#D4AF37), Champagne Gold (#F3D57B).
 */
window.ASTRO_SVG = {
  /**
   * Dedicated Brand Logo Slot:
   * Uses customLogoUrl if supplied in ASTRO_CONFIG.brand, falling back
   * cleanly to the built-in luminous golden circular zodiac/mandala emblem.
   */
  brandLogo: function (sizeClass, isLazy) {
    var cfg = (window.ASTRO_CONFIG && window.ASTRO_CONFIG.brand) || {};
    var customUrl = (cfg.customLogoUrl || "").trim();
    var cls = sizeClass || "brand-emblem-svg";
    if (customUrl) {
      var safeUrl = customUrl.replace(/"/g, "&quot;");
      var lazyAttr = isLazy ? ' loading="lazy"' : "";
      return `<img src="${safeUrl}" alt="Spirit Astrology by Abinash Sharma — Online Vedic Astrology and Janam Kundli Emblem" class="${cls} brand-custom-logo"${lazyAttr} onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';" />` +
        `<span class="brand-fallback-wrap" style="display:none;">${this.brandMark(cls)}</span>`;
    }
    return this.brandMark(cls);
  },

  brandMark: function (sizeClass) {
    var cls = sizeClass || "brand-emblem-svg";
    return `
      <svg viewBox="0 0 64 64" class="${cls}" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="logoHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.45"/>
            <stop offset="55%" stop-color="#D4AF37" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="logoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F3D57B"/>
            <stop offset="50%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#B68B22"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="#070E24"/>
        <circle cx="32" cy="32" r="29" fill="url(#logoHalo)" stroke="url(#logoGold)" stroke-width="1.5"/>
        <circle cx="32" cy="32" r="24" stroke="#D4AF37" stroke-width="1.2" stroke-dasharray="1.5 4.8" opacity="0.9"/>
        <circle cx="32" cy="32" r="20.5" stroke="#D4AF37" stroke-width="0.9" opacity="0.75"/>
        <!-- 8-pointed Vedic Ashtalakshmi / Mandala Star -->
        <rect x="20" y="20" width="24" height="24" stroke="url(#logoGold)" stroke-width="1.25" fill="rgba(212,175,55,0.08)"/>
        <rect x="20" y="20" width="24" height="24" transform="rotate(45 32 32)" stroke="url(#logoGold)" stroke-width="1.25" fill="rgba(212,175,55,0.08)"/>
        <!-- Glowing Center Motif -->
        <circle cx="32" cy="32" r="8.5" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
        <circle cx="32" cy="32" r="4" fill="#F3D57B"/>
        <circle cx="32" cy="32" r="1.8" fill="#070E24"/>
      </svg>
    `;
  },

  /**
   * Central Hero Hindu/Vedic Astrology Centerpiece:
   * Sacred Sri Yantra geometry + Lotus petals + Subtle Om accent +
   * Surya (Sun) & Chandra (Moon) motifs + 12 Outer Zodiac markers.
   */
  heroMandala: function () {
    return `
      <svg viewBox="0 0 480 480" class="art-svg hero-mandala-svg" role="img" aria-label="Sacred Vedic Sri Yantra and Zodiac Mandala">
        <defs>
          <radialGradient id="cosmicGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.34"/>
            <stop offset="32%" stop-color="#D4AF37" stop-opacity="0.14"/>
            <stop offset="72%" stop-color="#0F1B3D" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="binduAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF4C8" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#F3D57B" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="royalGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F3D57B"/>
            <stop offset="50%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#AA8020"/>
          </linearGradient>
        </defs>

        <!-- Cosmic Backdrop Glow & Starlight -->
        <circle cx="240" cy="240" r="234" fill="url(#cosmicGlow)"/>
        <g fill="#F3D57B" opacity="0.72">
          <circle cx="64" cy="78" r="1.6"/>
          <circle cx="418" cy="84" r="1.8"/>
          <circle cx="430" cy="390" r="1.5"/>
          <circle cx="54" cy="384" r="1.7"/>
          <circle cx="110" cy="48" r="1.2"/>
          <circle cx="372" cy="432" r="1.3"/>
          <circle cx="42" cy="236" r="1.4"/>
          <circle cx="442" cy="242" r="1.4"/>
        </g>

        <!-- Outer Bhupura Sacred Square Frame (Vedic Yantra Gate) -->
        <g stroke="url(#royalGoldGrad)" stroke-width="1.2" opacity="0.48" fill="none">
          <path d="M54,54 H196 V38 H284 V54 H426 V196 H442 V284 H426 V426 H284 V442 H196 V426 H54 V284 H38 V196 H54 Z"/>
          <path d="M64,64 H202 V48 H278 V64 H416 V202 H432 V278 H416 V416 H278 V432 H202 V416 H64 V278 H48 V202 H64 Z"/>
        </g>

        <!-- Outer 12-Rashi Zodiac Ring -->
        <circle cx="240" cy="240" r="200" fill="rgba(15, 27, 61, 0.55)" stroke="url(#royalGoldGrad)" stroke-width="1.8"/>
        <circle cx="240" cy="240" r="176" fill="rgba(7, 14, 36, 0.72)" stroke="#D4AF37" stroke-width="1.2"/>
        <circle cx="240" cy="240" r="188" fill="none" stroke="#F3D57B" stroke-width="3.5" stroke-dasharray="1.2 14.5" opacity="0.55"/>

        <!-- 12 Zodiac Sector Dividers & Luminous Star Markers -->
        <g stroke="#D4AF37" stroke-width="0.9" opacity="0.65">
          <line x1="240" y1="40" x2="240" y2="64"/>
          <line x1="240" y1="416" x2="240" y2="440"/>
          <line x1="40" y1="240" x2="64" y2="240"/>
          <line x1="416" y1="240" x2="440" y2="240"/>
          <line x1="140" y1="67" x2="152" y2="88"/>
          <line x1="328" y1="392" x2="340" y2="413"/>
          <line x1="340" y1="67" x2="328" y2="88"/>
          <line x1="152" y1="392" x2="140" y2="413"/>
          <line x1="67" y1="140" x2="88" y2="152"/>
          <line x1="392" y1="328" x2="413" y2="340"/>
          <line x1="413" y1="140" x2="392" y2="152"/>
          <line x1="88" y1="328" x2="67" y2="340"/>
        </g>

        <!-- 12 Rashi / Nakshatra Golden Geometric Markers (pure vector, zero emoji fallback) -->
        <g fill="#F3D57B" stroke="#D4AF37" stroke-width="0.6" opacity="0.92">
          <polygon points="240,46 242,51 247,52 242,53 240,58 238,53 233,52 238,51"/>
          <circle cx="334" cy="77" r="3" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
          <circle cx="334" cy="77" r="1.2" fill="#F3D57B"/>
          <polygon points="403,140 404.8,144.2 409,146 404.8,147.8 403,152 401.2,147.8 397,146 401.2,144.2"/>
          <polygon points="428,234 430,239 435,240 430,241 428,246 426,241 421,240 426,239"/>
          <circle cx="403" cy="334" r="3" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
          <circle cx="403" cy="334" r="1.2" fill="#F3D57B"/>
          <polygon points="334,397 335.8,401.2 340,403 335.8,404.8 334,409 332.2,404.8 328,403 332.2,401.2"/>
          <polygon points="240,422 242,427 247,428 242,429 240,434 238,429 233,428 238,427"/>
          <circle cx="146" cy="403" r="3" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
          <circle cx="146" cy="403" r="1.2" fill="#F3D57B"/>
          <polygon points="77,328 78.8,332.2 83,334 78.8,335.8 77,340 75.2,335.8 71,334 75.2,332.2"/>
          <polygon points="52,234 54,239 59,240 54,241 52,246 50,241 45,240 50,239"/>
          <circle cx="77" cy="146" r="3" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
          <circle cx="77" cy="146" r="1.2" fill="#F3D57B"/>
          <polygon points="146,71 147.8,75.2 152,77 147.8,78.8 146,83 144.2,78.8 140,77 144.2,75.2"/>
        </g>

        <!-- Surya (Sun) & Chandra (Crescent Moon) Celestial Motifs -->
        <g transform="translate(86, 86)">
          <circle cx="0" cy="0" r="14" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="6" fill="#F3D57B"/>
          <g stroke="#F3D57B" stroke-width="1.2" stroke-linecap="round">
            <line x1="0" y1="-11" x2="0" y2="-8"/>
            <line x1="0" y1="8" x2="0" y2="11"/>
            <line x1="-11" y1="0" x2="-8" y2="0"/>
            <line x1="8" y1="0" x2="11" y2="0"/>
            <line x1="-8" y1="-8" x2="-6" y2="-6"/>
            <line x1="6" y1="6" x2="8" y2="8"/>
            <line x1="8" y1="-8" x2="6" y2="-6"/>
            <line x1="-6" y1="6" x2="-8" y2="8"/>
          </g>
        </g>
        <g transform="translate(394, 86)">
          <circle cx="0" cy="0" r="14" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.2"/>
          <path d="M3,-8 A8.5,8.5 0 1,0 3,8 A6.8,6.8 0 1,1 3,-8 Z" fill="#F3D57B"/>
        </g>

        <!-- 16-Petal & 8-Petal Lotus Rings (Padma) -->
        <circle cx="240" cy="240" r="154" fill="none" stroke="#D4AF37" stroke-width="1.2" opacity="0.8"/>
        <g fill="rgba(212, 175, 55, 0.12)" stroke="#D4AF37" stroke-width="1.15">
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(45 240 240)"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(90 240 240)"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(135 240 240)"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(180 240 240)"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(225 240 240)"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(270 240 240)"/>
          <path d="M240,86 C252,102 252,118 240,126 C228,118 228,102 240,86 Z" transform="rotate(315 240 240)"/>
        </g>
        <g fill="rgba(243, 213, 123, 0.08)" stroke="#D4AF37" stroke-width="0.95" opacity="0.8">
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(22.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(67.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(112.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(157.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(202.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(247.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(292.5 240 240)"/>
          <path d="M240,94 C249,108 249,120 240,128 C231,120 231,108 240,94 Z" transform="rotate(337.5 240 240)"/>
        </g>

        <!-- Sacred Sri Yantra Core (Interlocking Shiva-Shakti Triangles) -->
        <circle cx="240" cy="240" r="114" fill="#081028" stroke="url(#royalGoldGrad)" stroke-width="1.6"/>
        <g fill="rgba(212, 175, 55, 0.06)" stroke="url(#royalGoldGrad)" stroke-width="1.45" stroke-linejoin="round">
          <!-- Outer Upward & Downward Triangles -->
          <polygon points="240,130 335,295 145,295"/>
          <polygon points="240,350 335,185 145,185"/>
          <!-- Mid Interlocking Triangles -->
          <polygon points="240,152 316,282 164,282"/>
          <polygon points="240,328 316,198 164,198"/>
          <!-- Inner Interlocking Triangles -->
          <polygon points="240,178 294,270 186,270"/>
          <polygon points="240,302 294,210 186,210"/>
          <!-- Central Shakti Triangle -->
          <polygon points="240,276 270,224 210,224" fill="rgba(243, 213, 123, 0.14)"/>
        </g>

        <!-- Glowing Bindu Center with Subtle Devanagari Om (ॐ) -->
        <circle cx="240" cy="240" r="32" fill="url(#binduAura)"/>
        <circle cx="240" cy="240" r="22" fill="#070E24" stroke="#F3D57B" stroke-width="1.6"/>
        <text x="240" y="249" fill="#F3D57B" font-family="'Noto Serif Devanagari', Georgia, serif" font-size="26" font-weight="700" text-anchor="middle">ॐ</text>
      </svg>
    `;
  },

  /**
   * About & Why-Consult Celestial Wheel:
   * Navagraha & 12-Rashi Chakra on Deep Midnight Navy.
   */
  celestialWheel: function () {
    return `
      <svg viewBox="0 0 380 380" class="art-svg celestial-wheel-svg" role="img" aria-label="Navagraha and Zodiac Celestial Wheel">
        <defs>
          <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.32"/>
            <stop offset="55%" stop-color="#D4AF37" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="190" cy="190" r="184" fill="url(#wheelGlow)"/>
        <circle cx="190" cy="190" r="168" fill="#0B1533" stroke="#D4AF37" stroke-width="1.8"/>
        <circle cx="190" cy="190" r="144" fill="#070E24" stroke="#F3D57B" stroke-width="1.1"/>
        <circle cx="190" cy="190" r="112" fill="rgba(15, 27, 61, 0.85)" stroke="#D4AF37" stroke-width="1.2"/>
        <circle cx="190" cy="190" r="78" fill="#070E24" stroke="#D4AF37" stroke-width="1" stroke-dasharray="3 4"/>

        <!-- 12 House Radial Spokes -->
        <g stroke="#D4AF37" stroke-width="0.9" opacity="0.55">
          <line x1="190" y1="22" x2="190" y2="358"/>
          <line x1="22" y1="190" x2="358" y2="190"/>
          <line x1="71" y1="71" x2="309" y2="309"/>
          <line x1="309" y1="71" x2="71" y2="309"/>
          <line x1="106" y1="45" x2="274" y2="335"/>
          <line x1="274" y1="45" x2="106" y2="335"/>
          <line x1="45" y1="106" x2="335" y2="274"/>
          <line x1="335" y1="106" x2="45" y2="274"/>
        </g>

        <!-- Navagraha Orbs along Concentric Planetary Orbits -->
        <g fill="#F3D57B">
          <circle cx="190" cy="46" r="4.5"/>
          <circle cx="292" cy="88" r="4"/>
          <circle cx="334" cy="190" r="4.5"/>
          <circle cx="292" cy="292" r="3.8"/>
          <circle cx="190" cy="334" r="4.5"/>
          <circle cx="88" cy="292" r="4"/>
          <circle cx="46" cy="190" r="4.5"/>
          <circle cx="88" cy="88" r="3.8"/>
          <circle cx="190" cy="112" r="3.5" fill="#D4AF37"/>
          <circle cx="268" cy="190" r="3.5" fill="#D4AF37"/>
        </g>

        <!-- Sacred 8-Pointed Vedic Star -->
        <rect x="135" y="135" width="110" height="110" fill="rgba(212,175,55,0.1)" stroke="#D4AF37" stroke-width="1.4"/>
        <rect x="135" y="135" width="110" height="110" transform="rotate(45 190 190)" fill="rgba(212,175,55,0.1)" stroke="#F3D57B" stroke-width="1.4"/>

        <!-- Radiant Surya Core -->
        <circle cx="190" cy="190" r="34" fill="#0F1B3D" stroke="#F3D57B" stroke-width="1.6"/>
        <circle cx="190" cy="190" r="14" fill="#F3D57B"/>
        <circle cx="190" cy="190" r="6" fill="#070E24"/>
      </svg>
    `;
  },

  /**
   * Six Distinct, Rich Hindu & Vedic Astrology Service Illustrations
   */
  serviceIllustration: function (iconId) {
    var icons = {
      kundali: `
        <svg viewBox="0 0 140 140" class="service-art-svg" role="img" aria-label="North Indian Janam Kundli birth chart analysis illustration">
          <defs>
            <radialGradient id="kGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="124" rx="18" fill="#08112B" stroke="rgba(212,175,55,0.45)" stroke-width="1.4"/>
          <circle cx="70" cy="70" r="56" fill="url(#kGlow)"/>
          <!-- North Indian Janam Kundali Chart -->
          <rect x="26" y="26" width="88" height="88" fill="rgba(15,27,61,0.9)" stroke="#D4AF37" stroke-width="1.8"/>
          <polygon points="70,26 114,70 70,114 26,70" fill="rgba(212,175,55,0.1)" stroke="#F3D57B" stroke-width="1.4"/>
          <line x1="26" y1="26" x2="114" y2="114" stroke="#D4AF37" stroke-width="1.2"/>
          <line x1="114" y1="26" x2="26" y2="114" stroke="#D4AF37" stroke-width="1.2"/>
          <!-- Devanagari House Numerals -->
          <g fill="#F3D57B" font-family="'Noto Serif Devanagari', Georgia, serif" font-size="11" font-weight="700" text-anchor="middle">
            <text x="70" y="51">१</text>
            <text x="45" y="74">४</text>
            <text x="70" y="99">७</text>
            <text x="95" y="74">१०</text>
          </g>
          <!-- Planetary Dots & Surya Accent -->
          <circle cx="70" cy="70" r="4" fill="#F3D57B"/>
          <circle cx="48" cy="39" r="2.3" fill="#F3D57B"/>
          <circle cx="92" cy="101" r="2.3" fill="#D4AF37"/>
          <circle cx="101" cy="48" r="2.3" fill="#F3D57B"/>
        </svg>
      `,
      vastu: `
        <svg viewBox="0 0 140 140" class="service-art-svg" role="img" aria-label="Vastu Purusha Mandala home and office Vastu consultation illustration">
          <defs>
            <radialGradient id="vGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="124" rx="18" fill="#08112B" stroke="rgba(212,175,55,0.45)" stroke-width="1.4"/>
          <circle cx="70" cy="70" r="56" fill="url(#vGlow)"/>
          <!-- Vastu Purusha Mandala 3x3 Sacred Grid -->
          <rect x="28" y="28" width="84" height="84" fill="rgba(15,27,61,0.9)" stroke="#D4AF37" stroke-width="1.7"/>
          <line x1="56" y1="28" x2="56" y2="112" stroke="rgba(212,175,55,0.45)" stroke-width="1"/>
          <line x1="84" y1="28" x2="84" y2="112" stroke="rgba(212,175,55,0.45)" stroke-width="1"/>
          <line x1="28" y1="56" x2="112" y2="56" stroke="rgba(212,175,55,0.45)" stroke-width="1"/>
          <line x1="28" y1="84" x2="112" y2="84" stroke="rgba(212,175,55,0.45)" stroke-width="1"/>
          <!-- Ashtadikpala 8-Directional Star Compass -->
          <polygon points="70,22 77,63 118,70 77,77 70,118 63,77 22,70 63,63" fill="rgba(212,175,55,0.18)" stroke="#F3D57B" stroke-width="1.35"/>
          <polygon points="39,39 67,63 101,39 77,67 101,101 73,77 39,101 63,73" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.75"/>
          <!-- Brahmasthan Center Lotus -->
          <circle cx="70" cy="70" r="11" fill="#070E24" stroke="#F3D57B" stroke-width="1.5"/>
          <circle cx="70" cy="70" r="4" fill="#F3D57B"/>
        </svg>
      `,
      hastrekha: `
        <svg viewBox="0 0 140 140" class="service-art-svg" role="img" aria-label="Hastrekha Vedic palmistry palm lines illustration">
          <defs>
            <radialGradient id="hGlow" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="124" rx="18" fill="#08112B" stroke="rgba(212,175,55,0.45)" stroke-width="1.4"/>
          <circle cx="70" cy="72" r="54" fill="url(#hGlow)"/>
          <circle cx="70" cy="70" r="48" fill="none" stroke="#D4AF37" stroke-width="1" stroke-dasharray="3 4" opacity="0.65"/>
          <!-- Luminous Golden Hastrekha Palm -->
          <path d="M51 112 L51 90 C44 86 39 76 39 67 C39 63 43 61 46 64 L51 73 L51 45 C51 41 56.5 41 56.5 45 L56.5 65 L59.5 37 C59.5 33 65.5 33 65.5 37 L65.5 64 L70 35 C70 31 76 31 76 35 L76 64 L81 41 C81 37 86.5 37 86.5 41 L86.5 72 L92.5 61 C95 57.5 99.5 60 98 65 C94.5 79 89 89 86.5 94 L86.5 112 Z" fill="rgba(15,27,61,0.92)" stroke="#F3D57B" stroke-width="1.7" stroke-linejoin="round"/>
          <!-- Sacred Palm Lines (Hridaya, Mastishka, Jeevan, Bhagya) -->
          <path d="M55 77 C65 74 75 75 84 80" fill="none" stroke="#F3D57B" stroke-width="1.45" stroke-linecap="round"/>
          <path d="M55 86 C66 84 76 88 83 94" fill="none" stroke="#D4AF37" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M62 77 C60 89 64 99 71 106" fill="none" stroke="#F3D57B" stroke-width="1.45" stroke-linecap="round"/>
          <line x1="70" y1="68" x2="70" y2="106" stroke="#D4AF37" stroke-width="1.1" stroke-dasharray="2 2"/>
          <!-- Planetary Mount Star Accents -->
          <circle cx="54" cy="49" r="1.8" fill="#F3D57B"/>
          <circle cx="73" cy="39" r="1.8" fill="#F3D57B"/>
          <circle cx="84" cy="46" r="1.8" fill="#F3D57B"/>
        </svg>
      `,
      marriage: `
        <svg viewBox="0 0 140 140" class="service-art-svg" role="img" aria-label="Kundli matching for marriage consultation illustration">
          <defs>
            <radialGradient id="mGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="124" rx="18" fill="#08112B" stroke="rgba(212,175,55,0.45)" stroke-width="1.4"/>
          <circle cx="70" cy="70" r="56" fill="url(#mGlow)"/>
          <!-- Interlocking Sacred Kundali Milan Rings -->
          <circle cx="56" cy="72" r="26" fill="rgba(212,175,55,0.08)" stroke="#F3D57B" stroke-width="1.8"/>
          <circle cx="84" cy="72" r="26" fill="rgba(212,175,55,0.08)" stroke="#D4AF37" stroke-width="1.8"/>
          <circle cx="56" cy="72" r="19" fill="none" stroke="#D4AF37" stroke-width="1" stroke-dasharray="2.5 3"/>
          <circle cx="84" cy="72" r="19" fill="none" stroke="#F3D57B" stroke-width="1" stroke-dasharray="2.5 3"/>
          <!-- Sacred Agni Flame & Surya/Chandra Harmony -->
          <path d="M70 25 C77 35 77 43 70 48 C63 43 63 35 70 25 Z" fill="#F3D57B" stroke="#D4AF37" stroke-width="1.2"/>
          <circle cx="34" cy="36" r="3" fill="#F3D57B"/>
          <path d="M107,32 A6,6 0 1,0 107,42 A4.5,4.5 0 1,1 107,32 Z" fill="#F3D57B"/>
          <!-- Ceremonial Garland Arc -->
          <path d="M40 106 Q70 118 100 106" fill="none" stroke="#F3D57B" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="70" cy="112" r="3" fill="#F3D57B"/>
        </svg>
      `,
      karmakand: `
        <svg viewBox="0 0 140 140" class="service-art-svg" role="img" aria-label="Sacred Kalash and Diya for Vedic Karmakand and Puja guidance">
          <defs>
            <radialGradient id="pGlow" cx="50%" cy="42%" r="52%">
              <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="124" rx="18" fill="#08112B" stroke="rgba(212,175,55,0.45)" stroke-width="1.4"/>
          <circle cx="70" cy="64" r="56" fill="url(#pGlow)"/>
          <!-- Sacred Radiant Diya Flame -->
          <path d="M70 22 C79 35 80 46 70 53 C60 46 61 35 70 22 Z" fill="#F3D57B" stroke="#D4AF37" stroke-width="1.3"/>
          <path d="M70 33 C74 40 74 46 70 49 C66 46 66 40 70 33 Z" fill="#FFF7D6"/>
          <!-- Mango Leaves Crown -->
          <path d="M54 63 Q44 50 37 57 Q46 65 54 63 Z" fill="rgba(212,175,55,0.28)" stroke="#F3D57B" stroke-width="1.2"/>
          <path d="M86 63 Q96 50 103 57 Q94 65 86 63 Z" fill="rgba(212,175,55,0.28)" stroke="#F3D57B" stroke-width="1.2"/>
          <!-- Ornate Sacred Kalash -->
          <path d="M44 68 C44 90 55 104 70 104 C85 104 96 90 96 68 Z" fill="rgba(15,27,61,0.95)" stroke="#F3D57B" stroke-width="1.8"/>
          <ellipse cx="70" cy="68" rx="26" ry="6.5" fill="#172855" stroke="#F3D57B" stroke-width="1.5"/>
          <rect x="52" y="104" width="36" height="7" rx="3.5" fill="#D4AF37"/>
          <!-- Om Accent on Kalash -->
          <text x="70" y="92" fill="#F3D57B" font-family="'Noto Serif Devanagari', Georgia, serif" font-size="16" font-weight="700" text-anchor="middle">ॐ</text>
        </svg>
      `,
      career: `
        <svg viewBox="0 0 140 140" class="service-art-svg" role="img" aria-label="Rising Surya and constellation for career guidance by Janam Kundli">
          <defs>
            <radialGradient id="cGlow" cx="50%" cy="55%" r="52%">
              <stop offset="0%" stop-color="#F3D57B" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#070E24" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="124" rx="18" fill="#08112B" stroke="rgba(212,175,55,0.45)" stroke-width="1.4"/>
          <circle cx="70" cy="70" r="56" fill="url(#cGlow)"/>
          <!-- Celestial Astrolabe Ring -->
          <circle cx="70" cy="70" r="46" fill="none" stroke="#D4AF37" stroke-width="1.2" stroke-dasharray="2.5 4"/>
          <!-- Rising Surya Horizon & Rays -->
          <path d="M28 84 L112 84" stroke="#D4AF37" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M44 84 A26 26 0 0 1 96 84" fill="rgba(243,213,123,0.2)" stroke="#F3D57B" stroke-width="1.7"/>
          <g stroke="#F3D57B" stroke-width="1.5" stroke-linecap="round">
            <line x1="70" y1="30" x2="70" y2="46"/>
            <line x1="45" y1="41" x2="54" y2="51"/>
            <line x1="95" y1="41" x2="86" y2="51"/>
            <line x1="33" y1="62" x2="44" y2="66"/>
            <line x1="107" y1="62" x2="96" y2="66"/>
          </g>
          <!-- Ascending Constellation Path -->
          <path d="M40 105 L58 94 L72 99 L98 76" fill="none" stroke="#F3D57B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="40" cy="105" r="2.5" fill="#D4AF37"/>
          <circle cx="58" cy="94" r="2.5" fill="#D4AF37"/>
          <circle cx="72" cy="99" r="2.5" fill="#D4AF37"/>
          <polygon points="98,70 100,75 105,76 100,78 98,83 96,78 91,76 96,75" fill="#F3D57B"/>
        </svg>
      `
    };
    return icons[iconId] || icons.kundali;
  }
};
