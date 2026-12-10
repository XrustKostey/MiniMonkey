// Проверка исключений (чёрный список доменов)
function isExcluded(url, blacklistStr) {
  if (!url || !blacklistStr) return false;
  try {
    const host = new URL(url).hostname.toLowerCase();
    const list = blacklistStr.split(/[\n,]+/).map((s) => s.trim().toLowerCase()).filter(Boolean);
    return list.some((domain) => host === domain || host.endsWith('.' + domain));
  } catch {
    return false;
  }
}

// Проверка совпадения URL с масками скрипта
function matchUrl(patternsStr, url, blacklistStr) {
  if (!patternsStr || !url || isExcluded(url, blacklistStr)) return false;
  const patterns = patternsStr.split(',').map((p) => p.trim()).filter(Boolean);
  return patterns.some((pattern) => {
    if (pattern === '<all_urls>') return /^https?:\/\//.test(url);
    try {
      const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      return new RegExp('^' + escaped + '$').test(url);
    } catch {
      return false;
    }
  });
}

// Обновление значка (счётчика) на иконке расширения
async function updateBadge(tabId, url) {
  if (!tabId) return;
  const { scripts = [], globalPaused = false, uiSettings = {} } = await chrome.storage.local.get([
    'scripts',
    'globalPaused',
    'uiSettings'
  ]);

  if (globalPaused) {
    chrome.action.setBadgeText({ tabId, text: 'II' });
    chrome.action.setBadgeBackgroundColor({ tabId, color: '#64748b' });
    return;
  }

  if (uiSettings.hideBadge || !url || !url.startsWith('http')) {
    chrome.action.setBadgeText({ tabId, text: '' });
    return;
  }

  const count = scripts.filter((s) => s.enabled && matchUrl(s.match, url, uiSettings.blacklist)).length;
  chrome.action.setBadgeText({ tabId, text: count > 0 ? String(count) : '' });
  if (count > 0) {
    chrome.action.setBadgeBackgroundColor({ tabId, color: '#10b981' });
  }
}

async function refreshActiveTabBadge() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) updateBadge(tab.id, tab.url);
}

// Настройка контекстного меню браузера на страницах
async function syncContextMenu(enabled) {
  await chrome.contextMenus.removeAll();
  if (enabled) {
    chrome.contextMenus.create({
      id: 'mm-open-editor',
      title: '🐵 MiniMonkey — Открыть редактор',
      contexts: ['page']
    });
  }
}

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === 'mm-open-editor') {
    chrome.tabs.create({ url: chrome.runtime.getURL('popup.html?full=1') });
  }
});

// Регистрация скриптов в движке браузера
async function syncUserScripts() {
  try {
    await chrome.userScripts.unregister();
    const { scripts = [], globalPaused = false, uiSettings = {} } = await chrome.storage.local.get([
      'scripts',
      'globalPaused',
      'uiSettings'
    ]);

    await syncContextMenu(Boolean(uiSettings.browserMenu));

    if (!globalPaused) {
      const excludeMatches = (uiSettings.blacklist || '')
        .split(/[\n,]+/)
        .map((d) => d.trim())
        .filter(Boolean)
        .map((d) => `*://*.${d.replace(/^\*\./, '')}/*`);

      const activeScripts = scripts.filter((s) => s.enabled && s.match && s.code);
      if (activeScripts.length > 0) {
        const toRegister = activeScripts.map((s) => ({
          id: String(s.id),
          matches: s.match.split(',').map((m) => m.trim()).filter(Boolean),
          ...(excludeMatches.length ? { excludeMatches } : {}),
          js: [{ code: s.code }],
          world: s.world || uiSettings.defaultWorld || 'MAIN',
          runAt: s.runAt || 'document_idle'
        }));
        await chrome.userScripts.register(toRegister);
      }
    }
  } catch (err) {
    console.error('Ошибка регистрации скриптов:', err);
  }
  refreshActiveTabBadge();
}

// Выгрузка локальных скриптов и настроек в Google Sync (каждый скрипт в отдельный ключ scr_<id>)
async function pushToGoogleSync() {
  const { scripts = [], uiSettings = {} } = await chrome.storage.local.get(['scripts', 'uiSettings']);
  if (!uiSettings.useSync) return;

  try {
    const existingSync = await chrome.storage.sync.get(null);
    const oldScriptKeys = Object.keys(existingSync).filter((k) => k.startsWith('scr_'));
    const newScriptKeys = scripts.map((s) => `scr_${s.id}`);
    const toRemove = oldScriptKeys.filter((k) => !newScriptKeys.includes(k));

    if (toRemove.length > 0) {
      await chrome.storage.sync.remove(toRemove);
    }

    const payload = { uiSettings, scriptOrder: scripts.map((s) => s.id) };
    scripts.forEach((s) => {
      payload[`scr_${s.id}`] = s;
    });

    await chrome.storage.sync.set(payload);
  } catch (err) {
    console.warn('MiniMonkey Sync Push Error:', err);
  }
}

// Загрузка скриптов из Google Sync при установке на новом устройстве или изменении извне
async function pullFromGoogleSync(force = false) {
  try {
    const syncData = await chrome.storage.sync.get(null);
    if (!syncData.uiSettings || !syncData.uiSettings.useSync) return;

    const { scripts: localScripts = [] } = await chrome.storage.local.get('scripts');
    if (!force && localScripts.length > 0) return;

    const order = Array.isArray(syncData.scriptOrder) ? syncData.scriptOrder : [];
    const pulled = [];

    order.forEach((id) => {
      if (syncData[`scr_${id}`]) pulled.push(syncData[`scr_${id}`]);
    });

    Object.keys(syncData).forEach((k) => {
      if (k.startsWith('scr_')) {
        const item = syncData[k];
        if (item && !pulled.some((p) => p.id === item.id)) pulled.push(item);
      }
    });

    if (pulled.length > 0 || force) {
      await chrome.storage.local.set({
        scripts: pulled,
        uiSettings: syncData.uiSettings
      });
    }
  } catch (err) {
    console.warn('MiniMonkey Sync Pull Error:', err);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  await pullFromGoogleSync(false);
  await syncUserScripts();
});

chrome.runtime.onStartup.addListener(syncUserScripts);

chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area === 'local' && (changes.scripts || changes.globalPaused || changes.uiSettings)) {
    await syncUserScripts();
    if (changes.scripts || changes.uiSettings) {
      await pushToGoogleSync();
    }
  }
  if (area === 'sync') {
    await pullFromGoogleSync(true);
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url || changeInfo.status === 'complete') updateBadge(tabId, tab.url);
});

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
  const tab = await chrome.tabs.get(tabId);
  updateBadge(tabId, tab.url);
});
