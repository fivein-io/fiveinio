const toggle = document.querySelector('#menuToggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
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
document.querySelector('#contactForm').onsubmit = event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const body = data.get('message') + '\n\n' + data.get('name') + ' (' + data.get('email') + ')';
  location.href = document.querySelector('.mail').href + '?subject=Proje&body=' + encodeURIComponent(body);
};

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
new ResizeObserver(drawLandscape).observe(canvas);

const themeButton = document.querySelector('.theme');
const root = document.documentElement;
function updateThemeButton() {
  const light = root.dataset.theme === 'light';
  themeButton.setAttribute('aria-pressed', light);
  themeButton.title = light ? 'Koyu temaya geç' : 'Açık temaya geç';
}
updateThemeButton();
themeButton.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  updateThemeButton();
  drawLandscape();
  try {
    localStorage.setItem('fiveinio-theme', root.dataset.theme);
  } catch { /* Keep the selection for this page when storage is disabled. */ }
};
