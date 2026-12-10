let editId = null;
let ctxId = null;
let currentTabUrl = '';
let dragSrcIndex = null;
let lastDeletedScript = null;
let clearConfirmTimer = null;

const $ = (id) => document.getElementById(id);
const t = () => window.MM_I18N[window.mmCurrentLang || 'ru'];

const toast = (msg) => {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 1700);
};

// Нумерация строк и статистика редактора
function updateCodeStats() {
  const val = $('code').value;
  const linesCount = val ? val.split('\n').length : 1;
  $('codeStats').textContent = t().statsFmt(linesCount, val.length);
  $('lineNumbers').innerHTML = Array.from({ length: linesCount }, (_, i) => i + 1).join('<br>');
}

$('code').addEventListener('input', updateCodeStats);
$('code').addEventListener('scroll', () => {
  $('lineNumbers').scrollTop = $('code').scrollTop;
});

// Простое форматирование отступов JS
$('formatBtn').onclick = () => {
  const raw = $('code').value;
  if (!raw.trim()) return;
  const step = ' '.repeat(Number($('tabSizeSel').value) || 2);
  let level = 0;
  const formatted = raw
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (/^[}\])]/.test(trimmed)) level = Math.max(0, level - 1);
      const out = step.repeat(level) + trimmed;
      const opens = (trimmed.match(/[{[(]/g) || []).length;
      const closes = (trimmed.match(/[}\])]/g) || []).length;
      if (opens > closes) level += opens - closes;
      return out;
    })
    .join('\n');
  $('code').value = formatted;
  updateCodeStats();
  toast('✨');
};

// Полноэкранный режим в отдельной вкладке
if (new URLSearchParams(location.search).get('full') === '1') {
  document.body.classList.add('fullpage');
  $('expandBtn').style.display = 'none';
}

$('expandBtn').onclick = () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('popup.html?full=1') });
};

// Глобальная пауза всех скриптов
async function updatePauseBtn() {
  const { globalPaused = false } = await chrome.storage.local.get('globalPaused');
  const btn = $('pauseBtn');
  if (globalPaused) {
    btn.classList.add('paused');
    btn.textContent = t().resume;
  } else {
    btn.classList.remove('paused');
    btn.textContent = t().pause;
  }
}

$('pauseBtn').onclick = async () => {
  const { globalPaused = false } = await chrome.storage.local.get('globalPaused');
  const next = !globalPaused;
  await chrome.storage.local.set({ globalPaused: next });
  await updatePauseBtn();
  toast(next ? t().pause : t().resume);
};
// Шаблоны кода
const TEMPLATES = {
  wait: `const observer = new MutationObserver(() => {\n  const el = document.querySelector('.target');\n  if (el) {\n    observer.disconnect();\n    console.log(el);\n  }\n});\nobserver.observe(document.body, { childList: true, subtree: true });`,
  hide: `const s = document.createElement('style');\ns.textContent = '.ads, .banner { display: none !important; }';\ndocument.head.appendChild(s);`,
  css: `const s = document.createElement('style');\ns.textContent = 'body { background: #121212 !important; }';\ndocument.head.appendChild(s);`
};

$('templateSel').onchange = (e) => {
  const tpl = TEMPLATES[e.target.value];
  if (tpl) {
    $('code').value = $('code').value ? `${$('code').value}\n\n${tpl}` : tpl;
    updateCodeStats();
  }
  e.target.value = '';
};

// Проверка совпадения URL с масками
function isUrlMatch(patternsStr, url) {
  if (!patternsStr || !url) return false;
  const patterns = patternsStr.split(',').map((p) => p.trim()).filter(Boolean);
  return patterns.some((pattern) => {
    if (pattern === '<all_urls>') return /^https?:\/\//.test(url);
    try {
      const regexStr = '^' + pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$';
      return new RegExp(regexStr).test(url);
    } catch {
      return false;
    }
  });
}

