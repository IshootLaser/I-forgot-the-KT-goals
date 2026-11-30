/**
 * Kill Team Command Deck — Native Mobile App Shell & PWA Auto-Update Engine
 * 4-Tab Navigation: 指挥台 / 任务追踪 / 行动卡 / 先手
 * Offline-First Service Worker + Automatic version.json & Data Refresh on Reconnect
 */
(function () {
  'use strict';

  const BUILD_ID_KEY = 'kt-pwa-build-id';
  const DATA_HASH_KEY = 'kt-pwa-data-hash';
  const LAST_CHECK_KEY = 'kt-pwa-last-check';
  const OFFLINE_READY_KEY = 'kt-pwa-offline-ready';

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    tracker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    goals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>',
    initiative: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---- Toast Stack ----
  let toastStackEl = null;
  function toast(message, durationMs) {
    if (!document.body) return;
    if (!toastStackEl) {
      toastStackEl = document.createElement('div');
      toastStackEl.className = 'kt-toast-stack';
      toastStackEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastStackEl);
    }
    const el = document.createElement('div');
    el.className = 'kt-toast';
    el.textContent = message;
    toastStackEl.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, durationMs || 2600);
  }

  // ---- PWA State ----
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent || '');
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  let basePath = './';
  let swRegistration = null;
  let waitingWorker = null;
  let deferredInstallPrompt = null;
  let updateAvailable = false;
  let pendingRemoteInfo = null;
  let isCheckingUpdate = false;
  let isApplyingUpdate = false;
  let lastCheckMs = 0;
  let isReloading = false;
  let offlineReady = localStorage.getItem(OFFLINE_READY_KEY) === '1';

  function getCurrentBuildId() {
    return window.__KT_BUILD_ID__ || localStorage.getItem(BUILD_ID_KEY) || '';
  }

  function getCurrentDataHash() {
    return window.__KT_DATA_HASH__ || localStorage.getItem(DATA_HASH_KEY) || '';
  }

  function syncRunningVersionToStorage() {
    if (window.__KT_BUILD_ID__) {
      localStorage.setItem(BUILD_ID_KEY, window.__KT_BUILD_ID__);
    }
    if (window.__KT_DATA_HASH__) {
      localStorage.setItem(DATA_HASH_KEY, window.__KT_DATA_HASH__);
    }
  }

  let statusPillEl = null;
  let statusTextEl = null;
  let updateBannerEl = null;
  let updateDescEl = null;
  let sheetOverlayEl = null;

  function formatTime(ts) {
    if (!ts) return '尚未检查';
    try {
      const d = new Date(Number(ts));
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const ss = String(d.getSeconds()).padStart(2, '0');
      return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}:${ss}`;
    } catch (_) {
      return '刚刚';
    }
  }

  function updateStatusUI() {
    if (!statusPillEl || !statusTextEl) return;
    statusPillEl.classList.remove('is-offline', 'is-syncing', 'has-update');

    if (updateAvailable) {
      statusPillEl.classList.add('has-update');
      statusTextEl.textContent = '有更新';
    } else if (isCheckingUpdate) {
      statusPillEl.classList.add('is-syncing');
      statusTextEl.textContent = '同步中';
    } else if (!navigator.onLine) {
      statusPillEl.classList.add('is-offline');
      statusTextEl.textContent = '离线模式';
    } else if (offlineReady) {
      statusTextEl.textContent = '已离线就绪';
    } else {
      statusTextEl.textContent = '在线';
    }

    const sheetNet = document.getElementById('kt-sheet-net');
    const sheetVer = document.getElementById('kt-sheet-ver');
    const sheetData = document.getElementById('kt-sheet-data');
    const sheetOffline = document.getElementById('kt-sheet-offline');
    const sheetLastCheck = document.getElementById('kt-sheet-last-check');
    const sheetInstallBtn = document.getElementById('kt-sheet-install-btn');
    const sheetApplyBtn = document.getElementById('kt-sheet-apply-btn');
    const sheetIosTip = document.getElementById('kt-sheet-ios-tip');

    if (sheetNet) {
      sheetNet.textContent = navigator.onLine ? '在线 · 自动监测更新' : '离线 · 本地缓存运行中';
    }
    if (sheetVer) {
      const ver = window.__KT_APP_VERSION__ || '0.2.1';
      const buildId = getCurrentBuildId();
      sheetVer.textContent = buildId ? `v${ver} (${buildId.split('-').pop()})` : `v${ver}`;
    }
    if (sheetData) {
      const dh = getCurrentDataHash();
      sheetData.textContent = dh ? `卡组数据 #${dh.slice(0, 8)}` : '2025 全套 29 张行动卡';
    }
    if (sheetOffline) {
      sheetOffline.textContent = offlineReady ? '✓ 全部页面与 29 张行动卡已缓存' : (isHttp ? '后台缓存准备中…' : '本地文件模式');
    }
    if (sheetLastCheck) {
      sheetLastCheck.textContent = formatTime(localStorage.getItem(LAST_CHECK_KEY));
    }
    if (sheetApplyBtn) {
      sheetApplyBtn.hidden = !updateAvailable;
    }
    if (sheetInstallBtn) {
      sheetInstallBtn.hidden = !deferredInstallPrompt || isStandalone;
    }
    if (sheetIosTip) {
      sheetIosTip.hidden = !(isIos && !isStandalone);
    }

    window.dispatchEvent(new CustomEvent('kt-pwa-status-changed', {
      detail: {
        online: navigator.onLine,
        offlineReady,
        updateAvailable,
        canInstall: Boolean(deferredInstallPrompt) && !isStandalone,
        isStandalone,
        isIos,
        buildId: localStorage.getItem(BUILD_ID_KEY) || '',
        dataHash: localStorage.getItem(DATA_HASH_KEY) || ''
      }
    }));
  }

  function hideUpdateBanner() {
    updateAvailable = false;
    if (updateBannerEl) {
      updateBannerEl.hidden = true;
    }
    updateStatusUI();
  }

  function showUpdateBanner(detailText) {
    if (isApplyingUpdate) return;
    updateAvailable = true;
    if (updateDescEl && detailText) {
      updateDescEl.textContent = detailText;
    }
    if (updateBannerEl) {
      updateBannerEl.hidden = false;
    }
    updateStatusUI();
  }

  function reloadOnce() {
    if (isReloading) return;
    isReloading = true;
    window.location.reload();
  }

  function applyUpdate() {
    if (isApplyingUpdate) return;
    isApplyingUpdate = true;
    hideUpdateBanner();
    closeStatusSheet();
    toast('正在切换到最新版本…');

    if (pendingRemoteInfo) {
      if (pendingRemoteInfo.buildId) localStorage.setItem(BUILD_ID_KEY, pendingRemoteInfo.buildId);
      if (pendingRemoteInfo.dataHash) localStorage.setItem(DATA_HASH_KEY, pendingRemoteInfo.dataHash);
    }

    if (waitingWorker) {
      try {
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      } catch (_) {}
      setTimeout(reloadOnce, 1500);
      return;
    }

    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      try {
        navigator.serviceWorker.controller.postMessage({ type: 'REFRESH_CACHES' });
      } catch (_) {}
      setTimeout(reloadOnce, 2200);
      return;
    }

    reloadOnce();
  }

  async function checkForUpdates(manual) {
    if (!isHttp) {
      if (manual) toast('本地预览模式，部署至 GitHub Pages 后支持自动同步');
      return false;
    }
    if (!navigator.onLine) {
      if (manual) toast('当前处于离线状态，联网后将自动同步最新版本');
      updateStatusUI();
      return false;
    }
    const now = Date.now();
    if (!manual && now - lastCheckMs < 45000) return false;
    if (isCheckingUpdate || isApplyingUpdate) return false;

    lastCheckMs = now;
    isCheckingUpdate = true;
    updateStatusUI();

    try {
      let hasWaitingSw = false;
      if (swRegistration) {
        try {
          await swRegistration.update();
          if (swRegistration.waiting) {
            waitingWorker = swRegistration.waiting;
            hasWaitingSw = true;
          }
        } catch (_) {}
      }

      const res = await fetch(`${basePath}version.json?t=${now}`, { cache: 'no-store' });
      if (res.ok) {
        const remote = await res.json();
        localStorage.setItem(LAST_CHECK_KEY, String(now));
        const localBuildId = getCurrentBuildId();
        const localDataHash = getCurrentDataHash();

        if (!localBuildId) {
          if (remote.buildId) localStorage.setItem(BUILD_ID_KEY, remote.buildId);
          if (remote.dataHash) localStorage.setItem(DATA_HASH_KEY, remote.dataHash);
          if (hasWaitingSw) {
            pendingRemoteInfo = remote;
            showUpdateBanner('新版本应用与任务卡数据已下载就绪');
            return true;
          }
          hideUpdateBanner();
          if (manual) toast(`当前已是最新版本 (v${remote.appVersion || window.__KT_APP_VERSION__ || '0.2.1'})`);
        } else if (remote.buildId !== localBuildId || remote.dataHash !== localDataHash || hasWaitingSw) {
          pendingRemoteInfo = remote;
          const isDataChanged = remote.dataHash && localDataHash && remote.dataHash !== localDataHash;
          if (!hasWaitingSw && navigator.serviceWorker && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'REFRESH_CACHES' });
          }
          if (swRegistration) {
            try { await swRegistration.update(); } catch (_) {}
            if (swRegistration.waiting) {
              waitingWorker = swRegistration.waiting;
            }
          }
          const msg = isDataChanged
            ? `任务卡数据已更新至 v${remote.appVersion || '新版本'} (#${String(remote.dataHash || '').slice(0, 6)})`
            : `发现新版本 v${remote.appVersion || '新版本'}，点击立即生效`;
          showUpdateBanner(msg);
          if (manual) toast('发现新版本，已为您准备就绪');
          isCheckingUpdate = false;
          updateStatusUI();
          return true;
        } else {
          hideUpdateBanner();
          if (manual) toast(`已是最新版本 (v${remote.appVersion || window.__KT_APP_VERSION__ || '0.2.1'})`);
        }
      } else if (hasWaitingSw) {
        showUpdateBanner('新版本应用与任务卡数据已下载就绪');
        return true;
      }
    } catch (_) {
      if (manual) toast('检查更新失败，将继续使用本地离线缓存');
    } finally {
      isCheckingUpdate = false;
      updateStatusUI();
    }
    return false;
  }

  async function promptInstall() {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          toast('正在安装到主屏幕…');
        }
        deferredInstallPrompt = null;
        updateStatusUI();
        return true;
      } catch (_) {}
    }
    openStatusSheet();
    return false;
  }

  function openStatusSheet() {
    updateStatusUI();
    if (sheetOverlayEl) sheetOverlayEl.hidden = false;
  }

  function closeStatusSheet() {
    if (sheetOverlayEl) sheetOverlayEl.hidden = true;
  }

  function initPWA() {
    if (!isHttp) return;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      updateStatusUI();
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      toast('已安装到设备，现在可随时离线使用');
      updateStatusUI();
    });

    window.addEventListener('online', () => {
      toast('网络已恢复，正在自动检查数据与版本更新…');
      updateStatusUI();
      checkForUpdates(false);
    });

    window.addEventListener('offline', () => {
      toast('已切换至离线模式，本地缓存正常可用');
      updateStatusUI();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        checkForUpdates(false);
      }
    });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (pendingRemoteInfo) {
          if (pendingRemoteInfo.buildId) localStorage.setItem(BUILD_ID_KEY, pendingRemoteInfo.buildId);
          if (pendingRemoteInfo.dataHash) localStorage.setItem(DATA_HASH_KEY, pendingRemoteInfo.dataHash);
        }
        reloadOnce();
      });

      navigator.serviceWorker.addEventListener('message', (event) => {
        const data = event.data || {};
        if (data.type === 'OFFLINE_READY') {
          const wasReady = offlineReady;
          offlineReady = true;
          localStorage.setItem(OFFLINE_READY_KEY, '1');
          if (!window.__KT_BUILD_ID__ && data.buildId) localStorage.setItem(BUILD_ID_KEY, data.buildId);
          if (!window.__KT_DATA_HASH__ && data.dataHash) localStorage.setItem(DATA_HASH_KEY, data.dataHash);
          updateStatusUI();
          if (!wasReady) {
            toast('离线就绪：全部任务追踪、先手与 29 张行动卡均可断网使用');
          }
        } else if (data.type === 'CACHES_REFRESHED') {
          if (isApplyingUpdate) {
            reloadOnce();
            return;
          }
          if (pendingRemoteInfo && pendingRemoteInfo.buildId !== getCurrentBuildId()) {
            showUpdateBanner('最新数据与页面已下载完成，点击立即生效');
          }
        }
      });

      window.addEventListener('load', async () => {
        try {
          const reg = await navigator.serviceWorker.register(`${basePath}sw.js`, { scope: basePath });
          swRegistration = reg;

          if (reg.waiting) {
            waitingWorker = reg.waiting;
            showUpdateBanner('新版本已下载，点击立即生效');
          }

          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed') {
                if (navigator.serviceWorker.controller) {
                  waitingWorker = newWorker;
                  showUpdateBanner('新版本应用与任务卡数据已就绪');
                } else {
                  offlineReady = true;
                  localStorage.setItem(OFFLINE_READY_KEY, '1');
                  updateStatusUI();
                }
              }
            });
          });

          setTimeout(() => checkForUpdates(false), 1200);
        } catch (err) {
          console.warn('[KT PWA] Service Worker registration skipped:', err);
        }
      });
    }
  }

  function mountAppShell() {
    const body = document.body;
    if (!body) return;
    if (document.getElementById('kt-app-topbar')) return;

    syncRunningVersionToStorage();

    basePath = body.getAttribute('data-app-base') || './';
    const activeNav = body.getAttribute('data-app-nav') || 'home';
    const pageTitle = body.getAttribute('data-app-title') || '杀戮小队指挥台';
    const pageSubtitle = body.getAttribute('data-app-subtitle') || 'KILL TEAM COMMAND DECK';
    const backHref = body.getAttribute('data-app-back') || '';
    const backLabel = body.getAttribute('data-app-back-label') || '返回';

    body.classList.add('kt-app-body');

    const navItems = [
      { id: 'home', label: '指挥台', href: `${basePath}index.html`, icon: ICONS.home },
      { id: 'tracker', label: '任务追踪', href: `${basePath}tracker.html`, icon: ICONS.tracker },
      { id: 'goals', label: '行动卡', href: `${basePath}goals.html`, icon: ICONS.goals },
      { id: 'initiative', label: '先手', href: `${basePath}first-turn.html`, icon: ICONS.initiative }
    ];

    const leftHtml = backHref
      ? `
        <a class="app-back-btn" href="${escapeHtml(backHref)}" aria-label="${escapeHtml(backLabel)}">
          ${ICONS.back}
          <span>${escapeHtml(backLabel)}</span>
        </a>
        <div class="app-brand-titles">
          <span class="app-topbar-title">${escapeHtml(pageTitle)}</span>
          <span class="app-topbar-subtitle">${escapeHtml(pageSubtitle)}</span>
        </div>
      `
      : `
        <a class="app-brand-link" href="${basePath}index.html" aria-label="杀戮小队指挥台首页">
          <span class="app-brand-mark" aria-hidden="true">KT</span>
          <span class="app-brand-titles">
            <span class="app-topbar-title">${escapeHtml(pageTitle)}</span>
            <span class="app-topbar-subtitle">${escapeHtml(pageSubtitle)}</span>
          </span>
        </a>
      `;

    const topNavHtml = navItems
      .map(
        (item) => `
          <a class="app-top-nav-item ${item.id === activeNav ? 'is-active' : ''}" href="${item.href}" ${item.id === activeNav ? 'aria-current="page"' : ''}>
            ${item.icon}
            <span>${item.label}</span>
          </a>
        `
      )
      .join('');

    const bottomNavHtml = navItems
      .map(
        (item) => `
          <a class="app-bottom-tab ${item.id === activeNav ? 'is-active' : ''}" href="${item.href}" ${item.id === activeNav ? 'aria-current="page"' : ''}>
            ${item.icon}
            <span>${item.label}</span>
          </a>
        `
      )
      .join('');

    const topBar = document.createElement('header');
    topBar.id = 'kt-app-topbar';
    topBar.className = 'app-topbar';
    topBar.innerHTML = `
      <div class="app-topbar-inner">
        <div class="app-topbar-left">${leftHtml}</div>
        <nav class="app-top-nav" aria-label="主应用导航">${topNavHtml}</nav>
        <div class="app-topbar-right">
          <button type="button" id="kt-app-status-pill" class="app-status-pill" aria-label="应用离线状态与更新">
            <span class="app-status-dot" aria-hidden="true"></span>
            <span id="kt-app-status-text">在线</span>
          </button>
        </div>
      </div>
    `;
    body.prepend(topBar);

    const bottomNav = document.createElement('nav');
    bottomNav.id = 'kt-app-bottom-nav';
    bottomNav.className = 'app-bottom-nav';
    bottomNav.setAttribute('aria-label', '底部应用导航');
    bottomNav.innerHTML = bottomNavHtml;
    body.appendChild(bottomNav);

    updateBannerEl = document.createElement('div');
    updateBannerEl.id = 'kt-pwa-update-banner';
    updateBannerEl.className = 'pwa-update-banner';
    updateBannerEl.hidden = true;
    updateBannerEl.setAttribute('role', 'status');
    updateBannerEl.innerHTML = `
      <div class="pwa-update-copy">
        <div class="pwa-update-title">✨ 发现新版本 / 卡组数据更新</div>
        <div class="pwa-update-desc" id="kt-pwa-update-desc">已后台下载完毕，刷新即可生效（本地任务记录不会丢失）</div>
      </div>
      <div class="pwa-update-actions">
        <button type="button" class="pwa-btn-ghost" id="kt-pwa-dismiss-btn">稍后</button>
        <button type="button" class="pwa-btn-primary" id="kt-pwa-reload-btn">立即更新</button>
      </div>
    `;
    body.appendChild(updateBannerEl);

    sheetOverlayEl = document.createElement('div');
    sheetOverlayEl.id = 'kt-app-status-sheet';
    sheetOverlayEl.className = 'app-sheet-overlay';
    sheetOverlayEl.hidden = true;
    sheetOverlayEl.innerHTML = `
      <div class="app-sheet" role="dialog" aria-modal="true" aria-label="应用离线状态与数据同步">
        <div class="app-sheet-handle" aria-hidden="true"></div>
        <div class="app-sheet-head">
          <h3>离线应用与自动更新</h3>
          <button type="button" class="app-sheet-close" id="kt-sheet-close-btn" aria-label="关闭">✕</button>
        </div>
        <div class="app-sheet-rows">
          <div class="app-sheet-row">
            <span class="app-sheet-row-label">网络与同步</span>
            <span class="app-sheet-row-val" id="kt-sheet-net">--</span>
          </div>
          <div class="app-sheet-row">
            <span class="app-sheet-row-label">应用版本</span>
            <span class="app-sheet-row-val" id="kt-sheet-ver">--</span>
          </div>
          <div class="app-sheet-row">
            <span class="app-sheet-row-label">行动卡数据包</span>
            <span class="app-sheet-row-val" id="kt-sheet-data">--</span>
          </div>
          <div class="app-sheet-row">
            <span class="app-sheet-row-label">离线缓存</span>
            <span class="app-sheet-row-val" id="kt-sheet-offline">--</span>
          </div>
          <div class="app-sheet-row">
            <span class="app-sheet-row-label">上次检查更新</span>
            <span class="app-sheet-row-val" id="kt-sheet-last-check">--</span>
          </div>
        </div>
        <div class="app-sheet-tip" id="kt-sheet-ios-tip" hidden>
          <strong>iPhone / iPad 安装方式：</strong>点击 Safari 底部「分享」按钮，选择「<strong>添加到主屏幕</strong>」，即可全屏离线使用并在每次联网时自动检查与同步最新版本。
        </div>
        <div class="app-sheet-actions">
          <button type="button" class="app-sheet-btn primary" id="kt-sheet-apply-btn" hidden>立即应用新版本</button>
          <button type="button" class="app-sheet-btn primary" id="kt-sheet-install-btn" hidden>安装到手机主屏幕 (PWA)</button>
          <button type="button" class="app-sheet-btn secondary" id="kt-sheet-check-btn">立即检查数据与版本更新</button>
        </div>
      </div>
    `;
    body.appendChild(sheetOverlayEl);

    statusPillEl = document.getElementById('kt-app-status-pill');
    statusTextEl = document.getElementById('kt-app-status-text');
    updateDescEl = document.getElementById('kt-pwa-update-desc');

    if (statusPillEl) statusPillEl.addEventListener('click', openStatusSheet);

    const dismissBtn = document.getElementById('kt-pwa-dismiss-btn');
    if (dismissBtn) dismissBtn.addEventListener('click', () => { updateBannerEl.hidden = true; });

    const reloadBtn = document.getElementById('kt-pwa-reload-btn');
    if (reloadBtn) reloadBtn.addEventListener('click', applyUpdate);

    const sheetCloseBtn = document.getElementById('kt-sheet-close-btn');
    if (sheetCloseBtn) sheetCloseBtn.addEventListener('click', closeStatusSheet);

    sheetOverlayEl.addEventListener('click', (e) => {
      if (e.target === sheetOverlayEl) closeStatusSheet();
    });

    const sheetApplyBtn = document.getElementById('kt-sheet-apply-btn');
    if (sheetApplyBtn) sheetApplyBtn.addEventListener('click', applyUpdate);

    const sheetInstallBtn = document.getElementById('kt-sheet-install-btn');
    if (sheetInstallBtn) sheetInstallBtn.addEventListener('click', promptInstall);

    const sheetCheckBtn = document.getElementById('kt-sheet-check-btn');
    if (sheetCheckBtn) {
      sheetCheckBtn.addEventListener('click', async () => {
        sheetCheckBtn.disabled = true;
        sheetCheckBtn.textContent = '正在检查更新…';
        await checkForUpdates(true);
        sheetCheckBtn.disabled = false;
        sheetCheckBtn.textContent = '立即检查数据与版本更新';
      });
    }

    updateStatusUI();
  }

  window.KTApp = {
    toast,
    checkForUpdates,
    applyUpdate,
    openStatusSheet,
    closeStatusSheet,
    promptInstall
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAppShell);
  } else {
    mountAppShell();
  }
  initPWA();
})();
