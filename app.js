(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const state = {
    mode: 'all',
    activeWorkId: null
  };

  // --- Utilities ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function byIdMap(list) {
    return list.reduce((acc, item) => {
      acc[item.id] = item;
      return acc;
    }, {});
  }

  const expMap = byIdMap(DATA.internships);
  const workMap = byIdMap(DATA.works);

  // --- Theme (Light / Dark) ---
  function initTheme() {
    const saved = localStorage.getItem('fhj_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
    updateThemeIcon();
    renderChartBars();
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('fhj_theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
    renderChartBars();
  }

  function updateThemeIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    const sun = $('#iconSun');
    const moon = $('#iconMoon');
    if (sun && moon) {
      sun.style.display = isDark ? 'block' : 'none';
      moon.style.display = isDark ? 'none' : 'block';
    }
  }

  // --- Render Functions ---
  function renderChartBars() {
    const container = $('#chartBars');
    if (!container) return;
    const isDark = document.documentElement.classList.contains('dark');
    container.innerHTML = DATA.chartBars.map((bar) => `
      <div class="bar-col" title="${bar.note}：${bar.value}">
        <span class="bar-val">${bar.value}</span>
        <div class="bar" style="height: ${bar.height}%; background: ${isDark ? bar.darkShade : bar.shade};"></div>
        <span class="bar-label">${bar.label}</span>
      </div>
    `).join('');
  }

  function renderMiniInternships() {
    const list = $('#miniExpList');
    if (!list) return;
    const order = DATA.modes[state.mode].expOrder;
    list.innerHTML = order.map((id) => {
      const item = expMap[id];
      return `
        <a class="exp-mini-item" href="#exp-${item.id}">
          <div>
            <div class="exp-mini-org">${item.org.replace('科技有限公司', '').replace('咨询有限公司', '')}</div>
            <div class="exp-mini-role">${item.shortRole}</div>
          </div>
          <span class="exp-mini-date">${item.shortPeriod}</span>
        </a>
      `;
    }).join('');
  }

  function renderMiniWorks() {
    const list = $('#miniWorksList');
    if (!list) return;
    const order = DATA.modes[state.mode].workOrder;
    list.innerHTML = order.map((id) => {
      const w = workMap[id];
      const highlight = state.mode !== 'all' && w.tracks.includes(state.mode);
      return `
        <button type="button" class="work-mini-btn ${highlight ? 'highlighted' : ''}" data-open-work="${w.id}">
          <div class="work-mini-head">
            <span class="work-mini-name">${w.title}</span>
            <span class="work-mini-tag">${w.tag}</span>
          </div>
          <p class="work-mini-desc">${w.shortDesc || w.oneLiner}</p>
        </button>
      `;
    }).join('');
  }

  function renderFullInternships() {
    const container = $('#expTimeline');
    const hint = $('#expSectionDesc');
    if (!container) return;
    const modeCfg = DATA.modes[state.mode];
    if (hint) hint.textContent = modeCfg.expHint;

    container.innerHTML = modeCfg.expOrder.map((id) => {
      const item = expMap[id];
      const tagsHtml = item.tags.map((t) => `<span class="exp-tag">${t}</span>`).join('');
      const bulletsHtml = item.bullets.map((b) => {
        const focus = state.mode !== 'all' && b.track === state.mode;
        return `<li class="${focus ? 'is-focus' : ''}">${b.text}</li>`;
      }).join('');
      const boundaryHtml = item.boundary
        ? `<div class="exp-boundary">${item.boundary}</div>`
        : '';

      return `
        <article class="exp-card" id="exp-${item.id}">
          <div>
            <div class="exp-left-period">${item.period}</div>
            <div class="exp-left-org">${item.org}</div>
            <div class="exp-left-note">${item.orgNote}</div>
            <div class="exp-left-tags">${tagsHtml}</div>
          </div>
          <div>
            <h3 class="exp-role-title">${item.role}</h3>
            <p class="exp-summary">${item.summary}</p>
            <ul class="exp-bullets">${bulletsHtml}</ul>
            ${boundaryHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderFullWorks() {
    const container = $('#worksGrid');
    const hint = $('#worksSectionDesc');
    if (!container) return;
    const modeCfg = DATA.modes[state.mode];
    if (hint) hint.textContent = modeCfg.workHint;

    container.innerHTML = modeCfg.workOrder.map((id) => {
      const w = workMap[id];
      const isFocus = state.mode !== 'all' && w.tracks.includes(state.mode);
      const metricsHtml = w.metrics.map((m) => `
        <div>
          <div class="wm-val">${m.value}</div>
          <div class="wm-label">${m.label}</div>
        </div>
      `).join('');

      return `
        <button type="button" class="work-card ${isFocus ? 'is-focus' : ''}" data-open-work="${w.id}">
          <div>
            <div class="work-card-meta">
              <span class="work-cat">${w.category}</span>
              <span class="work-pill">${w.tag}</span>
            </div>
            <h3>${w.title}</h3>
            <p>${w.oneLiner}</p>
          </div>
          <div>
            <div class="work-metrics-row">${metricsHtml}</div>
            <div class="work-card-foot" style="margin-top: 16px;">
              <span>展开背景、方法与踩坑复盘 →</span>
              <span class="work-card-period">${w.period}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderMoreRepos() {
    const grid = $('#moreReposGrid');
    if (!grid) return;
    grid.innerHTML = DATA.moreRepos.map((repo) => `
      <a class="repo-row" href="${repo.url}" target="_blank" rel="noopener">
        <div class="repo-row-top">
          <span class="repo-name">${repo.name} ↗</span>
          <span class="repo-lang">${repo.lang} · ${repo.updated}</span>
        </div>
        <p class="repo-desc">${repo.desc}</p>
      </a>
    `).join('');
  }

  function renderCampusAndAbout() {
    const grid = $('#campusGrid');
    if (grid) {
      grid.innerHTML = DATA.campus.map((c) => `
        <article class="campus-item">
          <div>
            <div class="campus-top">
              <span class="campus-badge">${c.badge}</span>
              <span class="campus-period">${c.period}</span>
            </div>
            <h3 class="campus-org">${c.org}</h3>
            <div class="campus-role">${c.role}</div>
            <p class="campus-desc">${c.desc}</p>
          </div>
          <div class="campus-stats">${c.stats}</div>
        </article>
      `).join('');
    }

    const toolList = $('#toolsList');
    if (toolList) {
      toolList.innerHTML = DATA.profile.tools.map((t) => `<span class="info-chip">${t}</span>`).join('');
    }

    const interestList = $('#interestsList');
    if (interestList) {
      interestList.innerHTML = DATA.profile.interests.map((i) => `<span class="info-chip">${i}</span>`).join('');
    }
  }

  // --- Mode Switcher ---
  function setMode(mode, updateUrl) {
    if (!DATA.modes[mode]) mode = 'all';
    state.mode = mode;

    const cfg = DATA.modes[mode];
    $('#heroPill').textContent = cfg.pill;
    $('#heroTitle').textContent = cfg.title;
    $('#heroSub').textContent = cfg.subtitle;

    $$('.mode-btn').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderMiniInternships();
    renderMiniWorks();
    renderFullInternships();
    renderFullWorks();

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        if (mode === 'all') {
          url.searchParams.delete('mode');
        } else {
          url.searchParams.set('mode', mode);
        }
        window.history.replaceState({}, '', url.toString());
      } catch {
        // file:// fallback ignored
      }
    }
  }

  // --- Case Study Dialog ---
  function openWorkDialog(workId) {
    const w = workMap[workId];
    if (!w) return;
    state.activeWorkId = workId;

    $('#dialogKicker').textContent = `${w.category} · ${w.period}`;
    $('#dialogTitle').textContent = w.fullTitle;
    $('#dialogMetrics').innerHTML = w.metrics.map((m) => `
      <div class="dialog-metric-box">
        <div class="wm-val">${m.value}</div>
        <div class="wm-label">${m.label}</div>
      </div>
    `).join('');
    $('#dialogBackground').textContent = w.background;
    $('#dialogActions').innerHTML = w.actions.map((a) => `<li>${a}</li>`).join('');
    $('#dialogPitfalls').innerHTML = w.pitfalls.map((p) => `<li>${p}</li>`).join('');
    $('#dialogBoundary').textContent = w.boundary;

    const footer = $('#dialogFooter');
    const linksHtml = w.links.map((l) => `
      <a class="${l.primary ? 'pill-primary' : 'pill-secondary'}" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>
    `).join('');
    footer.innerHTML = `<button type="button" class="pill-secondary" id="dialogCloseFoot">关闭</button>${linksHtml}`;
    $('#dialogCloseFoot').addEventListener('click', closeWorkDialog);

    const backdrop = $('#workDialog');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeWorkDialog() {
    const backdrop = $('#workDialog');
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.activeWorkId = null;
  }

  // --- Event Wiring ---
  function bindEvents() {
    $$('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode, true));
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-work]');
      if (trigger) {
        openWorkDialog(trigger.getAttribute('data-open-work'));
      }
    });

    $('#dialogCloseBtn').addEventListener('click', closeWorkDialog);
    $('#workDialog').addEventListener('click', (e) => {
      if (e.target === $('#workDialog')) closeWorkDialog();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeWorkId) closeWorkDialog();
    });

    const themeBtn = $('#themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const emailCopyHandler = () => copyText(DATA.profile.email, `已复制邮箱：${DATA.profile.email}`);
    $$('[data-copy-email]').forEach((el) => el.addEventListener('click', emailCopyHandler));

    const copyLinkBtn = $('#copyTrackUrl');
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', () => {
        const base = window.location.href.split('?')[0].split('#')[0];
        const shareUrl = state.mode === 'all' ? base : `${base}?mode=${state.mode}`;
        const label = DATA.modes[state.mode].label;
        copyText(shareUrl, `已复制「${label}」视角链接`);
      });
    }

    window.addEventListener('scroll', () => {
      const wrap = $('#topbarWrap');
      if (wrap) wrap.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // --- Boot ---
  initTheme();
  renderMoreRepos();
  renderCampusAndAbout();
  bindEvents();

  const initialMode = new URLSearchParams(window.location.search).get('mode') || 'all';
  setMode(initialMode, false);
})();