function loadScriptToEditor(script) {
  editId = script.id;
  $('name').value = script.name || '';
  $('match').value = script.match || '';
  $('runAtSel').value = script.runAt || 'document_idle';
  $('code').value = script.code || '';
  $('save').textContent = t().btnUpdate;
  $('cancel').style.display = 'inline-flex';
  updateCodeStats();
}

// Мгновенный запуск скрипта на активной вкладке (с обходом CSP через userScripts.execute)
async function runCodeOnActiveTab(code) {
  if (!code || !code.trim()) return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id || !tab.url || !tab.url.startsWith('http')) {
    toast('⚠ URL');
    return;
  }

  const preferredWorld = $('worldSel').value || 'MAIN';

  try {
    if (chrome.userScripts && chrome.userScripts.execute) {
      await chrome.userScripts.execute({
        target: { tabId: tab.id },
        world: preferredWorld,
        js: [{ code }]
      });
    } else {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: preferredWorld,
        func: (userCode) => new Function(userCode)(),
        args: [code]
      });
    }
    toast('⚡ OK');
  } catch (err) {
    toast('⚠ Error');
    console.error('Ошибка запуска скрипта:', err);
  }
}

$('runNow').onclick = () => runCodeOnActiveTab($('code').value);

// Запрет системного ПКМ и закрытие кастомного меню
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  if (!e.target.closest('.item')) $('ctx').classList.remove('show');
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#ctx')) $('ctx').classList.remove('show');
});

// Переключение вкладок
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('.tab-btn, .tab-pane').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    $('tab-' + btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'ui') updateStorageStats();
  };
});

// Tab, Ctrl+S и автозакрытие скобок в редакторе
const PAIRS = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
$('code').addEventListener('keydown', (e) => {
  const el = $('code');
  const start = el.selectionStart;
  const end = el.selectionEnd;

  if (e.key === 'Tab') {
    e.preventDefault();
    const spaces = ' '.repeat(Number($('tabSizeSel').value) || 2);
    el.value = el.value.substring(0, start) + spaces + el.value.substring(end);
    el.selectionStart = el.selectionEnd = start + spaces.length;
    updateCodeStats();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    $('save').click();
  } else if ($('autoCloseChk').checked && PAIRS[e.key] && start === end) {
    e.preventDefault();
    el.value = el.value.substring(0, start) + e.key + PAIRS[e.key] + el.value.substring(end);
    el.selectionStart = el.selectionEnd = start + 1;
    updateCodeStats();
  }
});

// Кнопка "Сайт"
$('fillUrl').onclick = async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab && tab.url && tab.url.startsWith('http')) {
    const mask = `*://${new URL(tab.url).hostname}/*`;
    const cur = $('match').value.trim();
    $('match').value = cur ? `${cur}, ${mask}` : mask;
  }
};
// Применение настроек внешнего вида
function applyVisualSettings(s) {
  const isFull = document.body.classList.contains('fullpage');
  document.body.className = `${s.theme === 'light' ? 'light' : ''} ${isFull ? 'fullpage' : ''}`.trim();
  if (!isFull) document.body.style.width = `${s.width || 750}px`;
  $('code').style.fontSize = `${s.fontSize || 12}px`;
  $('lineNumbers').style.fontSize = `${s.fontSize || 12}px`;
  $('code').classList.toggle('nowrap', s.wordWrap === false);
  $('custom-css').textContent = s.customCss || '';
}

$('langSel').onchange = (e) => {
  window.mmApplyLang(e.target.value);
  updatePauseBtn();
  renderScripts();
};

['themeSel', 'widthInp', 'fontSizeInp', 'wordWrapChk', 'cssInp'].forEach((id) => {
  $(id).oninput = () => applyVisualSettings(collectUiForm());
});

