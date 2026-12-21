const localise = (tr, en) => document.documentElement.lang === 'en' ? en : tr;
const toggle = document.querySelector('#menuToggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? localise('Menüyü kapat', 'Close menu') : localise('Menüyü aç', 'Open menu'));
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('#contactForm');
if (form) {
  const message = form.elements.message;
  const submitButton = form.querySelector('[type=submit]');
  const feedback = form.querySelector('.form-status');
  const draft = form.querySelector('.draft');
  const copyStatus = document.querySelector('#copyStatus');
  const recipient = document.querySelector('.mail').textContent.trim();
  function draftBody() {
    const data = new FormData(form);
    return data.get('message') + '\n\n' + data.get('name') + ' (' + data.get('email') + ')';
  }
  document.querySelector('#gmailDraft').addEventListener('click', () => {
    const url = new URL('https://mail.google.com/mail/');
    url.search = new URLSearchParams({view:'cm', fs:'1', to:recipient, su:localise('Proje', 'Project'), body:draftBody()});
    window.open(url.href, '_blank', 'noopener,noreferrer');
  });
  document.querySelector('#emailDraft').addEventListener('click', () => {
    location.href = 'mailto:' + recipient + '?subject=' + localise('Proje', 'Project') + '&body=' + encodeURIComponent(draftBody());
  });
  document.querySelector('#copyMessage').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftBody());
      copyStatus.textContent = localise(`Kopyalandı. Mesajınızı ${recipient} adresine gönderebilirsiniz.`, `Copied. Send your message to ${recipient}.`);
    } catch {
      message.focus();
      message.select();
      copyStatus.textContent = localise('Mesaj metnini seçtik. Cihazınızın kopyala komutunu kullanabilirsiniz.', 'Message selected. Use your device’s copy command.');
    }
  });
  message.addEventListener('input', () => {
    message.setCustomValidity(message.value.trim() ? '' : localise('Lütfen mesajınızı yazın.', 'Please enter your message.'));
  });
  form.addEventListener('input', () => {
    feedback.textContent = '';
    copyStatus.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled || form.elements.botcheck.checked) return;
    const data = new FormData(form);
    draft.open = false;
    copyStatus.textContent = '';
    draft.inert = true;
    const fields = [form.elements.namedItem('name'), form.elements.email, message];
    fields.forEach(field => { field.readOnly = true; });
    submitButton.disabled = true;
    document.querySelector('#startPlan').disabled = true;
    submitButton.textContent = localise('Gönderiliyor…', 'Sending…');
    feedback.textContent = '';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: controller.signal
      });
      const result = await response.json();
      if (response.ok && result.success === true) {
        form.reset();
        feedback.textContent = localise('Mesajınız iletilmek üzere kabul edildi. Teşekkür ederiz.', 'Your message was accepted for delivery. Thank you.');
      } else {
        draft.open = true;
        feedback.textContent = localise('Form servisi gönderimi onaylamadı. Mesajınız hâlâ formda.', 'The form service did not confirm delivery. Your message is still here.');
      }
    } catch {
      draft.open = true;
      feedback.textContent = localise('Gönderimi doğrulayamadık. Mesajınız hâlâ formda.', 'We could not confirm delivery. Your message is still here.');
    } finally {
      clearTimeout(timer);
      draft.inert = false;
      fields.forEach(field => { field.readOnly = false; });
      submitButton.disabled = false;
      document.querySelector('#startPlan').disabled = false;
      submitButton.textContent = draft.open ? localise('Tekrar dene', 'Try again') : localise('Mesajı gönder', 'Send message');
    }
  });
}

// Draw successive contour lines from the horizon towards the foreground.
const canvas = document.querySelector('#landscape');
function drawLandscape() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const mobile = matchMedia('(max-width:760px)').matches;
  const center = mobile ? .69 : .786;
  const radius = Math.min(h * .189, w * .112);
  ctx.fillStyle = '#ff7038';
  ctx.beginPath();
  ctx.arc(w * center, h * .365, radius, 0, Math.PI * 2);
  ctx.fill();

  const contour = getComputedStyle(canvas).getPropertyValue('--contour').trim();
  const ink = ctx.createLinearGradient(0, 0, w, 0);
  ink.addColorStop(0, contour + '16');
  ink.addColorStop(mobile ? .22 : .48, contour + '48');
  ink.addColorStop(center, contour + 'c2');
  ink.addColorStop(1, contour + '80');
  const hill = x => Math.exp(-x*x);
  const paper = getComputedStyle(canvas).getPropertyValue('--paper');
  const count = Math.ceil(h / 7);
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    ctx.beginPath();
    for (let x = 0; x <= w + 3; x += 3) {
      const u = x/w + (mobile ? .096 : 0);
      const y = .81 + .52*t + (mobile ? 0 : .065*hill((u-.29)/.19))
        - .49*hill((u-.92-.23*t)/.19)
        - .31*hill((u-.68+.16*t)/.117)*(1-t)
        - .27*hill((u-.96+.29*t)/.145)*Math.sin(t*Math.PI)
        + .045*Math.sin(16*u+8*t) + .014*Math.cos(32*u-5*t);
      ctx.lineTo(x, h*y);
    }
    ctx.lineTo(w,h+1);
    ctx.lineTo(0,h+1);
    ctx.fillStyle = paper;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = .85;
    ctx.stroke();
  }
}
if (canvas) new ResizeObserver(drawLandscape).observe(canvas);

const themeButton = document.querySelector('.theme');
const root = document.documentElement;
function updateThemeButton() {
  const light = root.dataset.theme === 'light';
  themeButton.setAttribute('aria-pressed', light);
  themeButton.title = light ? localise('Koyu temaya geç', 'Switch to dark theme') : localise('Açık temaya geç', 'Switch to light theme');
}
updateThemeButton();
themeButton.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  updateThemeButton();
  if (canvas) drawLandscape();
  try {
    localStorage.setItem('fiveinio-theme', root.dataset.theme);
  } catch { /* Keep the selection for this page when storage is disabled. */ }
};

document.querySelectorAll('.item').forEach(item => {
  const count = item.querySelector('output');
  const [less, more] = item.querySelectorAll('button');
  const initial = Number(count.value);
  function update(n) {
    count.value = n;
    less.disabled = n === 0;
    item.querySelector('small').textContent = n <= 5
      ? localise('Stok azaldı', 'Low stock') : localise('Yeterli', 'In stock');
    item.classList.toggle('low', n <= 5);
  }
  less.onclick = () => update(Number(count.value) - 1);
  more.onclick = () => update(Number(count.value) + 1);
  document.querySelector('#resetStock').addEventListener('click', () => update(initial));
  update(initial);
});
