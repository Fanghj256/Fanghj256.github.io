(function () {
  const DATA = window.SITE_DATA;
  if (!DATA || !DATA.locales) return;

  const state = {
    lang: 'zh',
    mode: 'all',
    activeWorkId: null
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function getLocale() {
    return DATA.locales[state.lang] || DATA.locales.zh;
  }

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

  function syncUrl() {
    if (!window.history || !window.history.replaceState) return;
    try {
      const url = new URL(window.location.href);
      if (state.mode === 'all') url.searchParams.delete('mode');
      else url.searchParams.set('mode', state.mode);

      if (state.lang === 'zh') url.searchParams.delete('lang');
      else url.searchParams.set('lang', state.lang);

      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore under file://
    }
  }

  // --- Theme ---
  function initTheme() {
    const saved = localStorage.getItem('fhj_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
    updateThemeIcon();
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

  // --- Render Static UI Labels ---
  function renderStaticCopy() {
    const loc = getLocale();
    const ui = loc.ui;
    document.documentElement.lang = loc.htmlLang;
    document.title = loc.pageTitle;

    const mapText = {
      '#uiBrand': ui.brand,
      '#navOverview': ui.nav.overview,
      '#navExperience': ui.nav.experience,
      '#navWorks': ui.nav.works,
      '#navCampus': ui.nav.campus,
      '#navContact': ui.nav.contact,
      '#uiGhRepos': ui.ghRepos,
      '#uiCopyEmailTop': ui.copyEmailBtn,
      '#langToggle': ui.langSwitchLabel,
      '#uiProfileName': ui.profileName,
      '#uiProfileEn': ui.profileEn,
      '#uiProfileSchool': ui.profileSchool,
      '#uiProfileEduMeta': ui.profileEduMeta,
      '#uiMiniCampusLabel': ui.miniCampusLabel,
      '#uiMiniCampus1': ui.miniCampusItems[0],
      '#uiMiniCampus2': ui.miniCampusItems[1],
      '#uiMiniLifeLabel': ui.miniLifeLabel,
      '#uiMiniLife1': ui.miniLifeItems[0],
      '#uiMiniLife2': ui.miniLifeItems[1],
      '#uiChartTitle': ui.chartTitle,
      '#uiChartSub': ui.chartSub,
      '#uiMetric1Kicker': ui.metric1Kicker,
      '#uiMetric1Val': ui.metric1Val,
      '#uiMetric1Note': ui.metric1Note,
      '#uiMetric2Kicker': ui.metric2Kicker,
      '#uiMetric2Val': ui.metric2Val,
      '#uiMetric2Note': ui.metric2Note,
      '#uiChartCta': ui.chartCta,
      '#uiWorksMiniTitle': ui.worksMiniTitle,
      '#uiWorksMiniSub': ui.worksMiniSub,
      '#uiWorksMiniCta': ui.worksMiniCta,
      '#uiQrTitle': ui.qrTitle,
      '#uiQrDesc': ui.qrDesc,
      '#uiQrCopyEmail': ui.qrCopyEmail,
      '#uiQrOpenFeishu': ui.qrOpenFeishu,
      '#uiFuxiaofuTitle': ui.fuxiaofuMiniTitle,
      '#uiFuxiaofuDesc': ui.fuxiaofuMiniDesc,
      '#uiSecExpEyebrow': ui.secExpEyebrow,
      '#uiSecExpTitle': ui.secExpTitle,
      '#uiSecWorksEyebrow': ui.secWorksEyebrow,
      '#uiSecWorksTitle': ui.secWorksTitle,
      '#uiMoreReposTitle': ui.moreReposTitle,
      '#uiSecCampusEyebrow': ui.secCampusEyebrow,
      '#uiSecCampusTitle': ui.secCampusTitle,
      '#uiSecCampusDesc': ui.secCampusDesc,
      '#uiToolsTitle': ui.toolsTitle,
      '#uiEduTitle': ui.eduTitle,
      '#uiContactTitle': ui.contactTitle,
      '#uiContactDesc': ui.contactDesc,
      '#uiFooterLeft': ui.footerLeft,
      '#uiFooterEmail': ui.footerEmail,
      '#uiFooterTop': ui.footerTop,
      '#uiDialogBg': ui.dialogBg,
      '#uiDialogActions': ui.dialogActions,
      '#uiDialogPitfalls': ui.dialogPitfalls
    };

    Object.entries(mapText).forEach(([sel, val]) => {
      const el = $(sel);
      if (el) el.textContent = val;
    });

    const langBtn = $('#langToggle');
    if (langBtn) langBtn.title = ui.langSwitchTitle;
    const themeBtn = $('#themeToggle');
    if (themeBtn) themeBtn.title = ui.themeTitle;

    $('#uiEduLine1').innerHTML = ui.eduLine1;
    $('#uiEduLine2').textContent = ui.eduLine2;

    $('#uiProfileBadges').innerHTML = ui.badges.map((b, idx) =>
      `<span class="${idx === 0 ? 'badge-dark' : 'badge-light'}">${b}</span>`
    ).join('');

    // Update mode button labels for current language
    $$('.mode-btn').forEach((btn) => {
      const m = btn.dataset.mode;
      if (loc.modes[m]) btn.textContent = loc.modes[m].label;
    });

    renderContactActions();
  }

  function renderHeroActions() {
    const loc = getLocale();
    const ui = loc.ui;
    const resumes = DATA.profile.resumes;
    let html = `<a class="pill-primary" href="#works">${ui.heroCtaWorks}</a>`;

    if (state.mode === 'gr') {
      html += `<a class="pill-secondary" href="${resumes.gr}" download>${ui.heroCtaResumeGr} ↓</a>`;
    } else if (state.mode === 'ai') {
      html += `<a class="pill-secondary" href="${resumes.ai}" download>${ui.heroCtaResumeAi} ↓</a>`;
    } else {
      html += `<a class="pill-secondary" href="${resumes.gr}" download>${ui.heroCtaResumeGr} ↓</a>`;
      html += `<a class="pill-secondary" href="${resumes.ai}" download>${ui.heroCtaResumeAi} ↓</a>`;
    }

    html += `<button type="button" class="pill-secondary" id="copyTrackUrl">${ui.heroCtaCopyUrl}</button>`;
    $('#heroActions').innerHTML = html;
    $('#copyTrackUrl').addEventListener('click', copyCurrentViewLink);
  }

  function renderContactActions() {
    const ui = getLocale().ui;
    const resumes = DATA.profile.resumes;
    $('#contactActions').innerHTML = `
      <button type="button" class="pill-primary" data-copy-email>${ui.contactCopyEmail}</button>
      <a class="pill-secondary" href="${resumes.gr}" download>${ui.contactResumeGr}</a>
      <a class="pill-secondary" href="${resumes.ai}" download>${ui.contactResumeAi}</a>
      <a class="pill-secondary" href="${DATA.profile.feishuPortfolioUrl}" target="_blank" rel="noopener">${ui.contactFeishu}</a>
    `;
  }

  function renderChartBars() {
    const container = $('#chartBars');
    if (!container) return;
    const isDark = document.documentElement.classList.contains('dark');
    container.innerHTML = getLocale().chartBars.map((bar) => `
      <div class="bar-col" title="${bar.note}: ${bar.value}">
        <span class="bar-val">${bar.value}</span>
        <div class="bar" style="height: ${bar.height}%; background: ${isDark ? bar.darkShade : bar.shade};"></div>
        <span class="bar-label">${bar.label}</span>
      </div>
    `).join('');
  }

  function renderMiniInternships() {
    const loc = getLocale();
    const expMap = byIdMap(loc.internships);
    const list = $('#miniExpList');
    if (!list) return;
    const order = loc.modes[state.mode].expOrder;
    list.innerHTML = order.map((id) => {
      const item = expMap[id];
      return `
        <a class="exp-mini-item" href="#exp-${item.id}">
          <div>
            <div class="exp-mini-org">${item.orgShort || item.org}</div>
            <div class="exp-mini-role">${item.shortRole}</div>
          </div>
          <span class="exp-mini-date">${item.shortPeriod}</span>
        </a>
      `;
    }).join('');
  }

  function renderMiniWorks() {
    const loc = getLocale();
    const workMap = byIdMap(loc.works);
    const list = $('#miniWorksList');
    if (!list) return;
    const order = loc.modes[state.mode].workOrder;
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
    const loc = getLocale();
    const expMap = byIdMap(loc.internships);
    const container = $('#expTimeline');
    const hint = $('#expSectionDesc');
    if (!container) return;
    const modeCfg = loc.modes[state.mode];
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
    const loc = getLocale();
    const workMap = byIdMap(loc.works);
    const container = $('#worksGrid');
    const hint = $('#worksSectionDesc');
    if (!container) return;
    const modeCfg = loc.modes[state.mode];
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
              <span>${loc.ui.workExpandLabel}</span>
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
    grid.innerHTML = getLocale().moreRepos.map((repo) => `
      <button type="button" class="repo-row" data-open-work="${repo.id}">
        <div class="repo-row-top">
          <span class="repo-name">${repo.name} →</span>
          <span class="repo-lang">${repo.lang} · ${repo.updated}</span>
        </div>
        <p class="repo-desc">${repo.desc}</p>
      </button>
    `).join('');
  }

  function renderCampusAndAbout() {
    const loc = getLocale();
    const grid = $('#campusGrid');
    if (grid) {
      grid.innerHTML = loc.campus.map((c) => `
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

    $('#toolsList').innerHTML = loc.tools.map((t) => `<span class="info-chip">${t}</span>`).join('');
    $('#interestsList').innerHTML = loc.interests.map((i) => `<span class="info-chip">${i}</span>`).join('');
  }

  function renderAll() {
    const loc = getLocale();
    const cfg = loc.modes[state.mode];

    renderStaticCopy();
    $('#heroPill').textContent = cfg.pill;
    $('#heroTitle').textContent = cfg.title;
    $('#heroSub').textContent = cfg.subtitle;

    $$('.mode-btn').forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderHeroActions();
    renderChartBars();
    renderMiniInternships();
    renderMiniWorks();
    renderFullInternships();
    renderFullWorks();
    renderMoreRepos();
    renderCampusAndAbout();

    if (state.activeWorkId) {
      openWorkDialog(state.activeWorkId);
    }
  }

  function setMode(mode, shouldSync) {
    state.mode = getLocale().modes[mode] ? mode : 'all';
    renderAll();
    if (shouldSync) syncUrl();
  }

  function toggleLang() {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('fhj_lang', state.lang);
    renderAll();
    syncUrl();
  }

  function findWorkById(workId) {
    const loc = getLocale();
    const main = loc.works.find((w) => w.id === workId);
    if (main) return main;
    const extra = loc.moreRepos.find((r) => r.id === workId);
    if (!extra) return null;
    return {
      id: extra.id,
      fullTitle: extra.fullTitle,
      category: extra.category,
      period: extra.updated,
      metrics: extra.metrics,
      background: extra.background,
      actions: extra.actions,
      pitfalls: extra.pitfalls,
      boundary: extra.boundary,
      links: [{ label: `GitHub (${extra.name}) ↗`, url: extra.url, primary: true }]
    };
  }

  function openWorkDialog(workId) {
    const w = findWorkById(workId);
    if (!w) return;
    const ui = getLocale().ui;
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
    footer.innerHTML = `<button type="button" class="pill-secondary" id="dialogCloseFoot">${ui.dialogClose}</button>${linksHtml}`;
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

  function copyCurrentViewLink() {
    const base = window.location.href.split('?')[0].split('#')[0];
    const params = new URLSearchParams();
    if (state.mode !== 'all') params.set('mode', state.mode);
    if (state.lang !== 'zh') params.set('lang', state.lang);
    const qs = params.toString();
    const shareUrl = qs ? `${base}?${qs}` : base;
    copyText(shareUrl, `${getLocale().ui.toastUrlPrefix}${shareUrl}`);
  }

  function bindEvents() {
    $$('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode, true));
    });

    document.addEventListener('click', (e) => {
      const workTrigger = e.target.closest('[data-open-work]');
      if (workTrigger) {
        openWorkDialog(workTrigger.getAttribute('data-open-work'));
        return;
      }
      const copyEmailTrigger = e.target.closest('[data-copy-email]');
      if (copyEmailTrigger) {
        copyText(DATA.profile.email, getLocale().ui.toastEmail);
      }
    });

    $('#dialogCloseBtn').addEventListener('click', closeWorkDialog);
    $('#workDialog').addEventListener('click', (e) => {
      if (e.target === $('#workDialog')) closeWorkDialog();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeWorkId) closeWorkDialog();
    });

    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#langToggle').addEventListener('click', toggleLang);

    window.addEventListener('scroll', () => {
      const wrap = $('#topbarWrap');
      if (wrap) wrap.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // --- Boot ---
  initTheme();
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  const savedLang = localStorage.getItem('fhj_lang');
  if (urlLang === 'en' || urlLang === 'zh') {
    state.lang = urlLang;
  } else if (savedLang === 'en' || savedLang === 'zh') {
    state.lang = savedLang;
  }
  const urlMode = params.get('mode') || 'all';
  state.mode = getLocale().modes[urlMode] ? urlMode : 'all';

  bindEvents();
  renderAll();
})();
