/* Mythlings — Elemental League. A small 2D creature battler with elemental advantages. */
(function () {
  'use strict';

  const { TYPE_INFO, typeIcon, creatureArt } = window.MythArt;
  const $ = (id) => document.getElementById(id);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /* ---------------------------------------------------------------- data */

  const CHART = {
    flame: { grove: 1.5, tide: 0.67 },
    grove: { tide: 1.5, flame: 0.67 },
    tide: { flame: 1.5, grove: 0.67 },
    spark: {},
  };
  const STRONG_TEXT = { flame: 'Grove', grove: 'Tide', tide: 'Flame', spark: 'nothing' };

  function typeMult(attackType, defenderType) {
    const row = CHART[attackType] || {};
    return Object.prototype.hasOwnProperty.call(row, defenderType) ? row[defenderType] : 1;
  }

  const MOVES = {
    leafDart: { name: 'Leaf Dart', type: 'grove', power: 15, acc: 100, desc: 'Swift and dependable.' },
    vineLash: { name: 'Vine Lash', type: 'grove', power: 21, acc: 88, desc: 'Heavy hit, may miss.' },
    photosynth: { name: 'Photosynth', type: 'grove', power: 0, acc: 100, desc: 'Restores 30% HP.', effect: { kind: 'heal', amount: 0.3 } },
    mudSplash: { name: 'Mud Splash', type: 'tide', power: 13, acc: 100, desc: 'May lower foe Atk.', effect: { kind: 'debuff', stat: 'atk', chance: 0.75 } },

    emberPounce: { name: 'Ember Pounce', type: 'flame', power: 15, acc: 100, desc: 'Fast flaming tackle.' },
    blazeFang: { name: 'Blaze Fang', type: 'flame', power: 21, acc: 88, desc: 'Fierce bite, may miss.' },
    howl: { name: 'Howl', type: 'flame', power: 0, acc: 100, desc: 'Raises own Attack.', effect: { kind: 'buff', stat: 'atk', stages: 1 } },
    mossBomb: { name: 'Moss Bomb', type: 'grove', power: 13, acc: 100, desc: 'May lower foe Atk.', effect: { kind: 'debuff', stat: 'atk', chance: 0.75 } },

    splashJet: { name: 'Splash Jet', type: 'tide', power: 15, acc: 100, desc: 'A focused blast of water.' },
    bubbleBurst: { name: 'Bubble Burst', type: 'tide', power: 20, acc: 90, desc: 'Big damage, slightly wild.' },
    aquaVeil: { name: 'Aqua Veil', type: 'tide', power: 0, acc: 100, desc: 'Raises Def, heals 12%.', effect: { kind: 'buff', stat: 'def', stages: 1, heal: 0.12 } },
    steamPuff: { name: 'Steam Puff', type: 'flame', power: 13, acc: 100, desc: 'May lower foe Atk.', effect: { kind: 'debuff', stat: 'atk', chance: 0.75 } },

    smokeTail: { name: 'Smoke Tail', type: 'flame', power: 12, acc: 100, desc: 'May lower foe Atk.', effect: { kind: 'debuff', stat: 'atk', chance: 0.8 } },
    voltSnap: { name: 'Volt Snap', type: 'spark', power: 16, acc: 100, desc: 'A crackling bolt.' },
    thunderFang: { name: 'Thunder Fang', type: 'spark', power: 22, acc: 85, desc: 'Huge damage, may miss.' },
    staticField: { name: 'Static Field', type: 'spark', power: 0, acc: 100, desc: 'Lowers foe Attack.', effect: { kind: 'debuff', stat: 'atk', chance: 1 } },
    overcharge: { name: 'Overcharge', type: 'spark', power: 0, acc: 100, desc: 'Sharply raises Attack.', effect: { kind: 'buff', stat: 'atk', stages: 2 } },
  };

  const SPECIES = {
    spriggle: { id: 'spriggle', name: 'Spriggle', type: 'grove', blurb: 'A sunny sprout with a stubborn streak.', base: { hp: 54, atk: 11, def: 11, spd: 10 }, baseLevel: 5, moves: ['leafDart', 'vineLash', 'photosynth', 'mudSplash'] },
    cindercub: { id: 'cindercub', name: 'Cindercub', type: 'flame', blurb: 'Warm-hearted and quick to pounce.', base: { hp: 48, atk: 13, def: 9, spd: 12 }, baseLevel: 5, moves: ['emberPounce', 'blazeFang', 'howl', 'mossBomb'] },
    dripling: { id: 'dripling', name: 'Dripling', type: 'tide', blurb: 'Calm as a pond, tough as a wave.', base: { hp: 58, atk: 10, def: 12, spd: 9 }, baseLevel: 5, moves: ['splashJet', 'bubbleBurst', 'aquaVeil', 'steamPuff'] },
    emberling: { id: 'emberling', name: 'Emberling', type: 'flame', blurb: 'A mischievous spark with a hot temper.', base: { hp: 38, atk: 9, def: 8, spd: 10 }, baseLevel: 4, moves: ['emberPounce', 'smokeTail', 'blazeFang', 'mossBomb'] },
    mossling: { id: 'mossling', name: 'Mossling', type: 'grove', blurb: 'Patient, mossy, and hard to budge.', base: { hp: 46, atk: 11, def: 11, spd: 8 }, baseLevel: 5, moves: ['leafDart', 'vineLash', 'photosynth', 'mudSplash'] },
    tidalfin: { id: 'tidalfin', name: 'Tidalfin', type: 'tide', blurb: 'A tide-riding trickster with a sharp grin.', base: { hp: 52, atk: 12, def: 10, spd: 11 }, baseLevel: 6, moves: ['splashJet', 'bubbleBurst', 'aquaVeil', 'steamPuff'] },
    voltux: { id: 'voltux', name: 'Voltux', type: 'spark', blurb: 'The league champion. Wild, fast, unpredictable.', base: { hp: 64, atk: 14, def: 11, spd: 13 }, baseLevel: 8, moves: ['voltSnap', 'thunderFang', 'staticField', 'overcharge'], champion: true },
  };

  const ROUNDS = [
    { species: 'emberling', level: 4, title: 'Wildshore Trail', intro: 'A wild Emberling blocks the trail!' },
    { species: 'mossling', level: 5, title: 'Wildshore Trail', intro: 'A mossy Mossling wanders out of the brush!' },
    { species: 'tidalfin', level: 6, title: 'Wildshore Trail', intro: 'Tidalfin leaps up from the riverbank!' },
    { species: 'voltux', level: 8, title: 'League Summit', intro: 'Champion Voltux steps into the arena!' },
  ];

  const STARTERS = ['spriggle', 'cindercub', 'dripling'];
  const STAT_LABEL = { atk: 'Attack', def: 'Defense', spd: 'Speed' };
  const STAT_SHORT = { atk: 'Atk', def: 'Def', spd: 'Spd' };
  const MAX_PARTY = 3;
  const TONIC_HEAL = 24;

  const state = {
    round: 0,
    party: [],
    active: 0,
    potions: 2,
    orbs: 3,
    busy: false,
    over: false,
    awaitingSwitch: false,
    turns: 0,
    totalTurns: 0,
    sound: true,
    enemy: null,
    enemyStages: { atk: 0, def: 0, spd: 0 },
    enemyHealLock: false,
  };

  /* --------------------------------------------------------------- audio */

  let audioCtx = null;
  function tone(freq, dur, type, gain, delay) {
    if (!state.sound) return;
    try {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return;
      if (!audioCtx) audioCtx = new Ctor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime + (delay || 0);
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain || 0.04, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch (err) { /* audio is optional */ }
  }
  const sfx = {
    tap: () => tone(560, 0.07, 'triangle', 0.035),
    hit: () => { tone(170, 0.11, 'square', 0.026); tone(110, 0.15, 'sine', 0.045, 0.02); },
    super: () => { tone(330, 0.09, 'square', 0.026); tone(500, 0.1, 'triangle', 0.034, 0.07); tone(690, 0.17, 'triangle', 0.034, 0.14); },
    weak: () => { tone(220, 0.12, 'sine', 0.028); tone(160, 0.16, 'sine', 0.028, 0.08); },
    heal: () => { tone(520, 0.1, 'sine', 0.036); tone(660, 0.1, 'sine', 0.036, 0.09); tone(790, 0.17, 'sine', 0.036, 0.18); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.19, 'triangle', 0.042, i * 0.115)),
    lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, 'sine', 0.038, i * 0.17)),
    catch: () => { tone(440, 0.08, 'triangle', 0.036); tone(660, 0.1, 'triangle', 0.036, 0.09); tone(880, 0.22, 'triangle', 0.04, 0.19); },
    miss: () => tone(240, 0.09, 'sine', 0.024),
    faint: () => [440, 330, 220].forEach((f, i) => tone(f, 0.15, 'sine', 0.032, i * 0.09)),
  };

  /* ------------------------------------------------------------- helpers */

  function makeCreature(speciesId, level) {
    const sp = SPECIES[speciesId];
    const lvl = level == null ? sp.baseLevel : level;
    const d = Math.max(0, lvl - sp.baseLevel);
    const c = {
      species: sp.id,
      name: sp.name,
      type: sp.type,
      level: lvl,
      maxHp: sp.base.hp + d * 6,
      hp: sp.base.hp + d * 6,
      atk: sp.base.atk + d,
      def: sp.base.def + d,
      spd: sp.base.spd + d,
      moves: sp.moves.slice(),
      stages: { atk: 0, def: 0, spd: 0 },
      champion: !!sp.champion,
    };
    return c;
  }

  function active() { return state.party[state.active] || null; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function stageMult(stage) {
    const s = Math.max(-3, Math.min(3, stage || 0));
    return s >= 0 ? 1 + 0.35 * s : 1 / (1 + 0.35 * Math.abs(s));
  }
  function hpPct(c) { return Math.max(0, Math.min(100, (c.hp / c.maxHp) * 100)); }
  function effSpeed(c, stages) { return c.spd * stageMult(stages.spd || 0); }

  function calcDamage(attacker, defender, move, atkStages, defStages) {
    const atk = attacker.atk * stageMult(atkStages.atk || 0);
    const def = defender.def * stageMult(defStages.def || 0);
    const mult = typeMult(move.type, defender.type);
    const stab = move.type === attacker.type ? 1.25 : 1;
    const rand = 0.9 + Math.random() * 0.18;
    const raw = move.power * (atk / (def + 14)) * 1.65 * mult * stab * rand;
    return { dmg: Math.max(1, Math.round(raw)), mult: mult };
  }

  /* --------------------------------------------------------------- DOM UI */

  const arena = $('arena');
  const logText = $('log-text');
  const statusText = $('status-text');
  const modal = $('modal');
  const toastEl = $('toast');
  let toastTimer = null;

  function log(text) { logText.textContent = text; }
  function setStatus(text) { statusText.textContent = text; }

  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1900);
  }

  function floatText(side, main, cls, sub) {
    const anchor = $(side === 'enemy' ? 'enemy-art' : 'player-art');
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'float-text ' + (cls || '');
    el.innerHTML = `<span>${main}</span>${sub ? `<small>${sub}</small>` : ''}`;
    el.style.left = Math.max(54, Math.min(arenaRect.width - 54, rect.left - arenaRect.left + rect.width / 2)) + 'px';
    el.style.top = Math.max(46, rect.top - arenaRect.top + rect.height * 0.26) + 'px';
    arena.appendChild(el);
    setTimeout(() => el.remove(), 1120);
  }

  function punch(side) {
    const cls = side === 'enemy' ? 'shake' : 'shake-player';
    arena.classList.remove('shake', 'shake-player');
    void arena.offsetWidth;
    arena.classList.add(cls);
    setTimeout(() => arena.classList.remove(cls), 400);
  }

  function typeTag(el, type) {
    const info = TYPE_INFO[type];
    el.innerHTML = `${typeIcon(type, 11)} ${info.label}`;
    el.style.color = info.color;
  }

  function renderHeader() {
    $('round-label').textContent = `ROUND ${pad(state.round + 1)} / ${pad(ROUNDS.length)}`;
    const dots = $('progress-dots');
    dots.innerHTML = ROUNDS.map((r, i) => {
      const cls = i < state.round ? 'done' : i === state.round ? 'current' : '';
      return `<i class="${cls}"></i>`;
    }).join('');
  }

  function renderCombatants() {
    const e = state.enemy;
    if (e) {
      $('enemy-name').textContent = e.name;
      $('enemy-level').textContent = 'Lv. ' + pad(e.level);
      typeTag($('enemy-type'), e.type);
      $('enemy-hp-fill').style.width = hpPct(e) + '%';
      $('enemy-hp-fill').style.background = hpPct(e) <= 25 ? '#ef5b5b' : '#f17d6e';
      $('enemy-hp-text').textContent = `${e.hp} / ${e.maxHp}`;
      const art = $('enemy-art');
      art.innerHTML = creatureArt(e.species, { label: e.name });
      art.classList.toggle('fainted', e.hp <= 0);
    }
    const p = active();
    if (p) {
      $('player-name').textContent = p.name;
      $('player-level').textContent = 'Lv. ' + pad(p.level);
      typeTag($('player-type'), p.type);
      $('player-hp-fill').style.width = hpPct(p) + '%';
      $('player-hp-fill').style.background = hpPct(p) <= 25 ? '#ef5b5b' : hpPct(p) <= 50 ? '#f0b74f' : '#67c88a';
      $('player-hp-text').textContent = `${p.hp} / ${p.maxHp}`;
      const art = $('player-art');
      art.innerHTML = creatureArt(p.species, { label: p.name });
      art.classList.toggle('fainted', p.hp <= 0);
      $('active-name-inline').textContent = p.name;
    }
  }

  function renderParty() {
    const list = $('party-list');
    $('party-count').textContent = `${pad(state.party.length)} / ${pad(MAX_PARTY)}`;
    list.innerHTML = state.party.map((c, i) => {
      const isActive = i === state.active;
      const fainted = c.hp <= 0;
      const info = TYPE_INFO[c.type];
      const cls = ['party-member', isActive ? 'active' : '', fainted ? 'fainted' : '', (state.awaitingSwitch && !isActive && !fainted) ? 'choosing' : ''].join(' ');
      const title = fainted ? `${c.name} is worn out` : isActive ? `${c.name} is battling` : state.awaitingSwitch ? `Send out ${c.name}` : `Switch to ${c.name}`;
      return `<button class="${cls}" data-party="${i}" title="${title}" type="button">
        <span class="party-avatar">${creatureArt(c.species, { label: c.name })}</span>
        <span class="party-meta"><b>${c.name}</b><small>Lv. ${pad(c.level)} · <span style="color:${info.color}">${info.label}</span></small></span>
        <span class="party-hp"><i style="width:${hpPct(c)}%;background:${hpPct(c) <= 25 ? '#ef5b5b' : hpPct(c) <= 50 ? '#f0b74f' : '#70c88c'}"></i></span>
      </button>`;
    }).join('');
  }

  function orbChance() {
    const e = state.enemy;
    if (!e) return 0;
    return e.hp / e.maxHp <= 0.45 ? 0.8 : 0.2;
  }

  function orbBlockReason() {
    if (!state.enemy) return 'No target';
    if (state.enemy.champion) return 'Unbreakable bond';
    if (state.party.length >= MAX_PARTY) return 'Party is full';
    return null;
  }

  function renderActions() {
    const p = active();
    const grid = $('move-grid');
    const block = state.busy || state.over || state.awaitingSwitch || !p || p.hp <= 0;
    $('action-area').classList.toggle('disabled-screen', state.busy || state.over || state.awaitingSwitch);

    if (p) {
      grid.innerHTML = p.moves.map((id, i) => {
        const m = MOVES[id];
        const info = TYPE_INFO[m.type];
        let effTag = '';
        if (m.power > 0 && state.enemy) {
          const mult = typeMult(m.type, state.enemy.type);
          if (mult > 1) effTag = '<em class="eff good">×1.5 strong</em>';
          else if (mult < 1) effTag = '<em class="eff bad">×0.7 weak</em>';
        }
        return `<button class="move-button" type="button" data-move="${i}" ${block ? 'disabled' : ''} aria-label="${m.name}, ${info.label}, ${m.power ? 'power ' + m.power : 'status move'}">
          <span class="move-icon" style="background:${info.soft};color:${info.color}">${typeIcon(m.type, 16)}</span>
          <span class="move-copy"><b>${m.name}</b><small>${m.desc}</small></span>
          <span class="move-power">${m.power > 0 ? 'PWR ' + m.power : 'STATUS'}${effTag}</span>
        </button>`;
      }).join('');
    }

    $('potion-count').textContent = '× ' + state.potions;
    $('orb-count').textContent = '× ' + state.orbs;

    const potionBtn = $('potion-button');
    const potionBlocked = block || state.potions <= 0 || !p || p.hp >= p.maxHp || p.hp <= 0;
    potionBtn.disabled = !!potionBlocked;
    potionBtn.title = state.potions <= 0 ? 'No tonics left' : (p && p.hp >= p.maxHp ? 'HP is already full' : `Restore ${TONIC_HEAL} HP`);

    const orbBtn = $('orb-button');
    const reason = orbBlockReason();
    const orbBlocked = block || state.orbs <= 0 || !!reason;
    orbBtn.disabled = !!orbBlocked;
    $('orb-hint').textContent = reason ? reason : `Recruit chance ${Math.round(orbChance() * 100)}%`;
    orbBtn.title = reason || (state.orbs <= 0 ? 'No orbs left' : 'Weaken the foe below 45% HP for an 80% chance');
  }

  function renderAll() {
    renderHeader();
    renderCombatants();
    renderParty();
    renderActions();
  }

  /* --------------------------------------------------------------- modals */

  function showModal(html, extraClass) {
    modal.innerHTML = `<div class="modal-card ${extraClass || ''}">${html}</div>`;
    modal.classList.add('show');
  }
  function hideModal() {
    modal.classList.remove('show');
    modal.innerHTML = '';
  }
  function modalOpen() { return modal.classList.contains('show'); }

  function showStarterModal() {
    const cards = STARTERS.map((id, i) => {
      const sp = SPECIES[id];
      const info = TYPE_INFO[sp.type];
      return `<button class="starter-choice" type="button" data-action="starter" data-id="${id}">
        <span class="starter-key">${i + 1}</span>
        <div class="starter-art">${creatureArt(id, { label: sp.name })}</div>
        <b>${sp.name}</b>
        <small style="color:${info.color}">${typeIcon(sp.type, 10)} ${info.label}</small>
        <span class="starter-blurb">${sp.blurb}</span>
      </button>`;
    }).join('');
    showModal(`
      <div class="modal-kicker">A NEW ADVENTURE</div>
      <div class="modal-emblem">✦</div>
      <h2>Find your <em>element.</em></h2>
      <p class="modal-copy">Four challengers wait on the Wildshore Trail. Choose your first Mythling, learn the elemental matchups, and earn your place in the league. You can recruit wild Mythlings along the way.</p>
      <div class="starter-grid">${cards}</div>
      <div class="modal-footnote">FLAME beats GROVE <span>·</span> GROVE beats TIDE <span>·</span> TIDE beats FLAME<br><span class="spark">✦</span> SPARK is wild and unpredictable — no strengths, no weaknesses</div>
    `, 'intro-card');
  }

  function showRoundClearModal(leveled, caught) {
    const nextCfg = ROUNDS[state.round + 1];
    const nextSp = SPECIES[nextCfg.species];
    const nextInfo = TYPE_INFO[nextSp.type];
    let matchup;
    if (nextSp.type === 'spark') {
      matchup = 'SPARK has no weaknesses and no resistances — bring your strongest moves.';
    } else {
      const weakTo = Object.keys(CHART).filter((t) => typeMult(t, nextSp.type) > 1).map((t) => TYPE_INFO[t].label);
      const resists = Object.keys(CHART).filter((t) => typeMult(t, nextSp.type) < 1).map((t) => TYPE_INFO[t].label);
      matchup = `Weak to ${weakTo.join(', ')} · Resists ${resists.join(', ')}`;
    }
    const partyRows = state.party.map((c) => {
      const info = TYPE_INFO[c.type];
      return `<div class="summary-row">
        <span class="summary-avatar">${creatureArt(c.species, { label: c.name })}</span>
        <span class="summary-meta"><b>${c.name}</b><small>Lv. ${pad(c.level)} · <span style="color:${info.color}">${info.label}</span></small></span>
        <span class="summary-hp"><i style="width:${hpPct(c)}%"></i></span>
        <span class="summary-hp-text">${c.hp} / ${c.maxHp}</span>
        <span class="summary-up">LV +1</span>
      </div>`;
    }).join('');
    showModal(`
      <div class="modal-kicker">${caught ? 'A NEW FRIEND' : 'TRAIL CLEARED'} · ROUND ${pad(state.round + 1)} / ${pad(ROUNDS.length)}</div>
      <h2 class="round-title">${caught ? '<em>Recruited!</em>' : 'A hard-won <em>victory.</em>'}</h2>
      <p class="modal-copy">${caught ? 'Your new teammate joins the party at full health. Everyone grew a little stronger from the battle.' : 'Your party catches its breath, grows a level, and gets back on the trail.'} A tonic and a Wild Orb were added to your bag.</p>
      <div class="summary-list">${partyRows}</div>
      <div class="next-card">
        <span class="next-art">${creatureArt(nextSp.id, { label: nextSp.name })}</span>
        <span class="next-meta">
          <small class="next-kicker">NEXT CHALLENGER · ${nextCfg.title.toUpperCase()}</small>
          <b>${nextSp.name} <span>Lv. ${pad(nextCfg.level)}</span></b>
          <small class="next-type" style="color:${nextInfo.color}">${typeIcon(nextSp.type, 10)} ${nextInfo.label}</small>
          <small class="next-matchup">${matchup}</small>
        </span>
      </div>
      <div class="end-buttons"><button type="button" data-action="continue">Face ${nextSp.name} &nbsp;→</button></div>
    `, 'round-card');
  }

  function showVictoryModal() {
    showModal(`
      <div class="modal-kicker">LEAGUE CHAMPION · WILDSHORE TRAIL COMPLETE</div>
      <div class="modal-emblem">✦</div>
      <h2 class="round-title">The trail is <em>yours.</em></h2>
      <p class="modal-copy">You out-battled every challenger and dethroned champion Voltux. Your Mythlings are legends of the Wildshore.</p>
      <div class="stat-grid">
        <div><b>${pad(state.party.length)}</b><span>MYTHLINGS</span></div>
        <div><b>${state.totalTurns}</b><span>TURNS BATTLED</span></div>
        <div><b>${state.potions}</b><span>TONICS LEFT</span></div>
      </div>
      <div class="end-buttons"><button type="button" data-action="restart">Play again &nbsp;↻</button></div>
    `, 'round-card');
  }

  function showDefeatModal() {
    showModal(`
      <div class="modal-kicker">THE TRAIL WINS THIS ROUND</div>
      <h2 class="round-title">Down, but <em>not out.</em></h2>
      <p class="modal-copy">Your party needs a breather. Try the challenger again at full health, or start a fresh adventure with a new starter.</p>
      <div class="end-buttons">
        <button type="button" data-action="retry">Try again &nbsp;↻</button>
        <button type="button" class="secondary" data-action="restart">New adventure</button>
      </div>
    `, 'round-card');
  }

  /* ---------------------------------------------------------- game flow */

  function finishRoundStats() {
    state.totalTurns += state.turns;
  }

  function startRound() {
    const cfg = ROUNDS[state.round];
    state.enemy = makeCreature(cfg.species, cfg.level);
    state.enemyStages = { atk: 0, def: 0, spd: 0 };
    state.enemyHealLock = false;
    let idx = state.party.findIndex((c) => c.hp > 0);
    if (state.active == null || !state.party[state.active] || state.party[state.active].hp <= 0) {
      state.active = idx >= 0 ? idx : 0;
    }
    if (state.party[state.active]) state.party[state.active].stages = { atk: 0, def: 0, spd: 0 };
    state.busy = false;
    state.over = false;
    state.awaitingSwitch = false;
    state.turns = 0;
    arena.classList.remove('fade-enemy', 'shake', 'shake-player');
    log(cfg.intro);
    setStatus(state.round === ROUNDS.length - 1 ? 'League Champion battle!' : 'A challenger approaches!');
    renderAll();
  }

  function beginAdventure(starterId) {
    state.round = 0;
    state.party = [makeCreature(starterId, SPECIES[starterId].baseLevel)];
    state.active = 0;
    state.potions = 2;
    state.orbs = 3;
    state.totalTurns = 0;
    state.turns = 0;
    hideModal();
    sfx.tap();
    startRound();
  }

  function retryRound() {
    state.party.forEach((c) => {
      c.hp = c.maxHp;
      c.stages = { atk: 0, def: 0, spd: 0 };
    });
    state.potions = 2;
    state.orbs = 3;
    if (state.party[state.active]) state.active = state.party.findIndex((c) => c.hp > 0);
    hideModal();
    sfx.tap();
    startRound();
  }

  function levelUpParty() {
    state.party.forEach((c) => {
      c.level += 1;
      c.maxHp += 6;
      c.atk += 1;
      c.def += 1;
      c.spd += 1;
      const heal = Math.round(c.maxHp * 0.35);
      c.hp = Math.min(c.maxHp, Math.max(c.hp, 0) + heal);
      if (c.hp <= 0) c.hp = Math.max(1, heal);
      c.stages = { atk: 0, def: 0, spd: 0 };
    });
  }

  function chooseEnemyMove() {
    const e = state.enemy;
    const p = active();
    if (!p || p.hp <= 0) return MOVES[e.moves[0]];
    const scored = e.moves.map((id) => {
      const m = MOVES[id];
      let score = 0;
      if (m.power > 0) {
        const { dmg } = calcDamage(e, p, m, state.enemyStages, p.stages);
        score = dmg * (m.acc / 100) + 2;
        if (dmg >= p.hp) score += 100;
      } else if (m.effect && m.effect.kind === 'heal') {
        const ratio = e.hp / e.maxHp;
        // The AI may not heal on consecutive turns, so stalling with recovery can never loop forever.
        score = state.enemyHealLock ? -20 : ratio < 0.45 ? 26 + Math.min(e.maxHp - e.hp, Math.round(e.maxHp * m.effect.amount)) : -6;
      } else if (m.effect && m.effect.kind === 'buff') {
        const st = state.enemyStages[m.effect.stat] || 0;
        const cap = m.effect.stages >= 2 ? 2 : 3;
        score = st < 1 ? 17 : st >= cap ? -6 : 4;
      } else if (m.effect && m.effect.kind === 'debuff') {
        const st = p.stages[m.effect.stat] || 0;
        score = st > -2 ? 11 * (m.effect.chance == null ? 1 : m.effect.chance) : -4;
      }
      return { m: m, score: score + Math.random() * 4 };
    });
    scored.sort((a, b) => b.score - a.score);
    const chosen = scored[0].m;
    state.enemyHealLock = !!(chosen.effect && chosen.effect.kind === 'heal');
    return chosen;
  }

  async function applyEffect(side, move, attacker, aStages, defender, dStages) {
    const eff = move.effect;
    if (!eff) return;
    const otherSide = side === 'player' ? 'enemy' : 'player';

    if (eff.kind === 'heal') {
      const before = attacker.hp;
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + Math.round(attacker.maxHp * eff.amount));
      const gained = attacker.hp - before;
      if (gained > 0) {
        floatText(side, `+${gained}`, 'heal', 'HP restored');
        log(`${attacker.name} recovered ${gained} HP.`);
        sfx.heal();
      } else {
        log(`${attacker.name}'s HP is already full.`);
      }
      renderAll();
      await sleep(600);
      return;
    }

    if (eff.kind === 'buff') {
      const stat = eff.stat;
      const cur = aStages[stat] || 0;
      let changed = false;
      if (cur < 3) {
        aStages[stat] = Math.min(3, cur + eff.stages);
        changed = true;
        floatText(side, `${STAT_SHORT[stat]} ↑`, 'buff');
        log(`${attacker.name}'s ${STAT_LABEL[stat]} rose!`);
        sfx.tap();
      } else {
        log(`${attacker.name}'s ${STAT_LABEL[stat]} can't go any higher!`);
      }
      if (eff.heal) {
        const before = attacker.hp;
        attacker.hp = Math.min(attacker.maxHp, attacker.hp + Math.round(attacker.maxHp * eff.heal));
        const gained = attacker.hp - before;
        if (gained > 0) log(`${attacker.name}'s ${STAT_LABEL[stat]} rose and it recovered ${gained} HP!`);
      }
      renderAll();
      await sleep(changed ? 560 : 400);
      return;
    }

    if (eff.kind === 'debuff') {
      const stat = eff.stat;
      const cur = dStages[stat] || 0;
      if (cur <= -3) {
        log(`${defender.name}'s ${STAT_LABEL[stat]} can't fall any lower!`);
        await sleep(400);
        return;
      }
      if (Math.random() <= (eff.chance == null ? 1 : eff.chance)) {
        dStages[stat] = Math.max(-3, cur - 1);
        floatText(otherSide, `${STAT_SHORT[stat]} ↓`, 'debuff');
        log(`${defender.name}'s ${STAT_LABEL[stat]} fell!`);
        sfx.weak();
      } else {
        floatText(otherSide, 'Resisted', 'miss');
        log(`${defender.name} shook off the effect!`);
      }
      renderAll();
      await sleep(560);
    }
  }

  async function performMove(side, move) {
    const attacker = side === 'player' ? active() : state.enemy;
    const defender = side === 'player' ? state.enemy : active();
    if (!attacker || !defender || attacker.hp <= 0) return;
    const aStages = side === 'player' ? attacker.stages : state.enemyStages;
    const dStages = side === 'player' ? state.enemyStages : defender.stages;
    const targetSide = side === 'player' ? 'enemy' : 'player';

    log(`${attacker.name} used ${move.name}!`);
    setStatus(`${attacker.name} used ${move.name}!`);
    renderAll();
    await sleep(260);

    if (move.power > 0) {
      if (Math.random() * 100 > move.acc) {
        floatText(targetSide, 'Miss', 'miss');
        sfx.miss();
        log(`${attacker.name}'s ${move.name} missed!`);
        await sleep(650);
        return;
      }
      const result = calcDamage(attacker, defender, move, aStages, dStages);
      defender.hp = Math.max(0, defender.hp - result.dmg);
      punch(targetSide);
      if (result.mult > 1) {
        floatText(targetSide, `-${result.dmg}`, 'super', 'Super effective!');
        sfx.super();
        log(`Super effective! ${defender.name} took ${result.dmg} damage.`);
      } else if (result.mult < 1) {
        floatText(targetSide, `-${result.dmg}`, 'weak', 'Not very effective…');
        sfx.weak();
        log(`Not very effective… ${defender.name} took ${result.dmg} damage.`);
      } else {
        floatText(targetSide, `-${result.dmg}`, 'hit', move.type === 'spark' ? 'Wild spark!' : '');
        sfx.hit();
        log(`${attacker.name} dealt ${result.dmg} damage to ${defender.name}.`);
      }
      renderAll();
      await sleep(620);
      if (defender.hp <= 0) {
        sfx.faint();
        renderAll();
        await sleep(220);
        return;
      }
    }

    if (move.effect) await applyEffect(side, move, attacker, aStages, defender, dStages);
  }

  async function enemyTurn() {
    if (state.over || !state.enemy || state.enemy.hp <= 0) return;
    const p = active();
    if (!p || p.hp <= 0) return;
    const move = chooseEnemyMove();
    await performMove('enemy', move);
  }

  async function settleTurn() {
    const p = active();
    const e = state.enemy;
    if (e && e.hp <= 0) { await winRound(false); return; }
    if (p && p.hp <= 0) {
      p.stages = { atk: 0, def: 0, spd: 0 };
      renderAll();
      const alive = state.party.some((c) => c.hp > 0);
      if (!alive) { await loseGame(); return; }
      state.awaitingSwitch = true;
      state.busy = false;
      setStatus(`${p.name} is worn out — send in another Mythling!`);
      log('Choose your next Mythling from your party.');
      renderAll();
      return;
    }
    state.busy = false;
    setStatus('Your turn — choose an action');
    renderAll();
  }

  async function loseGame() {
    state.over = true;
    state.busy = true;
    finishRoundStats();
    log('Your whole party is worn out…');
    setStatus('Defeat…');
    renderAll();
    sfx.lose();
    await sleep(850);
    showDefeatModal();
  }

  async function winRound(caught) {
    state.over = true;
    state.busy = true;
    const enemy = state.enemy;
    if (caught) {
      setStatus(`${enemy.name} joined your party!`);
      log(`${enemy.name} was recruited!`);
    } else {
      arena.classList.add('fade-enemy');
      setStatus('Victory!');
      log(`${enemy.name} was defeated!`);
      sfx.win();
      floatText('enemy', 'Defeated!', 'super');
    }
    renderAll();
    await sleep(caught ? 950 : 1000);

    const wasFinal = state.round >= ROUNDS.length - 1;
    if (wasFinal) {
      finishRoundStats();
      sfx.win();
      showVictoryModal();
      return;
    }

    levelUpParty();
    state.potions = Math.min(4, state.potions + 1);
    state.orbs = Math.min(5, state.orbs + 1);
    finishRoundStats();
    renderAll();
    showRoundClearModal(true, caught);
  }

  async function playerMove(moveIndex) {
    if (state.busy || state.over || state.awaitingSwitch) return;
    const p = active();
    if (!p || p.hp <= 0) return;
    const move = MOVES[p.moves[moveIndex]];
    if (!move) return;
    state.busy = true;
    state.turns += 1;
    renderAll();
    sfx.tap();

    const playerFirst = effSpeed(p, p.stages) >= effSpeed(state.enemy, state.enemyStages);
    if (playerFirst) {
      await performMove('player', move);
      if (!state.over && state.enemy.hp > 0 && p.hp > 0) await enemyTurn();
    } else {
      await enemyTurn();
      if (!state.over && state.enemy.hp > 0 && p.hp > 0) await performMove('player', move);
    }
    if (!state.over) await settleTurn();
  }

  async function handlePartySwitch(index) {
    if (state.busy || state.over) return;
    if (index === state.active) return;
    const target = state.party[index];
    if (!target) return;
    if (target.hp <= 0) { toast(`${target.name} is too worn out to battle.`); return; }

    if (state.awaitingSwitch) {
      state.awaitingSwitch = false;
      state.busy = false;
      state.active = index;
      target.stages = { atk: 0, def: 0, spd: 0 };
      sfx.tap();
      setStatus(`${target.name} steps into battle!`);
      log(`Go, ${target.name}!`);
      renderAll();
      return;
    }

    state.busy = true;
    const old = active();
    if (old) old.stages = { atk: 0, def: 0, spd: 0 };
    state.active = index;
    target.stages = { atk: 0, def: 0, spd: 0 };
    sfx.tap();
    log(`You switched to ${target.name}!`);
    setStatus(`${target.name} steps into battle!`);
    renderAll();
    await sleep(520);
    await enemyTurn();
    await settleTurn();
  }

  async function usePotion() {
    if (state.busy || state.over || state.awaitingSwitch) return;
    const p = active();
    if (!p || p.hp <= 0 || state.potions <= 0 || p.hp >= p.maxHp) return;
    state.busy = true;
    state.potions -= 1;
    state.turns += 1;
    const before = p.hp;
    p.hp = Math.min(p.maxHp, p.hp + TONIC_HEAL);
    const gained = p.hp - before;
    floatText('player', `+${gained}`, 'heal', 'Field tonic');
    sfx.heal();
    log(`${p.name} drank a field tonic and recovered ${gained} HP.`);
    setStatus(`${p.name} used a field tonic!`);
    renderAll();
    await sleep(620);
    await enemyTurn();
    if (!state.over) await settleTurn();
  }

  async function useOrb() {
    if (state.busy || state.over || state.awaitingSwitch) return;
    const e = state.enemy;
    if (!e || state.orbs <= 0 || orbBlockReason()) return;
    state.busy = true;
    state.orbs -= 1;
    state.turns += 1;
    const chance = orbChance();
    log(`You tossed a Wild Orb at ${e.name}…`);
    setStatus('The Wild Orb wobbles…');
    renderAll();
    await sleep(650);

    if (Math.random() < chance) {
      const recruit = makeCreature(e.species, e.level);
      state.party.push(recruit);
      sfx.catch();
      await winRound(true);
      return;
    }

    floatText('enemy', 'Broke free!', 'miss');
    sfx.miss();
    log(`${e.name} broke free! (Recruit chance was ${Math.round(chance * 100)}%.)`);
    setStatus(`${e.name} broke free!`);
    await sleep(420);
    await enemyTurn();
    if (!state.over) await settleTurn();
  }

  /* -------------------------------------------------------------- events */

  $('move-grid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-move]');
    if (!btn || btn.disabled) return;
    playerMove(Number(btn.dataset.move));
  });

  $('party-list').addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-party]');
    if (!btn) return;
    handlePartySwitch(Number(btn.dataset.party));
  });

  $('potion-button').addEventListener('click', () => { if (!state.busy) usePotion(); });
  $('orb-button').addEventListener('click', () => { if (!state.busy) useOrb(); });

  modal.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'starter') {
      beginAdventure(btn.dataset.id);
    } else if (action === 'continue') {
      hideModal();
      state.round += 1;
      sfx.tap();
      startRound();
    } else if (action === 'retry') {
      retryRound();
    } else if (action === 'restart') {
      state.round = 0;
      state.party = [];
      state.enemy = null;
      state.active = 0;
      state.over = false;
      state.busy = false;
      state.totalTurns = 0;
      arena.classList.remove('fade-enemy');
      showStarterModal();
    }
  });

  $('sound-toggle').addEventListener('click', () => {
    state.sound = !state.sound;
    const btn = $('sound-toggle');
    btn.classList.toggle('off', !state.sound);
    btn.textContent = state.sound ? '♫' : '♪';
    btn.setAttribute('aria-label', state.sound ? 'Sound on' : 'Sound off');
    btn.title = state.sound ? 'Sound on' : 'Sound off';
    if (state.sound) sfx.tap();
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.target && /input|textarea/i.test(ev.target.tagName)) return;
    if (modalOpen()) {
      if (ev.key === '1' || ev.key === '2' || ev.key === '3') {
        const buttons = modal.querySelectorAll('[data-action="starter"]');
        const pick = buttons[Number(ev.key) - 1];
        if (pick) { ev.preventDefault(); pick.click(); }
      } else if (ev.key === 'Enter') {
        const primary = modal.querySelector('.end-buttons button');
        if (primary) { ev.preventDefault(); primary.click(); }
      }
      return;
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key >= '1' && ev.key <= '4') {
      ev.preventDefault();
      playerMove(Number(ev.key) - 1);
    } else if (ev.key === 'q' || ev.key === 'Q') {
      ev.preventDefault();
      if (!state.busy) usePotion();
    } else if (ev.key === 'e' || ev.key === 'E') {
      ev.preventDefault();
      if (!state.busy) useOrb();
    }
  });

  document.addEventListener('pointerdown', () => {
    if (state.sound && audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }, { passive: true });

  /* ---------------------------------------------------------------- boot */

  log('The trail is quiet… for now.');
  setStatus('A challenger approaches!');
  renderAll();
  showStarterModal();
})();
