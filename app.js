(() => {
  const STORAGE_KEYS = {
    HISTORY: 'dva_2k27_history_v1',
    CATEGORIES: 'dva_2k27_categories_v1',
    MUTED: 'dva_2k27_muted_v1'
  };

  const MAX_HISTORY = 12;
  const { categories: CATEGORIES, colors: TEAM_COLORS } = window.NBA2K27_DATA;

  const CATEGORY_LABELS = {
    current: 'Current NBA',
    classic: 'Classic',
    alltime: 'All-Time',
    allstar: 'All-Star',
    usa: 'USA FIBA'
  };

  // App State
  const state = {
    darioTeam: null,
    aleTeam: null,
    darioLocked: false,
    aleLocked: false,
    homePlayer: 'dario', // 'dario' | 'ale'
    enabledCategories: loadEnabledCategories(),
    history: loadHistory(),
    muted: loadMuted()
  };

  // Web Audio Context (created lazily on first user gesture for mobile compatibility)
  let audioCtx = null;

  // DOM Elements
  const els = {
    arena: document.getElementById('arena'),
    hussOverlay: document.getElementById('huss-overlay'),
    soundBtn: document.getElementById('sound-btn'),
    soundLabel: document.getElementById('sound-label'),
    soundIconOn: document.getElementById('sound-icon-on'),
    soundIconOff: document.getElementById('sound-icon-off'),

    darioCard: document.getElementById('card-dario'),
    darioSideBadge: document.getElementById('badge-dario-side'),
    darioLock: document.getElementById('lock-dario'),
    darioCrest: document.getElementById('crest-dario'),
    darioAbbr: document.getElementById('abbr-dario'),
    darioEra: document.getElementById('era-dario'),
    darioName: document.getElementById('name-dario'),
    darioMeta: document.getElementById('meta-dario'),
    darioRerollBtn: document.getElementById('btn-reroll-dario'),

    aleCard: document.getElementById('card-ale'),
    aleSideBadge: document.getElementById('badge-ale-side'),
    aleLock: document.getElementById('lock-ale'),
    aleCrest: document.getElementById('crest-ale'),
    aleAbbr: document.getElementById('abbr-ale'),
    aleEra: document.getElementById('era-ale'),
    aleName: document.getElementById('name-ale'),
    aleMeta: document.getElementById('meta-ale'),
    aleRerollBtn: document.getElementById('btn-reroll-ale'),

    swapBtn: document.getElementById('btn-swap'),
    randomBtn: document.getElementById('btn-random'),
    lockInBtn: document.getElementById('btn-lockin'),
    resetBtn: document.getElementById('btn-reset'),
    statusBanner: document.getElementById('status-banner'),

    categoryGrid: document.getElementById('category-grid'),
    poolCount: document.getElementById('pool-count'),
    historyList: document.getElementById('history-list'),
    clearHistoryBtn: document.getElementById('btn-clear-history')
  };

  // --- Persistence Helpers ---
  function loadEnabledCategories() {
    const defaults = {};
    CATEGORIES.forEach((cat) => {
      defaults[cat.id] = cat.defaultEnabled;
    });
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES));
      if (saved && typeof saved === 'object') {
        return { ...defaults, ...saved };
      }
    } catch (_) {
      // ignore storage errors
    }
    return defaults;
  }

  function saveEnabledCategories() {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(state.enabledCategories));
    } catch (_) {}
  }

  function loadHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY));
      if (Array.isArray(saved)) return saved.slice(0, MAX_HISTORY);
    } catch (_) {}
    return [];
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
    } catch (_) {}
  }

  function loadMuted() {
    try {
      return localStorage.getItem(STORAGE_KEYS.MUTED) === 'true';
    } catch (_) {
      return false;
    }
  }

  function saveMuted() {
    try {
      localStorage.setItem(STORAGE_KEYS.MUTED, String(state.muted));
    } catch (_) {}
  }

  // --- Team Pool ---
  function getActivePool() {
    const pool = [];
    for (const cat of CATEGORIES) {
      if (state.enabledCategories[cat.id]) {
        pool.push(...cat.teams);
      }
    }
    return pool;
  }

  function pickRandomTeam(pool, excludeId = null) {
    const candidates = excludeId ? pool.filter((t) => t.id !== excludeId) : pool;
    if (candidates.length === 0) return null;
    const idx = Math.floor(Math.random() * candidates.length);
    return candidates[idx];
  }

  // --- Status Banner ---
  let statusTimer = null;
  function showStatus(message, type = 'info') {
    clearTimeout(statusTimer);
    els.statusBanner.textContent = message;
    els.statusBanner.className = 'status-banner' + (type !== 'info' ? ` ${type}` : '');
    if (message) {
      statusTimer = setTimeout(() => {
        els.statusBanner.textContent = '';
        els.statusBanner.className = 'status-banner';
      }, 2800);
    }
  }

  // --- Original Web Audio "HUSS HUSS HUSS" Sound Effect ---
  function playHussSound() {
    if (state.muted) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const hits = [0, 0.14, 0.28];
      const freqs = [220, 261.63, 329.63];

      hits.forEach((offset, i) => {
        const t = now + offset;

        // Punchy brass/synth stab
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freqs[i], t);
        osc.frequency.exponentialRampToValueAtTime(freqs[i] * 1.18, t + 0.09);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);

        // Low-pass filter to keep it warm and sporty
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, t);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(t);
        osc.stop(t + 0.14);

        // Sub bass thump
        const sub = audioCtx.createOscillator();
        const subGain = audioCtx.createGain();
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(110, t);
        sub.frequency.exponentialRampToValueAtTime(48, t + 0.1);

        subGain.gain.setValueAtTime(0.0001, t);
        subGain.gain.linearRampToValueAtTime(0.2, t + 0.01);
        subGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);

        sub.connect(subGain);
        subGain.connect(audioCtx.destination);

        sub.start(t);
        sub.stop(t + 0.12);
      });
    } catch (_) {
      // Audio playback blocked or unavailable
    }
  }

  // --- HUSS HUSS HUSS Meme Effect ---
  function triggerHussEffect() {
    // Restart overlay animation cleanly
    els.hussOverlay.classList.remove('active');
    void els.hussOverlay.offsetWidth;
    els.hussOverlay.classList.add('active');

    // Restart arena shake cleanly
    els.arena.classList.remove('shake');
    void els.arena.offsetWidth;
    els.arena.classList.add('shake');

    // Play original sound effect
    playHussSound();
  }

  function animateCardRoll(cardEl) {
    cardEl.classList.remove('rolling');
    void cardEl.offsetWidth;
    cardEl.classList.add('rolling');
  }

  // --- Actions ---
  function rollFullMatchup() {
    const pool = getActivePool();
    if (pool.length < 2) {
      showStatus('Enable at least 2 teams across categories to generate a matchup.', 'error');
      return;
    }

    if (state.darioLocked && state.aleLocked) {
      showStatus('Both Dario and Ale are locked! Unlock at least one player to roll.', 'info');
      return;
    }

    if (!state.darioLocked && !state.aleLocked) {
      const first = pickRandomTeam(pool);
      const second = pickRandomTeam(pool, first.id);
      state.darioTeam = first;
      state.aleTeam = second;
      animateCardRoll(els.darioCard);
      animateCardRoll(els.aleCard);
    } else if (!state.darioLocked) {
      const excludeId = state.aleTeam ? state.aleTeam.id : null;
      const next = pickRandomTeam(pool, excludeId);
      if (!next) {
        showStatus('Not enough teams in enabled categories to avoid a duplicate.', 'error');
        return;
      }
      state.darioTeam = next;
      animateCardRoll(els.darioCard);
    } else if (!state.aleLocked) {
      const excludeId = state.darioTeam ? state.darioTeam.id : null;
      const next = pickRandomTeam(pool, excludeId);
      if (!next) {
        showStatus('Not enough teams in enabled categories to avoid a duplicate.', 'error');
        return;
      }
      state.aleTeam = next;
      animateCardRoll(els.aleCard);
    }

    triggerHussEffect();
    renderMatchup();
  }

  function rerollPlayer(player) {
    const pool = getActivePool();
    if (pool.length < 2) {
      showStatus('Enable at least 2 teams across categories to reroll.', 'error');
      return;
    }

    if (player === 'dario') {
      if (state.darioLocked) {
        showStatus('Dario is locked. Uncheck Lock to reroll Dario.', 'info');
        return;
      }
      const excludeId = state.aleTeam ? state.aleTeam.id : null;
      const next = pickRandomTeam(pool, excludeId);
      if (!next) {
        showStatus('No other team available in the active categories.', 'error');
        return;
      }
      state.darioTeam = next;
      animateCardRoll(els.darioCard);
    } else {
      if (state.aleLocked) {
        showStatus('Ale is locked. Uncheck Lock to reroll Ale.', 'info');
        return;
      }
      const excludeId = state.darioTeam ? state.darioTeam.id : null;
      const next = pickRandomTeam(pool, excludeId);
      if (!next) {
        showStatus('No other team available in the active categories.', 'error');
        return;
      }
      state.aleTeam = next;
      animateCardRoll(els.aleCard);
    }

    triggerHussEffect();
    renderMatchup();
  }

  function swapHomeAway() {
    state.homePlayer = state.homePlayer === 'dario' ? 'ale' : 'dario';
    renderMatchup();
    const homeName = state.homePlayer === 'dario' ? 'Dario' : 'Ale';
    showStatus(`${homeName} is now HOME.`, 'info');
  }

  function lockInMatchup() {
    if (!state.darioTeam || !state.aleTeam) {
      showStatus('Generate both teams before locking in a matchup.', 'error');
      return;
    }

    const entry = {
      id: Date.now(),
      darioTeam: state.darioTeam.name,
      aleTeam: state.aleTeam.name,
      homePlayer: state.homePlayer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    state.history.unshift(entry);
    if (state.history.length > MAX_HISTORY) {
      state.history = state.history.slice(0, MAX_HISTORY);
    }
    saveHistory();
    renderHistory();
    showStatus('Matchup locked in and saved to history!', 'success');
  }

  function resetMatchup() {
    state.darioTeam = null;
    state.aleTeam = null;
    state.darioLocked = false;
    state.aleLocked = false;
    state.homePlayer = 'dario';
    renderMatchup();
    showStatus('Matchup cleared.', 'info');
  }

  function clearHistory() {
    state.history = [];
    saveHistory();
    renderHistory();
    showStatus('Recent matchup history cleared.', 'info');
  }

  function toggleSound() {
    state.muted = !state.muted;
    saveMuted();
    renderSoundButton();
  }

  // --- Rendering ---
  function renderTeamSlot(team, elsSet) {
    if (!team) {
      elsSet.card.style.removeProperty('--team-primary');
      elsSet.crest.style.removeProperty('--team-primary');
      elsSet.crest.style.removeProperty('--team-secondary');
      elsSet.abbr.textContent = '?';
      elsSet.era.textContent = '2K27';
      elsSet.name.textContent = 'Tap Random Matchup';
      elsSet.name.classList.add('empty');
      elsSet.meta.innerHTML = '<span>Ready to draw</span>';
      return;
    }

    const [primary, secondary] = TEAM_COLORS[team.abbr] || ['#F5B800', '#1C2230'];
    elsSet.card.style.setProperty('--team-primary', primary);
    elsSet.crest.style.setProperty('--team-primary', primary);
    elsSet.crest.style.setProperty('--team-secondary', secondary);

    elsSet.abbr.textContent = team.abbr;
    elsSet.era.textContent = team.era;
    elsSet.name.textContent = team.name;
    elsSet.name.classList.remove('empty');

    const catLabel = CATEGORY_LABELS[team.category] || team.category;
    elsSet.meta.innerHTML = `
      <span class="category-tag ${team.category}">${catLabel}</span>
      <span>${team.subtitle}</span>
    `;
  }

  function renderMatchup() {
    const darioIsHome = state.homePlayer === 'dario';

    els.darioSideBadge.textContent = darioIsHome ? 'HOME' : 'AWAY';
    els.darioSideBadge.className = `side-badge ${darioIsHome ? 'home' : 'away'}`;

    els.aleSideBadge.textContent = darioIsHome ? 'AWAY' : 'HOME';
    els.aleSideBadge.className = `side-badge ${darioIsHome ? 'away' : 'home'}`;

    els.darioLock.checked = state.darioLocked;
    els.aleLock.checked = state.aleLocked;

    els.darioCard.classList.toggle('locked', state.darioLocked);
    els.aleCard.classList.toggle('locked', state.aleLocked);

    els.darioRerollBtn.disabled = state.darioLocked;
    els.aleRerollBtn.disabled = state.aleLocked;

    els.lockInBtn.disabled = !(state.darioTeam && state.aleTeam);

    renderTeamSlot(state.darioTeam, {
      card: els.darioCard,
      crest: els.darioCrest,
      abbr: els.darioAbbr,
      era: els.darioEra,
      name: els.darioName,
      meta: els.darioMeta
    });

    renderTeamSlot(state.aleTeam, {
      card: els.aleCard,
      crest: els.aleCrest,
      abbr: els.aleAbbr,
      era: els.aleEra,
      name: els.aleName,
      meta: els.aleMeta
    });
  }

  function renderCategories() {
    const pool = getActivePool();
    els.poolCount.textContent = `${pool.length} teams active`;

    els.categoryGrid.innerHTML = '';
    for (const cat of CATEGORIES) {
      const enabled = !!state.enabledCategories[cat.id];
      const row = document.createElement('label');
      row.className = `cat-row${enabled ? ' active' : ''}`;
      row.setAttribute('for', `cat-${cat.id}`);

      const badgeHtml = cat.optionalBadge
        ? `<span class="cat-badge-opt">${cat.optionalBadge}</span>`
        : '';

      row.innerHTML = `
        <div class="cat-info">
          <div class="cat-name">${cat.label} ${badgeHtml}</div>
          <div class="cat-note">${cat.note}</div>
        </div>
        <div class="cat-right">
          <span class="cat-count">${cat.teams.length}</span>
          <span class="switch">
            <input type="checkbox" id="cat-${cat.id}" ${enabled ? 'checked' : ''} />
            <span class="slider"></span>
          </span>
        </div>
      `;

      const checkbox = row.querySelector('input');
      checkbox.addEventListener('change', () => {
        state.enabledCategories[cat.id] = checkbox.checked;
        saveEnabledCategories();
        renderCategories();
      });

      els.categoryGrid.appendChild(row);
    }
  }

  function renderHistory() {
    els.historyList.innerHTML = '';
    els.clearHistoryBtn.style.display = state.history.length ? 'inline-block' : 'none';

    if (state.history.length === 0) {
      els.historyList.innerHTML = '<li class="history-empty">No locked-in matchups yet. Tap <strong>Lock In</strong> after a roll!</li>';
      return;
    }

    for (const item of state.history) {
      const li = document.createElement('li');
      li.className = 'history-item';
      const darioSide = item.homePlayer === 'dario' ? 'HOME' : 'AWAY';
      const aleSide = item.homePlayer === 'dario' ? 'AWAY' : 'HOME';

      li.innerHTML = `
        <div class="history-matchup">
          <div class="history-side">
            <span class="history-player-label">Dario (${darioSide})</span>
            <span class="history-team-label">${escapeHtml(item.darioTeam)}</span>
          </div>
          <span class="history-vs">VS</span>
          <div class="history-side right">
            <span class="history-player-label">Ale (${aleSide})</span>
            <span class="history-team-label">${escapeHtml(item.aleTeam)}</span>
          </div>
        </div>
        <div class="history-time">${escapeHtml(item.timestamp)}</div>
      `;
      els.historyList.appendChild(li);
    }
  }

  function renderSoundButton() {
    els.soundBtn.classList.toggle('muted', state.muted);
    els.soundBtn.setAttribute('aria-pressed', String(!state.muted));
    els.soundLabel.textContent = state.muted ? 'Muted' : 'Sound';
    els.soundIconOn.style.display = state.muted ? 'none' : 'block';
    els.soundIconOff.style.display = state.muted ? 'block' : 'none';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Event Listeners ---
  els.randomBtn.addEventListener('click', rollFullMatchup);
  els.darioRerollBtn.addEventListener('click', () => rerollPlayer('dario'));
  els.aleRerollBtn.addEventListener('click', () => rerollPlayer('ale'));
  els.swapBtn.addEventListener('click', swapHomeAway);
  els.lockInBtn.addEventListener('click', lockInMatchup);
  els.resetBtn.addEventListener('click', resetMatchup);
  els.clearHistoryBtn.addEventListener('click', clearHistory);
  els.soundBtn.addEventListener('click', toggleSound);

  els.darioLock.addEventListener('change', (e) => {
    state.darioLocked = e.target.checked;
    renderMatchup();
  });

  els.aleLock.addEventListener('change', (e) => {
    state.aleLocked = e.target.checked;
    renderMatchup();
  });

  // Initial Render
  renderSoundButton();
  renderCategories();
  renderMatchup();
  renderHistory();
})();
