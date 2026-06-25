(function () {
  const THEME_KEY = 'mk-prompt-theme';

  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) html.setAttribute('data-theme', saved);

  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });

  const overlay = document.getElementById('modalOverlay');
  const modal = overlay?.querySelector('.modal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  function getTab(id) {
    return window.MK_DATA?.tabs?.find(t => t.id === id);
  }

  function openModal(id) {
    const data = window.MK_DATA?.modals?.[id];
    if (!data) return;
    modal?.classList.remove('modal--scenario');
    modalContent.innerHTML = data;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openScenarioModal(tabId) {
    const tab = getTab(tabId);
    if (!tab) return;
    modal?.classList.add('modal--scenario');
    modalContent.innerHTML = `
      <span class="section-tag">${tab.label}</span>
      <h2 class="modal__scenario-title">${tab.label}</h2>
      <div class="modal__scenario-body">${tab.content}</div>
    `;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.hidden = true;
    modal?.classList.remove('modal--scenario');
    document.body.style.overflow = '';
  }

  // Timeline
  const timelineEl = document.getElementById('timeline');
  if (timelineEl && window.MK_DATA) {
    timelineEl.innerHTML = MK_DATA.timeline.map((item, i) => `
      <div class="timeline__item" data-step="${i}">
        <div class="timeline__time">${item.time}</div>
        <div class="timeline__content" role="button" tabindex="0" data-tab="${item.tab}" aria-label="Открыть детали: ${item.title}">
          <div class="timeline__duration">${item.duration}</div>
          <div class="timeline__title">${item.title}</div>
          <ul class="timeline__results">${item.results.map(r => `<li>${r}</li>`).join('')}</ul>
          <span class="timeline__open">Подробнее →</span>
        </div>
      </div>
    `).join('');

    timelineEl.addEventListener('click', (e) => {
      const card = e.target.closest('[data-tab]');
      if (!card) return;
      openScenarioModal(card.dataset.tab);
    });

    timelineEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-tab]');
      if (!card) return;
      e.preventDefault();
      openScenarioModal(card.dataset.tab);
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal]');
    if (btn) openModal(btn.dataset.modal);
  });

  modalClose?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
})();
