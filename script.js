/* =========================================
        OAUTH MODAL
========================================= */
const overlay = document.getElementById('oauthOverlay');

document.getElementById('googleBtn').addEventListener('click', () => overlay.classList.add('show'));
document.getElementById('appleBtn').addEventListener('click',  () => overlay.classList.add('show'));
document.getElementById('oauthClose').addEventListener('click', () => overlay.classList.remove('show'));
document.getElementById('oauthOk').addEventListener('click',    () => overlay.classList.remove('show'));
overlay.addEventListener('click', e => {
  if (e.target === overlay) overlay.classList.remove('show');
});

/* =========================================
        TOAST
========================================= */
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* =========================================
        TOGGLE PASSWORD VISIBILITY
========================================= */
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const el = document.getElementById(btn.dataset.target);
    const hidden = el.type === 'password';
    el.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? '🙈' : '👁';
  });
});

/* =========================================
        PASSWORD STRENGTH
========================================= */
const pwInput      = document.getElementById('passwordInput');
const strengthBar  = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');

function getRules(pw) {
  return {
    length:  pw.length >= 8,
    upper:   /[A-Z]/.test(pw),
    number:  /[0-9]/.test(pw),
    special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pw)
  };
}

function updateStrength(pw) {
  const r = getRules(pw);
  document.getElementById('rule-length').classList.toggle('ok', r.length);
  document.getElementById('rule-upper').classList.toggle('ok', r.upper);
  document.getElementById('rule-number').classList.toggle('ok', r.number);
  document.getElementById('rule-special').classList.toggle('ok', r.special);

  if (!pw) {
    strengthBar.style.width = '0';
    strengthLabel.textContent = '';
    return;
  }

  const score = Object.values(r).filter(Boolean).length;
  const levels = [
    { c: '#e05555', l: 'Very weak',      w: '15%'  },
    { c: '#ff9b5e', l: 'Weak',            w: '35%'  },
    { c: '#f5c842', l: 'Fair',            w: '60%'  },
    { c: '#70c97e', l: 'Strong',          w: '80%'  },
    { c: '#4caf7d', l: 'Very strong ✓',  w: '100%' },
  ];
  const lv = levels[score] || levels[0];
  strengthBar.style.width      = lv.w;
  strengthBar.style.background = lv.c;
  strengthLabel.textContent    = lv.l;
  strengthLabel.style.color    = lv.c;
}

pwInput.addEventListener('input', () => {
  updateStrength(pwInput.value);
  if (confirmInput.value) updateMatch();
});

/* =========================================
        PASSWORD MATCH
========================================= */
const confirmInput = document.getElementById('confirmInput');
const matchError   = document.getElementById('matchError');

function updateMatch() {
  if (!confirmInput.value) {
    matchError.textContent = '';
    confirmInput.classList.remove('input-error', 'input-ok');
    return true;
  }
  const ok = pwInput.value === confirmInput.value;
  matchError.textContent = ok ? '' : '⚠ Passwords do not match.';
  confirmInput.classList.toggle('input-error', !ok);
  confirmInput.classList.toggle('input-ok', ok);
  return ok;
}

confirmInput.addEventListener('input', updateMatch);

/* =========================================
        SHAKE HELPER
========================================= */
function shake(el) {
  el.classList.remove('input-error');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('input-error');
  setTimeout(() => el.classList.remove('input-error'), 500);
}

/* =========================================
        FORM SUBMIT
========================================= */
document.getElementById('signupForm').addEventListener('submit', e => {
  e.preventDefault();

  const name       = document.getElementById('nameInput').value.trim();
  const email      = document.getElementById('emailInput').value.trim();
  const pw         = pwInput.value;
  const rules      = getRules(pw);
  const allRulesOk = Object.values(rules).every(Boolean);
  const matchOk    = updateMatch();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name)       { shake(document.getElementById('nameInput'));  return; }
  if (!validEmail) { shake(document.getElementById('emailInput')); return; }
  if (!allRulesOk) { shake(pwInput);                               return; }
  if (!matchOk)    { shake(confirmInput);                          return; }

  // All good
  showToast('🎉 Account created! Welcome to Caring ♡');
  e.target.reset();
  updateStrength('');
  matchError.textContent = '';
  confirmInput.classList.remove('input-ok', 'input-error');
});
