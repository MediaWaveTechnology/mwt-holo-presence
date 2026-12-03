/* ============================================================
   MWT Running Page — interactivity
   - GINS / REN presence state machine + live HUD
   - HoloNet map view state
   No framework; dependency-free.
   ============================================================ */

(function () {
  'use strict';

  // ---- GINS presence ----

  const GINS_STATES = {
    ready: 'READY',
    focus: 'FOCUS',
    investigate: 'INVESTIGATE',
    create: 'CREATE',
    input: 'NEEDS INPUT',
    quiet: 'QUIET'
  };

  const GINS_STATE_STYLES = {
    ready:    { rim: '#e8a8c4', down: '42 Mbps', up: '18 Mbps', dev: '6', status: 'LIVE' },
    focus:    { rim: '#4a6fa5', down: '61 Mbps', up: '22 Mbps', dev: '6', status: 'LIVE' },
    investigate: { rim: '#4ecdc4', down: '33 Mbps', up: '11 Mbps', dev: '9', status: 'LIVE' },
    create:   { rim: '#e8a04a', down: '—',   up: '—',   dev: '—', status: 'LIVE' },
    input:    { rim: '#e85a4a', down: '9 Mbps', up: '2 Mbps', dev: '2', status: 'LIVE' },
    quiet:    { rim: '#7a8fc4', down: '—',   up: '—',   dev: '0', status: 'PARKED' }
  };

  const renMap = {
    smooth:   { rim: '#4ecdc4', down: '55 Mbps', up: '24 Mbps', dev: '11', rel: '672eb16', panel: 'LIVE' },
    aligned:  { rim: '#d4af37', down: '48 Mbps', up: '20 Mbps', dev: '11', rel: '672eb16', panel: 'LIVE' },
    focused:  { rim: '#e8a8c4', down: '40 Mbps', up: '17 Mbps', dev: '11', rel: '672eb16', panel: 'LIVE' },
    standby:  { rim: '#7a8fc4', down: '—',   up: '—',   dev: '0', rel: '—', panel: 'STANDBY' }
  };

  function bindPresence() {
    // GINS
    const ginsStateBtns = Array.from(document.querySelectorAll('#gins [data-state]'));
    const ginsPortrait = document.getElementById('gins-portrait');
    ginsStateBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const state = btn.dataset.state;
        // reset aria-pressed
        ginsStateBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.state === state)); });
        updateGINSState(state);
      });
    });

    function updateGINSState(state) {
      const s = GINS_STATE_STYLES[state];
      if (!s) return;
      ginsPortrait.style.borderColor = s.rim;
      ginsPortrait.style.boxShadow = '0 0 30px ' + s.rim + ', 0 0 60px ' + s.rim;
      document.getElementById('gins-down').textContent = s.down;
      document.getElementById('gins-up').textContent = s.up;
      document.getElementById('gins-dev').textContent = s.dev;
      const statusEl = document.getElementById('gins-status');
      statusEl.textContent = s.status;
      statusEl.className = 'val' + (s.status === 'LIVE' ? ' live' : ' stale');
    }
    // set idle state
    updateGINSState('ready');

    // REN
    const renStateBtns = Array.from(document.querySelectorAll('#ren [data-state]'));
    const renPortrait = document.getElementById('ren-portrait');
    renStateBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const state = btn.dataset.state;
        renStateBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.state === state)); });
        updateRENState(state);
      });
    });

    function updateRENState(state) {
      const s = renMap[state];
      if (!s) return;
      renPortrait.style.borderColor = s.rim;
      renPortrait.style.boxShadow = '0 0 30px ' + s.rim + ', 0 0 60px ' + s.rim;
      document.getElementById('ren-down').textContent = s.down;
      document.getElementById('ren-up').textContent = s.up;
      document.getElementById('ren-dev').textContent = s.dev;
      document.getElementById('ren-rel').textContent = s.rel;
      const panelEl = document.getElementById('ren-panel');
      panelEl.textContent = s.panel;
      panelEl.className = 'val' + (s.panel === 'LIVE' ? ' live' : ' stale');
    }
    updateRENState('smooth');
  }

  bindPresence();
})();
