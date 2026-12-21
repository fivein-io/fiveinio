// The planner only prepares text. The contact form handles delivery after review.
(() => {
  const start = document.querySelector('#startPlan');
  if (!start || !window.HTMLDialogElement) return;
  const t = localise;
  const services = [...document.querySelectorAll('.grid-services h3')].map(h => h.textContent);
  const target = document.querySelector('#contactForm textarea');
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'planHeading');
  dialog.innerHTML = `
    <div class="plan-top">
      <span class="eyebrow" id="progress"></span>
      <button id="closePlan" aria-label="${t('Kapat','Close')}">×</button>
    </div>
    <h2 tabindex="-1" id="planHeading"></h2>
    <div class="stage">
      <label>${t('Hizmet','Service')}<select id="service"></select></label>
      <label>${t('Kim kullanacak ve ne yapmak istiyor?','Who will use it and what do they need?')}
        <textarea id="goal" maxlength="1600" rows="3" placeholder="${t('Örn. Müşterilerimiz teslimat gününü seçebilsin.','Our customers need to choose a delivery date.')}"></textarea>
      </label>
    </div>
    <div class="stage">
      <label>${t('Öncelikli özellikler','Key features')}<input id="features" maxlength="400" placeholder="${t('Örn. Takvim, ödeme, bildirim','Calendar, payments, notifications')}"></label>
      <label>${t('Hedef tarih','Target date')}<input id="deadline" maxlength="80" placeholder="${t('Henüz belli değil','Flexible')}"></label>
      <label>${t('Bütçe aralığı ve para birimi','Budget range and currency')}<input id="budget" maxlength="80" placeholder="${t('İsteğe bağlı','Optional')}"></label>
    </div>
    <div class="stage">
      <p>${t('Metni düzenleyebilirsiniz. Gönderimi iletişim formunda tamamlayacaksınız.','Edit the text below. You’ll finish sending it in the contact form.')}</p>
      <label>${t('Teklif talebi','Project brief')}<textarea id="review" rows="7"></textarea></label>
    </div>
    <p id="planError" role="alert"></p>
    <div class="plan-buttons">
      <button id="back">${t('Geri','Back')}</button>
      <button class="btn" id="next"></button>
    </div>`;
  document.body.append(dialog);
  const get = id => dialog.querySelector('#' + id);
  const titles = t(['Projeyi anlatın','Kapsam ve takvim','Son kontrol'], ['Your project','Scope and timing','Review']);
  const stages = dialog.querySelectorAll('.stage');
  const service = get('service');
  const review = get('review');
  for (const value of [...services,t('Birlikte seçelim','Help me choose')]) service.add(new Option(value));
  let step = 0;
  let previousBrief = '';
  let lastInputs;
  let original;
  function show(n) {
    step = n;
    stages.forEach((stage,i) => stage.hidden = i !== n);
    get('planError').textContent = '';
    get('progress').textContent = (n + 1) + ' / 3';
    get('planHeading').textContent = titles[n];
    get('next').textContent = n === 2 ? t('Forma aktar','Add to form') : t('Devam','Next');
    get('back').hidden = n === 0;
    get('planHeading').focus();
    dialog.scrollTop = 0;
  }
  function open() {
    original = target.value;
    dialog.showModal();
    show(0);
  }
  get('next').onclick = () => {
    if (step === 0 && !get('goal').value.trim()) {
      get('planError').textContent = t('Lütfen proje hedefini yazın.','Please describe your goal.');
      get('goal').focus();
      return;
    }
    if (step === 1) {
      const fields = [service,get('goal'),get('features'),get('deadline'),get('budget')];
      const labels = t(['Hizmet','Hedef','Özellikler','Tarih','Bütçe'],['Service','Goal','Features','Date','Budget']);
      const brief = fields.map((el,i) => el.value.trim() ? labels[i] + ' — ' + el.value.trim() : '').filter(Boolean).join('\n');
      if (brief !== lastInputs) {
        const base = original === previousBrief ? '' : original;
        review.value = [base,brief].filter(Boolean).join('\n\n');
        lastInputs = brief;
      }
    }
    if (step < 2) return show(step + 1);
    if (!review.value.trim() || review.value.length > target.maxLength) {
      get('planError').textContent = t('Metin 1–5000 karakter olmalı.','Use 1–5000 characters.');
      review.focus();
      return;
    }
    previousBrief = target.value = review.value.trim();
    target.dispatchEvent(new Event('input',{bubbles:true}));
    dialog.close();
    target.focus();
  };
  get('back').onclick = () => show(step - 1);
  get('closePlan').onclick = () => dialog.close();
  start.hidden = false;
  start.onclick = open;
  target.addEventListener('input', () => {
    if (!dialog.open) lastInputs = undefined;
  });
  form.addEventListener('reset', () => {
    for (const el of dialog.querySelectorAll('input,textarea')) el.value = '';
    service.selectedIndex = 0;
    lastInputs = undefined;
    previousBrief = '';
  });
  const url = new URL(location.href);
  const choice = url.searchParams.get('plan');
  if (choice && /^[0-4]$/.test(choice)) {
    service.selectedIndex = Number(choice);
    url.searchParams.delete('plan');
    history.replaceState(null,'',url);
    open();
  }
})();
