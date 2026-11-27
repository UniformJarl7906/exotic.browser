// exotic admin panel — client-side only (static hosting, no server).
(function () {
  var BIN_ID = 'RH4ZGPe9uvxuI0';
  var BIN_URL = 'https://jsonstorage.com/' + BIN_ID;
  var BIN_KEY = 'aUrP0a7rBUuNn99q6lfBgpxhd5SMJo0c';
  // SHA-256 of the admin password. NOTE: this is obfuscation, not real security —
  // anyone who reads this file can bypass the login. GitHub Pages has no server auth.
  var PASS_HASH = 'c6dc9b4f7ca78a1116af3b91c2ca35dc4ad9919f333bd51d4b1e61cac5a2da32';
  var SESSION_KEY = 'exotic_admin';

  var loginView = document.getElementById('login-view');
  var dashView = document.getElementById('dash-view');
  var loginErr = document.getElementById('login-err');
  var dashMsg = document.getElementById('dash-msg');
  var pill = document.getElementById('status-pill');
  var statusText = document.getElementById('status-text');
  var statusDesc = document.getElementById('status-desc');
  var toggle = document.getElementById('mt-toggle');

  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
      .then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      });
  }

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
  }

  function refresh() {
    setMsg('Loading…');
    return fetch(BIN_URL + '?_=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (data) { render(data); setMsg(''); })
      .catch(function () { setMsg('Could not reach status service.', false); });
  }

  toggle.addEventListener('change', function () {
    var want = toggle.checked;
    toggle.disabled = true;
    setMsg(want ? 'Enabling maintenance mode…' : 'Disabling maintenance mode…');
    fetch(BIN_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'X-Bin-Key': BIN_KEY },
      body: JSON.stringify({ maintenance: want, message: '' })
    })
      .then(function (r) { if (!r.ok) return Promise.reject(); })
      .then(refresh)
      .then(function () {
        setMsg(want ? 'Maintenance mode is ON — visitors now see the notice.'
                    : 'Maintenance mode is OFF — site is back to normal.', true);
      })
      .catch(function () {
        toggle.checked = !want;
        render({ maintenance: !want });
        setMsg('Update failed — try again.', false);
      })
      .finally(function () { toggle.disabled = false; });
  });

  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var pw = document.getElementById('pw').value;
    loginErr.textContent = '';
    sha256(pw).then(function (hash) {
      if (hash === PASS_HASH) {
        sessionStorage.setItem(SESSION_KEY, '1');
        loginView.classList.add('off');
        dashView.classList.add('on');
        refresh();
      } else {
        loginErr.textContent = 'Wrong password.';
        document.getElementById('pw').value = '';
        document.getElementById('pw').focus();
      }
    });
  });

  document.getElementById('logout-btn').addEventListener('click', function () {
    sessionStorage.removeItem(SESSION_KEY);
    dashView.classList.remove('on');
    loginView.classList.remove('off');
    document.getElementById('pw').value = '';
    loginErr.textContent = '';
  });

  if (sessionStorage.getItem(SESSION_KEY) === '1') {
    loginView.classList.add('off');
    dashView.classList.add('on');
    refresh();
  }
})();
