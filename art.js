/* Mythlings art — lightweight hand-built SVG creatures and elemental icons. */
(function () {
  'use strict';

  const TYPE_INFO = {
    flame: { label: 'FLAME', color: '#e27c57', soft: '#fff0e8', rule: 'Strong vs Grove · Weak vs Tide' },
    grove: { label: 'GROVE', color: '#529c62', soft: '#eaf7e9', rule: 'Strong vs Tide · Weak vs Flame' },
    tide: { label: 'TIDE', color: '#5689d4', soft: '#e7f3ff', rule: 'Strong vs Flame · Weak vs Grove' },
    spark: { label: 'SPARK', color: '#c59a30', soft: '#fff6d8', rule: 'Wild card — no strengths or weaknesses' },
  };

  function typeIcon(type, size) {
    const s = size || 16;
    const paths = {
      flame: '<path d="M12.6 2c.6 3.4 4.6 4.8 4.6 9.1A5.3 5.3 0 0 1 12 16.4a5.2 5.2 0 0 1-5.2-5.2c0-1.8.8-3 2-4.1 0 1.8.7 2.9 1.7 3.2-.7-2.8-.2-5.3 2.1-8.3z"/>',
      tide: '<path d="M12 2.2C9.1 6.7 5.4 10.4 5.4 14.4a6.6 6.6 0 0 0 13.2 0c0-4-3.7-7.7-6.6-12.2z"/>',
      grove: '<path d="M20.4 3.6C10.4 3.2 4.2 8.2 4.2 15c0 1.8.4 3.4 1.2 4.8 1.2-4.4 4-7.3 9-9.2-4.3 2.6-6.6 5.6-7.7 9.8 7.7 1.4 13.7-3.6 13.7-16.8z"/>',
      spark: '<path d="M13.4 2 4.2 13.8h5.9L8.9 22l9.1-12.2h-6z"/>',
    };
    return `<svg class="type-glyph" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${paths[type] || paths.spark}</svg>`;
  }

  function eyes(cx1, cx2, cy, r, dark) {
    const d = dark || '#24324a';
    return `<g>
      <ellipse cx="${cx1}" cy="${cy}" rx="${r}" ry="${r * 1.14}" fill="#fff"/>
      <ellipse cx="${cx2}" cy="${cy}" rx="${r}" ry="${r * 1.14}" fill="#fff"/>
      <circle cx="${cx1 + 1}" cy="${cy + 1}" r="${r * 0.63}" fill="${d}"/>
      <circle cx="${cx2 + 1}" cy="${cy + 1}" r="${r * 0.63}" fill="${d}"/>
      <circle cx="${cx1 - 1.2}" cy="${cy - r * 0.32}" r="${r * 0.24}" fill="#fff"/>
      <circle cx="${cx2 - 1.2}" cy="${cy - r * 0.32}" r="${r * 0.24}" fill="#fff"/>
    </g>`;
  }

  function shadow(rx) {
    return `<ellipse cx="100" cy="179" rx="${rx || 54}" ry="9" fill="#17361f" opacity=".2"/>`;
  }

  function spriggle(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5e596"/><stop offset="1" stop-color="#5dbb74"/></linearGradient>
    </defs>
    ${shadow(52)}
    <path d="M149 148 C176 152 186 130 173 113" fill="none" stroke="#53ab68" stroke-width="11" stroke-linecap="round"/>
    <path d="M173 118 C188 110 192 96 186 86 C172 92 166 104 173 118 Z" fill="#7bcf75"/>
    <ellipse cx="76" cy="168" rx="19" ry="11" fill="#5fb676"/>
    <ellipse cx="124" cy="168" rx="19" ry="11" fill="#5fb676"/>
    <path d="M100 60 C137 60 157 92 154 127 C151 158 131 174 100 174 C69 174 49 158 46 127 C43 92 63 60 100 60 Z" fill="url(#g-${u})"/>
    <ellipse cx="45" cy="128" rx="9" ry="14" transform="rotate(24 45 128)" fill="#6cc27d"/>
    <ellipse cx="155" cy="128" rx="9" ry="14" transform="rotate(-24 155 128)" fill="#6cc27d"/>
    <ellipse cx="100" cy="139" rx="31" ry="24" fill="#f2f7c8"/>
    <ellipse cx="79" cy="66" rx="18" ry="8" transform="rotate(-18 79 66)" fill="#c8f1b4" opacity=".55"/>
    <path d="M99 63 C98 48 93 40 88 32" fill="none" stroke="#4b9d5e" stroke-width="5" stroke-linecap="round"/>
    <path d="M93 45 C77 45 67 34 66 22 C82 21 94 30 93 45 Z" fill="#7fd173"/>
    <path d="M92 43 C82 37 76 31 70 25" fill="none" stroke="#58ab62" stroke-width="2" stroke-linecap="round"/>
    <path d="M102 41 C117 41 128 30 130 18 C114 17 101 26 102 41 Z" fill="#63c178"/>
    <path d="M104 39 C113 33 120 27 126 21" fill="none" stroke="#49a262" stroke-width="2" stroke-linecap="round"/>
    ${eyes(83, 117, 112, 10.5, '#203b38')}
    <ellipse cx="68" cy="131" rx="8" ry="5" fill="#ff9da0" opacity=".55"/>
    <ellipse cx="132" cy="131" rx="8" ry="5" fill="#ff9da0" opacity=".55"/>
    <path d="M91 131 Q100 140 109 131" fill="none" stroke="#31554a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="100" cy="150" rx="7" ry="4" fill="#8ccf82" opacity=".5"/>`;
  }

  function cindercub(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc070"/><stop offset="1" stop-color="#ef864b"/></linearGradient>
      <linearGradient id="f-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ff9b45"/></linearGradient>
    </defs>
    ${shadow(52)}
    <path d="M146 149 C175 155 188 133 178 114" fill="none" stroke="#ef8a4e" stroke-width="12" stroke-linecap="round"/>
    <path d="M177 90 C190 100 191 112 181 121 C171 112 169 100 177 90 Z" fill="url(#f-${u})"/>
    <path d="M178 101 C184 106 184 112 181 117 C176 112 175 106 178 101 Z" fill="#fff2ae"/>
    <path d="M57 92 L47 34 Q48 28 54 32 L94 61 Z" fill="#e67b49"/>
    <path d="M62 78 L57 50 L81 64 Z" fill="#ffd9a6"/>
    <path d="M143 92 L153 34 Q152 28 146 32 L106 61 Z" fill="#e67b49"/>
    <path d="M138 78 L143 50 L119 64 Z" fill="#ffd9a6"/>
    <path d="M100 62 C91 44 105 39 103 23 C118 35 123 50 113 63 Z" fill="url(#f-${u})"/>
    <path d="M104 58 C100 48 108 44 108 35 C115 44 114 53 109 59 Z" fill="#fff3b8"/>
    <ellipse cx="75" cy="169" rx="18" ry="10" fill="#e78049"/>
    <ellipse cx="125" cy="169" rx="18" ry="10" fill="#e78049"/>
    <path d="M100 65 C140 65 160 97 155 132 C150 160 130 174 100 174 C70 174 50 160 45 132 C40 97 60 65 100 65 Z" fill="url(#g-${u})"/>
    <ellipse cx="100" cy="143" rx="28" ry="23" fill="#fff0d4"/>
    <ellipse cx="62" cy="143" rx="11" ry="10" fill="#f29352"/>
    <ellipse cx="138" cy="143" rx="11" ry="10" fill="#f29352"/>
    <ellipse cx="100" cy="131" rx="19" ry="12" fill="#fff5df"/>
    ${eyes(82, 118, 109, 10.5, '#3a2a3c')}
    <ellipse cx="66" cy="127" rx="7" ry="4.5" fill="#ff9e86" opacity=".6"/>
    <ellipse cx="134" cy="127" rx="7" ry="4.5" fill="#ff9e86" opacity=".6"/>
    <path d="M94 124 Q100 120 106 124 Q104 130 100 130 Q96 130 94 124 Z" fill="#5c3a36"/>
    <path d="M100 130 Q96 137 90 133 M100 130 Q104 137 110 133" fill="none" stroke="#5c3a36" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M60 152 l4 3 M64 152 l-4 3 M136 152 l4 3 M140 152 l-4 3" stroke="#c26f3f" stroke-width="2" stroke-linecap="round"/>`;
  }

  function dripling(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9be0fa"/><stop offset="1" stop-color="#52a2e6"/></linearGradient>
    </defs>
    ${shadow(52)}
    <path d="M149 152 C173 160 185 146 178 128" fill="none" stroke="#52a2e6" stroke-width="11" stroke-linecap="round"/>
    <path d="M178 128 C188 140 180 152 172 148 C167 144 171 134 178 128 Z" fill="#7fcdf5"/>
    <path d="M100 63 C84 58 80 40 87 19 C103 29 115 44 113 63 Z" fill="#4a94df"/>
    <path d="M101 55 C94 45 92 36 91 28 C99 36 105 45 107 56 Z" fill="#89d3f7" opacity=".7"/>
    <path d="M47 123 C28 119 20 102 27 89 C42 96 51 108 54 122 Z" fill="#5aabeb"/>
    <path d="M153 123 C172 119 180 102 173 89 C158 96 149 108 146 122 Z" fill="#5aabeb"/>
    <ellipse cx="77" cy="169" rx="19" ry="10" fill="#4696df"/>
    <ellipse cx="123" cy="169" rx="19" ry="10" fill="#4696df"/>
    <path d="M100 60 C134 60 158 88 155 124 C152 158 130 174 100 174 C70 174 48 158 45 124 C42 88 66 60 100 60 Z" fill="url(#g-${u})"/>
    <ellipse cx="100" cy="142" rx="30" ry="23" fill="#eef9ff"/>
    <ellipse cx="78" cy="72" rx="20" ry="8" transform="rotate(-16 78 72)" fill="#d5f2ff" opacity=".65"/>
    ${eyes(84, 116, 111, 10.5, '#203654')}
    <ellipse cx="68" cy="130" rx="7" ry="4.5" fill="#7fb9f4" opacity=".6"/>
    <ellipse cx="132" cy="130" rx="7" ry="4.5" fill="#7fb9f4" opacity=".6"/>
    <path d="M92 131 Q100 139 108 131" fill="none" stroke="#2c4f73" stroke-width="3" stroke-linecap="round"/>
    <circle cx="53" cy="84" r="7" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
    <circle cx="40" cy="68" r="4" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
    <circle cx="152" cy="70" r="5" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>`;
  }

  function emberling(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa374"/><stop offset="1" stop-color="#de6b4e"/></linearGradient>
      <linearGradient id="f-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe37c"/><stop offset="1" stop-color="#ff9a47"/></linearGradient>
    </defs>
    ${shadow(46)}
    <path d="M142 150 C170 156 182 138 174 120" fill="none" stroke="#dd6b4d" stroke-width="10" stroke-linecap="round"/>
    <path d="M172 96 C185 105 186 118 176 127 C166 118 165 106 172 96 Z" fill="url(#f-${u})"/>
    <path d="M82 66 C72 52 82 42 80 30 C92 38 96 52 92 66 Z" fill="url(#f-${u})"/>
    <path d="M100 62 C96 44 106 32 104 18 C120 30 124 48 112 64 Z" fill="url(#f-${u})"/>
    <path d="M118 66 C120 54 130 46 132 36 C140 48 136 60 128 68 Z" fill="url(#f-${u})"/>
    <ellipse cx="80" cy="170" rx="17" ry="9" fill="#d46248"/>
    <ellipse cx="120" cy="170" rx="17" ry="9" fill="#d46248"/>
    <path d="M100 68 C134 68 154 96 151 130 C148 160 129 174 100 174 C71 174 52 160 49 130 C46 96 66 68 100 68 Z" fill="url(#g-${u})"/>
    <ellipse cx="100" cy="144" rx="26" ry="21" fill="#ffe4bd"/>
    <ellipse cx="55" cy="140" rx="9" ry="12" transform="rotate(28 55 140)" fill="#ef8058"/>
    <ellipse cx="145" cy="140" rx="9" ry="12" transform="rotate(-28 145 140)" fill="#ef8058"/>
    ${eyes(83, 117, 114, 10, '#3d2438')}
    <path d="M71 101 L91 106 M129 101 L109 106" stroke="#8a3e3a" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="68" cy="132" rx="6" ry="4" fill="#ffb199" opacity=".7"/>
    <ellipse cx="132" cy="132" rx="6" ry="4" fill="#ffb199" opacity=".7"/>
    <path d="M89 131 Q100 142 111 131" fill="#5c2e36"/>
    <path d="M94 133 L97 139 L100 133 L103 139 L106 133" fill="#fff"/>
    <ellipse cx="100" cy="150" rx="7" ry="4" fill="#f6b389" opacity=".7"/>`;
  }

  function mossling(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4dc86"/><stop offset="1" stop-color="#7eab5c"/></linearGradient>
    </defs>
    ${shadow(54)}
    <path d="M92 64 C72 60 56 46 54 26 C76 26 92 40 94 62 Z" fill="#74b96a"/>
    <path d="M90 60 C76 50 66 40 58 31" fill="none" stroke="#4f995d" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M108 64 C128 58 144 44 148 24 C126 26 108 40 106 62 Z" fill="#66ae69"/>
    <path d="M110 60 C124 50 134 39 143 29" fill="none" stroke="#438b58" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="74" cy="168" rx="21" ry="12" fill="#6d9a55"/>
    <ellipse cx="126" cy="168" rx="21" ry="12" fill="#6d9a55"/>
    <path d="M100 64 C138 64 158 92 155 126 C152 158 131 174 100 174 C69 174 48 158 45 126 C42 92 62 64 100 64 Z" fill="url(#g-${u})"/>
    <path d="M63 92 C70 78 86 72 100 72 C88 80 78 92 74 104 Z" fill="#e3f0b1" opacity=".65"/>
    <ellipse cx="58" cy="101" rx="9" ry="7" fill="#98c374"/>
    <ellipse cx="146" cy="112" rx="8" ry="6" fill="#98c374"/>
    <ellipse cx="100" cy="143" rx="30" ry="22" fill="#f3e7be"/>
    <ellipse cx="100" cy="131" rx="17" ry="10" fill="#f8f0d2"/>
    ${eyes(82, 118, 111, 10.5, '#2e4230')}
    <ellipse cx="67" cy="129" rx="7" ry="4.5" fill="#f5b48e" opacity=".65"/>
    <ellipse cx="133" cy="129" rx="7" ry="4.5" fill="#f5b48e" opacity=".65"/>
    <path d="M93 131 Q100 136 107 131" fill="none" stroke="#4b6240" stroke-width="3" stroke-linecap="round"/>
    <circle cx="74" cy="82" r="3" fill="#fff7cf"/><circle cx="140" cy="90" r="2.5" fill="#fff7cf"/><circle cx="84" cy="76" r="2.2" fill="#fff7cf"/>
    <path d="M130 72 C138 64 148 68 148 77 C144 84 134 86 126 82 Z" fill="#8bbd68"/>
    <ellipse cx="100" cy="154" rx="8" ry="4" fill="#d8c391" opacity=".6"/>`;
  }

  function tidalfin(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86ded4"/><stop offset="1" stop-color="#44a9b5"/></linearGradient>
    </defs>
    ${shadow(52)}
    <path d="M148 142 C170 160 190 152 193 130 C182 136 175 132 172 120 C166 134 157 140 144 136 Z" fill="#4db7c0"/>
    <path d="M172 140 C180 142 186 138 188 132" fill="none" stroke="#a8ece4" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M96 65 C90 38 103 22 119 15 C119 34 113 52 113 65 Z" fill="#3b97a4"/>
    <path d="M102 56 C100 42 105 32 112 24 C110 38 108 48 108 58 Z" fill="#8cddd6" opacity=".65"/>
    <path d="M49 120 C26 116 16 98 24 84 C40 92 51 104 56 119 Z" fill="#4db2bc"/>
    <path d="M151 120 C174 116 184 98 176 84 C160 92 149 104 144 119 Z" fill="#4db2bc"/>
    <ellipse cx="78" cy="169" rx="19" ry="10" fill="#3d9daa"/>
    <ellipse cx="122" cy="169" rx="19" ry="10" fill="#3d9daa"/>
    <path d="M100 62 C136 62 158 92 154 126 C150 158 129 174 100 174 C71 174 50 158 46 126 C42 92 64 62 100 62 Z" fill="url(#g-${u})"/>
    <ellipse cx="100" cy="143" rx="29" ry="23" fill="#effbfa"/>
    <ellipse cx="80" cy="74" rx="19" ry="7" transform="rotate(-16 80 74)" fill="#c8f5ef" opacity=".6"/>
    ${eyes(82, 118, 111, 10, '#1f3944')}
    <path d="M68 101 Q82 94 93 102 M132 101 Q118 94 107 102" fill="none" stroke="#2d7d89" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="66" cy="127" rx="7" ry="4.5" fill="#7fd4ce" opacity=".7"/>
    <ellipse cx="134" cy="127" rx="7" ry="4.5" fill="#7fd4ce" opacity=".7"/>
    <path d="M88 131 Q100 142 112 131 Z" fill="#2c5a68"/>
    <path d="M92 132 L96 138 L100 132 L104 138 L108 132" fill="#fff"/>
    <path d="M66 139 L63 146 M72 140 L70 147 M128 140 L126 147 M134 139 L137 146" stroke="#3d9daa" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="44" cy="72" r="6" fill="none" stroke="#fff" stroke-width="2.4" opacity=".65"/>
    <circle cx="160" cy="64" r="4" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`;
  }

  function voltux(u) {
    return `
    <defs>
      <linearGradient id="g-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3a8f5"/><stop offset="1" stop-color="#8665d6"/></linearGradient>
      <linearGradient id="f-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff09a"/><stop offset="1" stop-color="#ffc94f"/></linearGradient>
    </defs>
    ${shadow(54)}
    <path d="M147 148 L173 137 L162 124 L185 112 L175 99 L192 88" fill="none" stroke="#8d6cdc" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M184 72 L200 62 L193 82 L205 88 L186 100 L190 82 Z" fill="url(#f-${u})"/>
    <path d="M52 94 L34 24 Q34 18 40 22 L90 62 Z" fill="#7c5bd0"/>
    <path d="M60 80 L49 43 L78 64 Z" fill="#ffd766"/>
    <path d="M148 94 L166 24 Q166 18 160 22 L110 62 Z" fill="#7c5bd0"/>
    <path d="M140 80 L151 43 L122 64 Z" fill="#ffd766"/>
    <path d="M100 66 C140 66 158 96 154 130 C150 160 130 174 100 174 C70 174 50 160 46 130 C42 96 60 66 100 66 Z" fill="url(#g-${u})"/>
    <ellipse cx="78" cy="103" rx="21" ry="8" transform="rotate(-14 78 103)" fill="#e3d5ff" opacity=".55"/>
    <path d="M68 138 C72 154 86 166 100 168 C114 166 128 154 132 138 C120 146 80 146 68 138 Z" fill="#f3edff"/>
    <ellipse cx="62" cy="148" rx="10" ry="12" fill="#8f6fdc"/>
    <ellipse cx="138" cy="148" rx="10" ry="12" fill="#8f6fdc"/>
    <ellipse cx="76" cy="170" rx="18" ry="9" fill="#7c5bd0"/>
    <ellipse cx="124" cy="170" rx="18" ry="9" fill="#7c5bd0"/>
    ${eyes(81, 119, 111, 10.5, '#291f48')}
    <path d="M66 99 L92 105 M134 99 L108 105" stroke="#3a2a66" stroke-width="4" stroke-linecap="round"/>
    <path d="M66 126 L58 132 L68 136 L60 144" fill="none" stroke="#ffd45c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M134 126 L142 132 L132 136 L140 144" fill="none" stroke="#ffd45c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M92 131 Q100 137 108 131" fill="none" stroke="#30245a" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 76 L104 86 L114 86 L106 92 L109 102 L100 96 L91 102 L94 92 L86 86 L96 86 Z" fill="url(#f-${u})" transform="translate(0 -50) scale(1)"/>
    <path d="M34 110 l8 -5 -3 8 M166 146 l8 -5 -3 8" fill="none" stroke="#ffd45c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  const ART = { spriggle, cindercub, dripling, emberling, mossling, tidalfin, voltux };
  let uidCounter = 0;

  function creatureArt(id, opts) {
    const o = opts || {};
    const uid = 'a' + (++uidCounter);
    const fn = ART[id] || spriggle;
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${o.label || id}" xmlns="http://www.w3.org/2000/svg">${fn(uid)}</svg>`;
  }

  window.MythArt = { TYPE_INFO, typeIcon, creatureArt };
})();
