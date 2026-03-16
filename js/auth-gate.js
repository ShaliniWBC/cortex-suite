(function() {
  var ACCESS_CODE = 'Cortex2026';
  var SESSION_KEY = 'cortex_access_granted';

  if (sessionStorage.getItem(SESSION_KEY) === 'true') return;

  document.documentElement.style.overflow = 'hidden';

  var overlay = document.createElement('div');
  overlay.id = 'auth-gate';
  overlay.innerHTML =
    '<div style="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#0a0e1a">' +
      '<div style="background:#141830;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:48px;max-width:400px;width:90%;text-align:center;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif">' +
        '<div style="width:56px;height:56px;margin:0 auto 24px;background:rgba(0,188,212,0.15);border-radius:50%;display:flex;align-items:center;justify-content:center">' +
          '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00bcd4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
        '</div>' +
        '<h2 style="color:#eceff1;font-size:22px;margin:0 0 8px;font-weight:700">Internal Access Only</h2>' +
        '<p style="color:#90a4ae;font-size:14px;margin:0 0 28px;line-height:1.5">Enter the access code to view the<br>Customer Cortex Suite</p>' +
        '<input id="auth-input" type="password" placeholder="Access code" autocomplete="off" style="width:100%;padding:14px 16px;background:#0f1628;border:1px solid rgba(255,255,255,0.12);border-radius:10px;color:#eceff1;font-size:16px;outline:none;box-sizing:border-box;margin-bottom:8px;text-align:center;letter-spacing:2px">' +
        '<p id="auth-error" style="color:#ff5252;font-size:13px;margin:0 0 16px;min-height:20px"></p>' +
        '<button id="auth-btn" style="width:100%;padding:14px;background:#DA1710;color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:600;cursor:pointer;transition:background 0.2s">Enter</button>' +
        '<p style="color:#546e7a;font-size:12px;margin:16px 0 0">Westpac Group — Internal Use</p>' +
      '</div>' +
    '</div>';

  document.body.appendChild(overlay);

  var input = document.getElementById('auth-input');
  var btn = document.getElementById('auth-btn');
  var error = document.getElementById('auth-error');

  function attempt() {
    if (input.value === ACCESS_CODE) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      overlay.remove();
      document.documentElement.style.overflow = '';
    } else {
      error.textContent = 'Incorrect access code. Please try again.';
      input.value = '';
      input.style.borderColor = '#ff5252';
      setTimeout(function() { input.style.borderColor = 'rgba(255,255,255,0.12)'; }, 1500);
    }
  }

  btn.addEventListener('click', attempt);
  input.addEventListener('keydown', function(e) { if (e.key === 'Enter') attempt(); });
  setTimeout(function() { input.focus(); }, 100);
})();
