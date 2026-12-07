window.KratonFlipbook = window.KratonFlipbook || {};

window.KratonFlipbook.Illustrations = (function () {
  function batikParangSvg(idSuffix) {
    var patId = 'parang-pattern-' + (idSuffix || 'front');
    return `
      <svg class="cover-batik-bg" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="${patId}" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
            <rect width="80" height="80" fill="#2c170b"/>
            <!-- Lereng S-curves Parang -->
            <path d="M-10,20 C10,2 30,2 50,20 C70,38 90,38 110,20" fill="none" stroke="#f2dfb4" stroke-width="11" stroke-linecap="round" opacity="0.92"/>
            <path d="M-10,20 C10,2 30,2 50,20 C70,38 90,38 110,20" fill="none" stroke="#8b4d23" stroke-width="5" stroke-linecap="round"/>
            <path d="M-10,60 C10,42 30,42 50,60 C70,78 90,78 110,60" fill="none" stroke="#f2dfb4" stroke-width="11" stroke-linecap="round" opacity="0.92"/>
            <path d="M-10,60 C10,42 30,42 50,60 C70,78 90,78 110,60" fill="none" stroke="#8b4d23" stroke-width="5" stroke-linecap="round"/>
            <!-- Garis pemisah emas -->
            <line x1="0" y1="40" x2="80" y2="40" stroke="#d4af37" stroke-width="1.6" opacity="0.8"/>
            <line x1="0" y1="0" x2="80" y2="0" stroke="#d4af37" stroke-width="1.6" opacity="0.8"/>
            <!-- Mlinjon diamond accents -->
            <polygon points="20,40 26,34 32,40 26,46" fill="#d4af37" opacity="0.9"/>
            <polygon points="60,40 66,34 72,40 66,46" fill="#d4af37" opacity="0.9"/>
            <circle cx="40" cy="20" r="2.2" fill="#2c170b"/>
            <circle cx="40" cy="60" r="2.2" fill="#2c170b"/>
          </pattern>
        </defs>
        <rect width="400" height="560" fill="url(#${patId})"/>
        <rect width="400" height="560" fill="rgba(26, 13, 6, 0.24)"/>
      </svg>
    `;
  }

  function kratonEmblemSvg() {
    return `
      <svg viewBox="0 0 180 140" width="145" height="115" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGradEmblem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff0a8"/>
            <stop offset="50%" stop-color="#d4af37"/>
            <stop offset="100%" stop-color="#8c6411"/>
          </linearGradient>
        </defs>
        <!-- Gunungan / Joglo Crown Silhouette -->
        <path d="M90 12 C110 34 134 52 142 84 C146 100 138 112 124 114 L56 114 C42 112 34 100 38 84 C46 52 70 34 90 12 Z" fill="rgba(26,63,43,0.9)" stroke="url(#goldGradEmblem)" stroke-width="3"/>
        <!-- Joglo Roof Lines inside Emblem showing angle -->
        <polyline points="48,96 90,62 132,96" fill="none" stroke="#fff0a8" stroke-width="3" stroke-linecap="round"/>
        <polyline points="62,96 90,74 118,96" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round"/>
        <!-- Angle arc highlight at apex -->
        <path d="M77,73 A16,16 0 0,0 103,73" fill="none" stroke="#f7df85" stroke-width="2" stroke-dasharray="3 2"/>
        <circle cx="90" cy="62" r="4" fill="#fff0a8"/>
        <!-- Protractor base -->
        <path d="M58,108 L122,108" stroke="url(#goldGradEmblem)" stroke-width="2.5" stroke-linecap="round"/>
        <text x="90" y="131" text-anchor="middle" fill="#f7df85" font-family="Cinzel, serif" font-size="10.5" font-weight="700" letter-spacing="1.4">KRATON YOGYAKARTA</text>
      </svg>
    `;
  }

  function bagianSudutSvg() {
    return `
      <svg viewBox="0 0 360 155" width="100%" style="max-height:145px" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="360" height="155" rx="8" fill="#fffdf6" stroke="#d4af37" stroke-width="1.2"/>
        <!-- Kaki Sudut OA & OB -->
        <path d="M90,115 L255,115" stroke="#1a3f2b" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="262,115 250,109 250,121" fill="#1a3f2b"/>
        <path d="M90,115 L210,36" stroke="#1a3f2b" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="216,32 203,34 210,44" fill="#1a3f2b"/>
        <!-- Daerah Sudut Arc -->
        <path d="M138,115 A48,48 0 0,0 130,89" fill="rgba(212,175,55,0.28)" stroke="#b88917" stroke-width="2.5"/>
        <path d="M90,115 L138,115 A48,48 0 0,0 130,89 Z" fill="rgba(212,175,55,0.2)"/>
        <!-- Titik Sudut O -->
        <circle cx="90" cy="115" r="6" fill="#b91c1c" stroke="#fff" stroke-width="1.5"/>
        <!-- Labels -->
        <text x="72" y="128" font-size="11.5" font-weight="700" fill="#b91c1c">O (Titik Sudut)</text>
        <text x="218" y="34" font-size="11.5" font-weight="700" fill="#1a3f2b">A</text>
        <text x="266" y="120" font-size="11.5" font-weight="700" fill="#1a3f2b">B</text>
        <text x="165" y="60" font-size="10.5" font-weight="600" fill="#472817" transform="rotate(-33 165,60)">Kaki Sudut OA</text>
        <text x="158" y="132" font-size="10.5" font-weight="600" fill="#472817">Kaki Sudut OB</text>
        <text x="148" y="101" font-size="10.5" font-weight="700" fill="#9c7417">Daerah Sudut ∠AOB</text>
      </svg>
    `;
  }

  function miniAngleSvg(type) {
    if (type === 'lancip') {
      return `
        <svg viewBox="0 0 120 72" width="110" height="66" xmlns="http://www.w3.org/2000/svg">
          <path d="M22,58 L98,58" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
          <path d="M22,58 L78,16" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
          <path d="M52,58 A30,30 0 0,0 46,40" fill="none" stroke="#d4af37" stroke-width="2.5"/>
          <circle cx="22" cy="58" r="4" fill="#b91c1c"/>
          <text x="58" y="49" font-size="11" font-weight="700" fill="#9c7417">45°</text>
        </svg>
      `;
    }
    if (type === 'siku') {
      return `
        <svg viewBox="0 0 120 72" width="110" height="66" xmlns="http://www.w3.org/2000/svg">
          <path d="M30,58 L96,58" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
          <path d="M30,58 L30,12" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
          <polyline points="30,42 46,42 46,58" fill="rgba(212,175,55,0.2)" stroke="#d4af37" stroke-width="2.2"/>
          <circle cx="30" cy="58" r="4" fill="#b91c1c"/>
          <text x="53" y="46" font-size="11" font-weight="700" fill="#9c7417">90°</text>
        </svg>
      `;
    }
    if (type === 'tumpul') {
      return `
        <svg viewBox="0 0 120 72" width="110" height="66" xmlns="http://www.w3.org/2000/svg">
          <path d="M58,58 L108,58" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
          <path d="M58,58 L18,22" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
          <path d="M84,58 A26,26 0 0,0 39,40" fill="none" stroke="#d4af37" stroke-width="2.5"/>
          <circle cx="58" cy="58" r="4" fill="#b91c1c"/>
          <text x="55" y="29" font-size="11" font-weight="700" fill="#9c7417">130°</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 120 72" width="110" height="66" xmlns="http://www.w3.org/2000/svg">
        <path d="M14,52 L106,52" stroke="#1a3f2b" stroke-width="3" stroke-linecap="round"/>
        <path d="M36,52 A24,24 0 0,1 84,52" fill="rgba(212,175,55,0.22)" stroke="#d4af37" stroke-width="2.5"/>
        <circle cx="60" cy="52" r="4" fill="#b91c1c"/>
        <text x="60" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#9c7417">180°</text>
      </svg>
    `;
  }

  function kratonJogloSceneSvg() {
    return `
      <svg viewBox="0 0 360 150" width="100%" style="max-height:142px" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#faf2df" stroke="#c7a144" stroke-width="1.2"/>
        <!-- Sky / Ground -->
        <rect x="10" y="122" width="340" height="18" rx="4" fill="#e6d3ac"/>
        <!-- Joglo Brunjung Roof (Tumpul at top, Lancip at eaves) -->
        <polygon points="180,18 128,58 232,58" fill="#6d3f23" stroke="#3b2010" stroke-width="2"/>
        <polygon points="128,58 55,86 305,86 232,58" fill="#8b4f2b" stroke="#3b2010" stroke-width="2"/>
        <!-- Soko Guru Pillars (Siku-siku 90 deg with floor) -->
        <rect x="115" y="86" width="10" height="36" fill="#472817"/>
        <rect x="175" y="86" width="10" height="36" fill="#472817"/>
        <rect x="235" y="86" width="10" height="36" fill="#472817"/>
        <!-- Highlighted Angles -->
        <!-- 1. Tumpul on Joglo Peak -->
        <path d="M164,30 A20,20 0 0,0 196,30" fill="none" stroke="#f7df85" stroke-width="2.5"/>
        <circle cx="180" cy="18" r="3.5" fill="#f7df85"/>
        <text x="180" y="13" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8c580f">Atap Brunjung (~105° Tumpul)</text>
        <!-- 2. Lancip on Left Eave -->
        <path d="M84,86 A24,24 0 0,0 76,77" fill="none" stroke="#16a34a" stroke-width="2.5"/>
        <text x="16" y="75" font-size="9.5" font-weight="700" fill="#1a3f2b">Ujung Atap (~35° Lancip)</text>
        <!-- 3. Siku-siku on Pillar -->
        <polyline points="245,112 255,112 255,122" fill="none" stroke="#b91c1c" stroke-width="2"/>
        <text x="258" y="114" font-size="9.5" font-weight="700" fill="#b91c1c">Soko Guru (90° Siku-siku)</text>
      </svg>
    `;
  }

  function renderProtractorSvg(deg) {
    var rad = (deg * Math.PI) / 180;
    var cx = 160;
    var cy = 128;
    var r = 95;
    var x2 = cx + r * Math.cos(rad);
    var y2 = cy - r * Math.sin(rad);
    var arcR = 38;
    var ax = cx + arcR * Math.cos(rad);
    var ay = cy - arcR * Math.sin(rad);
    var largeArc = deg > 180 ? 1 : 0;

    var ticks = '';
    for (var a = 0; a <= 180; a += 10) {
      var ar = (a * Math.PI) / 180;
      var r1 = a % 30 === 0 ? 84 : 90;
      var xStart = cx + r1 * Math.cos(ar);
      var yStart = cy - r1 * Math.sin(ar);
      var xEnd = cx + 96 * Math.cos(ar);
      var yEnd = cy - 96 * Math.sin(ar);
      ticks += `<line x1="${xStart.toFixed(1)}" y1="${yStart.toFixed(1)}" x2="${xEnd.toFixed(1)}" y2="${yEnd.toFixed(1)}" stroke="#8c6a2b" stroke-width="${a % 30 === 0 ? 1.5 : 0.9}" />`;
    }

    return `
      <svg viewBox="0 0 320 150" width="100%" style="max-height:142px" xmlns="http://www.w3.org/2000/svg">
        <!-- Protractor Semicircle -->
        <path d="M 64,128 A 96,96 0 0,1 256,128 Z" fill="rgba(212,175,55,0.14)" stroke="#b88917" stroke-width="1.6"/>
        ${ticks}
        <text x="262" y="132" font-size="9" fill="#6b4f26" font-weight="700">0°</text>
        <text x="160" y="25" text-anchor="middle" font-size="9" fill="#6b4f26" font-weight="700">90°</text>
        <text x="48" y="132" font-size="9" fill="#6b4f26" font-weight="700">180°</text>

        <!-- Filled Angle Sector -->
        <path d="M ${cx},${cy} L ${cx + arcR},${cy} A ${arcR},${arcR} 0 ${largeArc},0 ${ax.toFixed(1)},${ay.toFixed(1)} Z" fill="rgba(26,63,43,0.22)" stroke="#1a3f2b" stroke-width="2"/>

        <!-- Base Ray & Moving Ray -->
        <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1a3f2b" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#b91c1c" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="5" fill="#d4af37" stroke="#241309" stroke-width="1.5"/>
        <text x="160" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="#2b180a">${deg}°</text>
      </svg>
    `;
  }

  return {
    batikParangSvg: batikParangSvg,
    kratonEmblemSvg: kratonEmblemSvg,
    bagianSudutSvg: bagianSudutSvg,
    miniAngleSvg: miniAngleSvg,
    kratonJogloSceneSvg: kratonJogloSceneSvg,
    renderProtractorSvg: renderProtractorSvg
  };
})();