function collectUiForm() {
  return {
    lang: $('langSel').value,
    theme: $('themeSel').value,
    width: Math.max(620, Math.min(920, Number($('widthInp').value) || 750)),
    fontSize: Math.max(10, Math.min(18, Number($('fontSizeInp').value) || 12)),
    tabSize: Number($('tabSizeSel').value) || 2,
    wordWrap: $('wordWrapChk').checked,
    autoClose: $('autoCloseChk').checked,
    customCss: $('cssInp').value,
    defaultWorld: $('worldSel').value,
    importMode: $('importModeSel').value,
    hideBadge: $('hideBadgeChk').checked,
    browserMenu: $('browserMenuChk').checked,
    useSync: $('syncChk').checked,
    blacklist: $('blacklistInp').value.trim()
  };
}

$('saveUi').onclick = async () => {
  const uiSettings = collectUiForm();
  await chrome.storage.local.set({ uiSettings });
  toast('✓');
};

// Статистика памяти
async function updateStorageStats() {
  const { scripts = [] } = await chrome.storage.local.get('scripts');
  const active = scripts.filter((s) => s.enabled).length;
  const kb = (new Blob([JSON.stringify(scripts)]).size / 1024).toFixed(1);
  $('storageStats').textContent = t().memFmt(scripts.length, active, kb);
}

