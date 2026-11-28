// exotic admin panel - client-side only (static hosting, no server).
// No secret is stored in this file. The owner types the admin key (the jsonstorage
// write key) at login; it is kept in memory only and is gone when the tab is closed or reloaded.
(function () {
  var BIN_ID = 'RH4ZGPe9uvxuI0'; // public on purpose: reading the status needs no key. Change it if you create a new bin.
  var BIN_URL = 'https://jsonstorage.com/' + BIN_ID;
  var key = null;

  var loginView = document.getElementById('login-view');
  var dashView = document.getElementById('dash-view');
  var loginErr = document.getElementById('login-err');
  var dashMsg = document.getElementById('dash-msg');
  var pill = document.getElementById('status-pill');
  var statusText = document.getElementById('status-text');
  var statusDesc = document.getElementById('status-desc');
  var toggle = document.getElementById('mt-toggle');
  var msgInput = document.getElementById('mt-message');
  var sitePreviewBtn = document.getElementById('site-preview');
  var siteFrameWrap = document.getElementById('site-frame-wrap');
  var siteFrame = document.getElementById('site-frame');
  var fsBtn = document.getElementById('fs-btn');
  var pw = document.getElementById('pw');

  function setMsg(t, ok) {
    dashMsg.textContent = t || '';
    dashMsg.style.color = ok === false ? '#c0392b' : 'var(--mute)';
  }

  function render(data) {
    var on = data && data.maintenance === true;
    toggle.checked = on;
    pill.className = 'status-pill ' + (on ? 'down' : 'up');
    statusText.textContent = on ? 'Maintenance mode ON' : 'Site online';
    statusDesc.textContent = on
      ? 'Visitors see the maintenance screen.'
      : 'Visitors see the normal site.';
    if (document.activeElement !== msgInput) msgInput.value = (data && data.message) || '';
  }

  function getState() {
    return fetch(BIN_URL + '?_=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject('net'); });
  }

  function put(data) {
    return fetch(BIN_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'X-Bin-Key': key },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (r.status === 401 || r.status === 403) return Promise.reject('auth');
      if (!r.ok) return Promise.reject('net');
    });
  }

  function refresh() {
    setMsg('Loading…');
    return getState()
      .then(function (data) { render(data); setMsg(''); })
      .catch(function () { setMsg('Could not reach status service.', false); });
  }

  function showDash() {
    loginView.classList.add('off');
    dashView.classList.add('on');
    refresh();
  }

  toggle.addEventListener('change', function () {
    var want = toggle.checked;
    toggle.disabled = true;
    setMsg(want ? 'Enabling maintenance mode…' : 'Disabling maintenance mode…');
    put({ maintenance: want, message: msgInput.value.trim() })
      .then(refresh)
      .then(function () {
        setMsg(want ? 'Maintenance mode is ON - visitors now see the notice.'
                    : 'Maintenance mode is OFF - site is back to normal.', true);
      })
      .catch(function () {
        toggle.checked = !want;
        render({ maintenance: !want });
        setMsg('Update failed - try again.', false);
      })
      .finally(function () { toggle.disabled = false; });
  });

  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var typed = pw.value.trim();
    loginErr.textContent = '';
    if (!typed) return;
    key = typed;
    loginErr.textContent = 'Checking…';
    // Verify the key by re-saving the current status unchanged.
    getState()
      .catch(function () { return { maintenance: false, message: '' }; })
      .then(function (data) { return put(data || { maintenance: false, message: '' }); })
      .then(function () {
        loginErr.textContent = '';
        pw.value = '';
        try { localStorage.setItem('exotic_mt_bypass', '1'); } catch (e) {}
        showDash();
      })
      .catch(function (why) {
        key = null;
        loginErr.textContent = why === 'auth' ? 'Wrong key.' : 'Could not reach status service.';
        pw.value = '';
        pw.focus();
      });
  });

  sitePreviewBtn.addEventListener('click', function () {
    var show = siteFrameWrap.hidden;
    if (show) siteFrame.src = '../index.html'; // bypass flag keeps maintenance off inside the frame
    siteFrameWrap.hidden = !show;
    sitePreviewBtn.textContent = show ? 'Hide' : 'Preview';
  });

  fsBtn.addEventListener('click', function () {
    if (document.fullscreenElement === siteFrameWrap) {
      document.exitFullscreen();
    } else if (siteFrameWrap.requestFullscreen) {
      siteFrameWrap.requestFullscreen();
    }
  });
  document.addEventListener('fullscreenchange', function () {
    fsBtn.textContent = document.fullscreenElement === siteFrameWrap ? '🗗' : '⛶';
  });

  document.getElementById('logout-btn').addEventListener('click', function () {
    key = null;
    try { localStorage.removeItem('exotic_mt_bypass'); } catch (e) {}
    dashView.classList.remove('on');
    loginView.classList.remove('off');
    pw.value = '';
    loginErr.textContent = '';
  });
})();