// Экспорт / Импорт / Очистка всех скриптов
$('exportBtn').onclick = async () => {
  const { scripts = [] } = await chrome.storage.local.get('scripts');
  const blob = new Blob([JSON.stringify(scripts, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `minimonkey-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported)) throw new Error();
    const { scripts = [] } = await chrome.storage.local.get('scripts');
    const valid = imported.filter((s) => s && s.match && s.code).map((s, i) => ({
      id: Date.now() + i,
      name: s.name || t().noName,
      match: s.match,
      runAt: s.runAt || 'document_idle',
      code: s.code,
      enabled: s.enabled !== false
    }));
    const next = $('importModeSel').value === 'replace' ? valid : [...scripts, ...valid];
    await chrome.storage.local.set({ scripts: next });
    renderScripts();
    updateStorageStats();
    toast(`+${valid.length}`);
  } catch {
    toast('⚠ JSON');
  }
  e.target.value = '';
};

$('clearAllBtn').onclick = async () => {
  const btn = $('clearAllBtn');
  if (!btn.dataset.armed) {
    btn.dataset.armed = '1';
    btn.textContent = t().btnConfirmClear;
    clearConfirmTimer = setTimeout(() => {
      delete btn.dataset.armed;
      btn.textContent = t().btnClearAll;
    }, 3000);
    return;
  }
  clearTimeout(clearConfirmTimer);
  delete btn.dataset.armed;
  btn.textContent = t().btnClearAll;
  await chrome.storage.local.set({ scripts: [] });
  resetForm();
  renderScripts();
  updateStorageStats();
  toast('🗑');
};

// Сброс формы и отмена удаления
function resetForm() {
  editId = null;
  $('name').value = '';
  $('match').value = '';
  $('runAtSel').value = 'document_idle';
  $('code').value = '';
  $('save').textContent = t().btnSave;
  $('cancel').style.display = 'none';
  updateCodeStats();
}

$('cancel').onclick = resetForm;
$('search').oninput = renderScripts;

$('undoDelBtn').onclick = async () => {
  if (!lastDeletedScript) return;
  const { scripts = [] } = await chrome.storage.local.get('scripts');
  scripts.push(lastDeletedScript);
  lastDeletedScript = null;
  $('undoDelBtn').style.display = 'none';
  await chrome.storage.local.set({ scripts });
  renderScripts();
  toast('↩');
};

// Контекстное меню ПКМ
$('ctx').onclick = async (e) => {
  const act = e.target.dataset.act;
  if (!act || !ctxId) return;
  $('ctx').classList.remove('show');
  const { scripts = [] } = await chrome.storage.local.get('scripts');
  const target = scripts.find((x) => x.id === ctxId);
  if (!target) return;

  if (act === 'run') runCodeOnActiveTab(target.code);
  if (act === 'edit') loadScriptToEditor(target);
  if (act === 'dup') {
    scripts.push({ ...target, id: Date.now(), name: `${target.name || t().noName} (copy)`, enabled: false });
    await chrome.storage.local.set({ scripts });
    renderScripts();
  }
  if (act === 'copy') {
    await navigator.clipboard.writeText(target.code || '');
    toast('📋');
  }
  if (act === 'del') {
    lastDeletedScript = target;
    $('undoDelBtn').style.display = 'inline-flex';
    if (editId === target.id) resetForm();
    await chrome.storage.local.set({ scripts: scripts.filter((x) => x.id !== target.id) });
    renderScripts();
  }
};

// Отрисовка списка скриптов с анимированными тумблерами
async function renderScripts() {
  const { scripts = [] } = await chrome.storage.local.get('scripts');
  const query = $('search').value.trim().toLowerCase();
  let listData = scripts.map((s, idx) => ({ ...s, _origIdx: idx }));

  if (query) {
    listData = listData.filter((s) => (s.name || '').toLowerCase().includes(query) || (s.match || '').toLowerCase().includes(query));
  } else if (currentTabUrl) {
    listData.sort((a, b) => (isUrlMatch(b.match, currentTabUrl) ? 1 : 0) - (isUrlMatch(a.match, currentTabUrl) ? 1 : 0));
  }

  $('cnt').textContent = scripts.length;
  const list = $('list');
  list.innerHTML = '';

  listData.forEach((s) => {
    const isMatch = isUrlMatch(s.match, currentTabUrl);
    const el = document.createElement('div');
    el.className = `item ${isMatch && s.enabled ? 'site-match' : ''}`;
    el.draggable = !query;

    el.ondragstart = () => { dragSrcIndex = s._origIdx; el.classList.add('dragging'); };
    el.ondragend = () => el.classList.remove('dragging');
    el.ondragover = (e) => e.preventDefault();
    el.ondrop = async (e) => {
      e.preventDefault();
      if (dragSrcIndex === null || dragSrcIndex === s._origIdx) return;
      const { scripts: all = [] } = await chrome.storage.local.get('scripts');
      const [moved] = all.splice(dragSrcIndex, 1);
      all.splice(s._origIdx, 0, moved);
      await chrome.storage.local.set({ scripts: all });
      renderScripts();
    };

    el.oncontextmenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      ctxId = s.id;
      $('ctx').style.left = `${Math.min(e.clientX, window.innerWidth - 185)}px`;
      $('ctx').style.top = `${Math.min(e.clientY, window.innerHeight - 165)}px`;
      $('ctx').classList.add('show');
    };

    const handle = document.createElement('span');
    handle.className = 'drag-handle';
    handle.textContent = '⋮⋮';

    const info = document.createElement('div');
    info.className = 'info';
    info.onclick = () => loadScriptToEditor(s);

    const sname = document.createElement('div');
    sname.className = 'sname';
    const titleText = document.createElement('span');
    titleText.textContent = s.name || t().noName;
    const runTag = document.createElement('span');
    runTag.className = 'run-tag';
    runTag.textContent = (s.runAt || 'document_idle').replace('document_', '');
    sname.append(titleText, runTag);

    const smatch = document.createElement('div');
    smatch.className = 'smatch';
    smatch.textContent = s.match;
    info.append(sname, smatch);

    const ctrls = document.createElement('div');
    ctrls.className = 'ctrls';

    // Анимированный тумблер Вкл/Выкл
    const swLabel = document.createElement('label');
    swLabel.className = 'switch';
    const swInput = document.createElement('input');
    swInput.type = 'checkbox';
    swInput.checked = Boolean(s.enabled);
    const swSlider = document.createElement('span');
    swSlider.className = 'slider';
    swLabel.append(swInput, swSlider);

    swInput.onchange = async () => {
      const { scripts: all = [] } = await chrome.storage.local.get('scripts');
      const target = all.find((x) => x.id === s.id);
      if (!target) return;
      target.enabled = swInput.checked;
      await chrome.storage.local.set({ scripts: all });
      renderScripts();

      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab || !tab.id || !isUrlMatch(target.match, tab.url)) return;

      if (target.enabled) {
        runCodeOnActiveTab(target.code);
      } else {
        try {
          const [{ result: cleaned }] = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            world: 'MAIN',
            func: (id, name) => {
              if (!window.__mmCleanup) return false;
              let done = false;
              if (typeof window.__mmCleanup[id] === 'function') {
                window.__mmCleanup[id]();
                done = true;
              }
              if (name && typeof window.__mmCleanup[name] === 'function') {
                window.__mmCleanup[name]();
                done = true;
              }
              return done;
            },
args: [target.id, target.name]
});
if (!cleaned && $('autoReload').checked) setTimeout(() => chrome.tabs.reload(tab.id), 150);
} catch {
if ($('autoReload').checked) setTimeout(() => chrome.tabs.reload(tab.id), 150);
}
}
};
    const delBtn = document.createElement('button');
    delBtn.className = 'btn ico del-ico';
    delBtn.textContent = '✕';
    delBtn.onclick = async () => {
      lastDeletedScript = s;
      $('undoDelBtn').style.display = 'inline-flex';
      if (editId === s.id) resetForm();
      const { scripts: all = [] } = await chrome.storage.local.get('scripts');
      await chrome.storage.local.set({ scripts: all.filter((x) => x.id !== s.id) });
      renderScripts();
    };
ctrls.append(swLabel, delBtn);
el.append(handle, info, ctrls);
list.appendChild(el);
});
}
// Сохранение скрипта
$('save').onclick = async () => {
const name = $('name').value.trim();
const match = $('match').value.trim();
const runAt = $('runAtSel').value;
const code = $('code').value;
  if (!match || !code) return toast('⚠');
  const masks = match.split(',').map((m) => m.trim()).filter(Boolean);
  const valid = masks.every(
    (p) => p === '<all_urls>' || /^(\*|http|https):\/\/(\*|\*\.[^/*]+|[^/*]+)\/.*$/.test(p)
  );
  if (!masks.length || !valid) return toast('⚠ URL');
  const { scripts = [] } = await chrome.storage.local.get('scripts');
if (editId !== null) {
const target = scripts.find((x) => x.id === editId);
if (target) Object.assign(target, { name, match, runAt, code });
} else {
scripts.push({ id: Date.now(), name, match, runAt, code, enabled: true });
}
await chrome.storage.local.set({ scripts });
resetForm();
renderScripts();
toast('✓');
if ($('autoReload').checked) {
const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
if (tab && tab.id) setTimeout(() => chrome.tabs.reload(tab.id), 150);
}
};
// Инициализация
(async () => {
const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
if (tab && tab.url) currentTabUrl = tab.url;
const { uiSettings = {}, autoReloadPref = false } = await chrome.storage.local.get(['uiSettings', 'autoReloadPref']);
$('autoReload').checked = Boolean(autoReloadPref);
$('langSel').value = uiSettings.lang || 'auto';
$('themeSel').value = uiSettings.theme || 'dark';
$('widthInp').value = Math.max(620, uiSettings.width || 750);
$('fontSizeInp').value = uiSettings.fontSize || 12;
$('tabSizeSel').value = uiSettings.tabSize || 2;
$('wordWrapChk').checked = uiSettings.wordWrap !== false;
$('autoCloseChk').checked = uiSettings.autoClose !== false;
$('cssInp').value = uiSettings.customCss || '';
$('worldSel').value = uiSettings.defaultWorld || 'MAIN';
$('importModeSel').value = uiSettings.importMode || 'merge';
$('hideBadgeChk').checked = Boolean(uiSettings.hideBadge);
$('browserMenuChk').checked = Boolean(uiSettings.browserMenu);
$('syncChk').checked = Boolean(uiSettings.useSync);
$('blacklistInp').value = uiSettings.blacklist || '';
window.mmApplyLang($('langSel').value);
applyVisualSettings(collectUiForm());
await updatePauseBtn();
renderScripts();
})();