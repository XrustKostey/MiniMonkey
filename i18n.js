const DEMO_MASK = ['*', '://*.', 'example.com*'].join('');

window.MM_I18N = {
  ru: {
    tabScripts: 'Скрипты', tabSettings: 'Настройки', pause: '⏸ Пауза', resume: '▶ Возобновить',
    phName: 'Название скрипта', tplTitle: '+ Шаблон', tplWait: 'Ждать элемент', tplHide: 'Скрыть блок',
    tplCss: 'Свои стили CSS', phMatch: `Маски URL (${DEMO_MASK})`, btnSite: 'Сайт',
    runIdle: 'После загрузки', runStart: 'Сразу (start)', runEnd: 'DOM готов (end)',
    phCode: '// Ваш JavaScript код... (Ctrl+S)', btnFormat: '✨ Формат',
    chkReload: 'Обновить вкладку после сохранения', btnUndo: '↩ Вернуть удалённый',
    btnSave: 'Сохранить', btnUpdate: 'Обновить', btnRun: '▶ Запустить', btnCancel: 'Отмена',
    listTitle: 'Установленные скрипты', phSearch: '🔍 Поиск по названию или URL...',
    secLook: 'Внешний вид и язык', lblLang: 'Язык / Language', lblTheme: 'Тема',
    optDark: 'Тёмная', optLight: 'Светлая', lblWidth: 'Ширина (px)', lblFont: 'Шрифт кода (px)',
    lblTab: 'Отступ Tab', chkWrap: 'Перенос строк', chkBrackets: 'Автоскобки',
    secCss: 'Пользовательский CSS плагина', secBehavior: 'Поведение и безопасность',
    lblWorld: 'Контекст (World)', lblImportMode: 'Режим импорта', optMerge: 'Объединять',
    optReplace: 'Заменять', chkBadge: 'Скрыть счётчик на иконке', chkMenu: 'Пункт в меню ПКМ браузера',
    chkSync: 'Синхронизация (Google Sync)', lblBlacklist: 'Чёрный список доменов (через запятую)',
    secData: 'Данные и резервная копия', btnExport: '⬇ Экспорт', btnImport: '⬆ Импорт',
    btnClearAll: '🗑 Удалить все скрипты', btnConfirmClear: '⚠ Точно удалить всё?',
    btnSaveSettings: 'Сохранить все настройки', ctxRun: '⚡ Запустить сейчас',
    ctxEdit: '✎ Редактировать', ctxDup: '⧉ Дублировать', ctxCopy: '📋 Копировать код', ctxDel: '✕ Удалить',
    on: 'Вкл', off: 'Выкл', noName: 'Без названия',
    statsFmt: (l, c) => `Строк: ${l} | Символов: ${c}`,
    memFmt: (t, a, kb) => `Всего: ${t} | Активно: ${a} | Память: ${kb} КБ`
  },
  en: {
    tabScripts: 'Scripts', tabSettings: 'Settings', pause: '⏸ Pause', resume: '▶ Resume',
    phName: 'Script name', tplTitle: '+ Template', tplWait: 'Wait for element', tplHide: 'Hide block',
    tplCss: 'Custom CSS', phMatch: `URL patterns (${DEMO_MASK})`, btnSite: 'Site',
    runIdle: 'Document idle', runStart: 'Document start', runEnd: 'Document end',
    phCode: '// Your JavaScript code... (Ctrl+S)', btnFormat: '✨ Format',
    chkReload: 'Reload tab after saving', btnUndo: '↩ Undo delete',
    btnSave: 'Save', btnUpdate: 'Update script', btnRun: '▶ Run', btnCancel: 'Cancel',
    listTitle: 'Installed scripts', phSearch: '🔍 Search by name or URL...',
    secLook: 'Appearance & Language', lblLang: 'Language', lblTheme: 'Theme',
    optDark: 'Dark', optLight: 'Light', lblWidth: 'Width (px)', lblFont: 'Code font (px)',
    lblTab: 'Tab size', chkWrap: 'Word wrap', chkBrackets: 'Auto brackets',
    secCss: 'Custom extension CSS', secBehavior: 'Behavior & Security',
    lblWorld: 'Context (World)', lblImportMode: 'Import mode', optMerge: 'Merge',
    optReplace: 'Replace', chkBadge: 'Hide icon badge', chkMenu: 'Browser context menu item',
    chkSync: 'Sync (Google Sync)', lblBlacklist: 'Domain blacklist (comma-separated)',
    secData: 'Data & Backup', btnExport: '⬇ Export', btnImport: '⬆ Import',
    btnClearAll: '🗑 Delete all scripts', btnConfirmClear: '⚠ Confirm delete all?',
    btnSaveSettings: 'Save all settings', ctxRun: '⚡ Run now',
    ctxEdit: '✎ Edit', ctxDup: '⧉ Duplicate', ctxCopy: '📋 Copy code', ctxDel: '✕ Delete',
    on: 'On', off: 'Off', noName: 'Untitled',
    statsFmt: (l, c) => `Lines: ${l} | Chars: ${c}`,
    memFmt: (t, a, kb) => `Total: ${t} | Active: ${a} | Size: ${kb} KB`
  },
  es: {
    tabScripts: 'Scripts', tabSettings: 'Ajustes', pause: '⏸ Pausa', resume: '▶ Reanudar',
    phName: 'Nombre del script', tplTitle: '+ Plantilla', tplWait: 'Esperar elemento', tplHide: 'Ocultar bloque',
    tplCss: 'CSS propio', phMatch: `Patrones URL (${DEMO_MASK})`, btnSite: 'Sitio',
    runIdle: 'Al terminar carga', runStart: 'Al inicio (start)', runEnd: 'DOM listo (end)',
    phCode: '// Tu código JavaScript... (Ctrl+S)', btnFormat: '✨ Formato',
    chkReload: 'Recargar pestaña al guardar', btnUndo: '↩ Deshacer borrado',
    btnSave: 'Guardar', btnUpdate: 'Guardar cambios', btnRun: '▶ Ejecutar', btnCancel: 'Cancelar',
    listTitle: 'Scripts instalados', phSearch: '🔍 Buscar por nombre o URL...',
    secLook: 'Apariencia e idioma', lblLang: 'Idioma', lblTheme: 'Tema',
    optDark: 'Oscuro', optLight: 'Claro', lblWidth: 'Ancho (px)', lblFont: 'Fuente código (px)',
    lblTab: 'Sangría Tab', chkWrap: 'Ajuste de línea', chkBrackets: 'Autocierre',
    secCss: 'CSS personalizado', secBehavior: 'Comportamiento y seguridad',
    lblWorld: 'Contexto (World)', lblImportMode: 'Modo importación', optMerge: 'Combinar',
    optReplace: 'Reemplazar', chkBadge: 'Ocultar contador', chkMenu: 'Menú contextual del navegador',
    chkSync: 'Sincronización (Google Sync)', lblBlacklist: 'Lista negra de dominios',
    secData: 'Datos y respaldo', btnExport: '⬇ Exportar', btnImport: '⬆ Importar',
    btnClearAll: '🗑 Borrar todos', btnConfirmClear: '⚠ ¿Seguro borrar todo?',
    btnSaveSettings: 'Guardar ajustes', ctxRun: '⚡ Ejecutar ahora',
    ctxEdit: '✎ Editar', ctxDup: '⧉ Duplicar', ctxCopy: '📋 Copiar código', ctxDel: '✕ Eliminar',
    on: 'On', off: 'Off', noName: 'Sin nombre',
    statsFmt: (l, c) => `Líneas: ${l} | Caracteres: ${c}`,
    memFmt: (t, a, kb) => `Total: ${t} | Activos: ${a} | Uso: ${kb} KB`
  },
  de: {
    tabScripts: 'Skripte', tabSettings: 'Einstellungen', pause: '⏸ Pause', resume: '▶ Fortsetzen',
    phName: 'Skriptname', tplTitle: '+ Vorlage', tplWait: 'Auf Element warten', tplHide: 'Block ausblenden',
    tplCss: 'Eigenes CSS', phMatch: `URL-Muster (${DEMO_MASK})`, btnSite: 'Seite',
    runIdle: 'Nach dem Laden', runStart: 'Sofort (start)', runEnd: 'DOM bereit (end)',
    phCode: '// Dein JavaScript-Code... (Ctrl+S)', btnFormat: '✨ Format',
    chkReload: 'Tab nach Speichern neu laden', btnUndo: '↩ Löschen rückgängig',
    btnSave: 'Speichern', btnUpdate: 'Änderungen speichern', btnRun: '▶ Starten', btnCancel: 'Abbrechen',
    listTitle: 'Installierte Skripte', phSearch: '🔍 Nach Name oder URL suchen...',
    secLook: 'Aussehen & Sprache', lblLang: 'Sprache', lblTheme: 'Design',
    optDark: 'Dunkel', optLight: 'Hell', lblWidth: 'Breite (px)', lblFont: 'Schriftgröße (px)',
    lblTab: 'Tab-Einzug', chkWrap: 'Zeilenumbruch', chkBrackets: 'Auto-Klammern',
    secCss: 'Benutzerdefiniertes CSS', secBehavior: 'Verhalten & Sicherheit',
    lblWorld: 'Kontext (World)', lblImportMode: 'Importmodus', optMerge: 'Zusammenführen',
    optReplace: 'Ersetzen', chkBadge: 'Icon-Zähler ausblenden', chkMenu: 'Browser-Kontextmenü',
    chkSync: 'Synchronisierung (Google Sync)', lblBlacklist: 'Domain-Sperrliste',
    secData: 'Daten & Backup', btnExport: '⬇ Export', btnImport: '⬆ Import',
    btnClearAll: '🗑 Alle löschen', btnConfirmClear: '⚠ Wirklich alles löschen?',
    btnSaveSettings: 'Einstellungen speichern', ctxRun: '⚡ Jetzt ausführen',
    ctxEdit: '✎ Bearbeiten', ctxDup: '⧉ Duplizieren', ctxCopy: '📋 Code kopieren', ctxDel: '✕ Löschen',
    on: 'Ein', off: 'Aus', noName: 'Unbenannt',
    statsFmt: (l, c) => `Zeilen: ${l} | Zeichen: ${c}`,
    memFmt: (t, a, kb) => `Gesamt: ${t} | Aktiv: ${a} | Speicher: ${kb} KB`
  },
  fr: {
    tabScripts: 'Scripts', tabSettings: 'Paramètres', pause: '⏸ Pause', resume: '▶ Reprendre',
    phName: 'Nom du script', tplTitle: '+ Modèle', tplWait: 'Attendre élément', tplHide: 'Masquer bloc',
    tplCss: 'CSS personnalisé', phMatch: `Motifs URL (${DEMO_MASK})`, btnSite: 'Site',
    runIdle: 'Après chargement', runStart: 'Au début (start)', runEnd: 'DOM prêt (end)',
    phCode: '// Votre code JavaScript... (Ctrl+S)', btnFormat: '✨ Formater',
    chkReload: 'Actualiser l’onglet après sauvegarde', btnUndo: '↩ Annuler suppression',
    btnSave: 'Enregistrer', btnUpdate: 'Mettre à jour', btnRun: '▶ Exécuter', btnCancel: 'Annuler',
    listTitle: 'Scripts installés', phSearch: '🔍 Rechercher par nom ou URL...',
    secLook: 'Apparence et langue', lblLang: 'Langue', lblTheme: 'Thème',
    optDark: 'Sombre', optLight: 'Clair', lblWidth: 'Largeur (px)', lblFont: 'Police code (px)',
    lblTab: 'Tabulation', chkWrap: 'Retour à la ligne', chkBrackets: 'Auto-parenthèses',
    secCss: 'CSS personnalisé', secBehavior: 'Comportement et sécurité',
    lblWorld: 'Contexte (World)', lblImportMode: 'Mode d’import', optMerge: 'Fusionner',
    optReplace: 'Remplacer', chkBadge: 'Masquer le badge', chkMenu: 'Menu contextuel navigateur',
    chkSync: 'Synchronisation (Google Sync)', lblBlacklist: 'Liste noire de domaines',
    secData: 'Données et sauvegarde', btnExport: '⬇ Exporter', btnImport: '⬆ Importer',
    btnClearAll: '🗑 Tout supprimer', btnConfirmClear: '⚠ Confirmer suppression ?',
    btnSaveSettings: 'Enregistrer paramètres', ctxRun: '⚡ Exécuter maintenant',
    ctxEdit: '✎ Modifier', ctxDup: '⧉ Dupliquer', ctxCopy: '📋 Copier le code', ctxDel: '✕ Supprimer',
    on: 'Oui', off: 'Non', noName: 'Sans titre',
    statsFmt: (l, c) => `Lignes : ${l} | Caractères : ${c}`,
    memFmt: (t, a, kb) => `Total : ${t} | Actifs : ${a} | Taille : ${kb} Ko`
  },
  zh: {
    tabScripts: '脚本', tabSettings: '设置', pause: '⏸ 暂停', resume: '▶ 恢复',
    phName: '脚本名称', tplTitle: '+ 模板', tplWait: '等待元素', tplHide: '隐藏元素',
    tplCss: '自定义 CSS', phMatch: `网址匹配 (${DEMO_MASK})`, btnSite: '当前网站',
    runIdle: '页面加载后', runStart: '立即运行 (start)', runEnd: 'DOM就绪 (end)',
    phCode: '// 在此输入 JavaScript 代码... (Ctrl+S)', btnFormat: '✨ 格式化',
    chkReload: '保存后刷新当前标签页', btnUndo: '↩ 撤销删除',
    btnSave: '保存', btnUpdate: '保存修改', btnRun: '▶ 立即运行', btnCancel: '取消',
    listTitle: '已安装脚本', phSearch: '🔍 搜索名称或网址...',
    secLook: '外观与语言', lblLang: '语言 / Language', lblTheme: '主题',
    optDark: '深色', optLight: '浅色', lblWidth: '窗口宽度 (px)', lblFont: '代码字号 (px)',
    lblTab: '缩进空格', chkWrap: '自动换行', chkBrackets: '自动补全括号',
    secCss: '扩展自定义 CSS', secBehavior: '行为与安全',
    lblWorld: '运行环境 (World)', lblImportMode: '导入模式', optMerge: '合并',
    optReplace: '替换', chkBadge: '隐藏图标计数', chkMenu: '添加到浏览器右键菜单',
    chkSync: '云端同步 (Google Sync)', lblBlacklist: '域名黑名单（逗号分隔）',
    secData: '数据与备份', btnExport: '⬇ 导出 JSON', btnImport: '⬆ 导入 JSON',
    btnClearAll: '🗑 删除所有脚本', btnConfirmClear: '⚠ 确认全部删除？',
    btnSaveSettings: '保存所有设置', ctxRun: '⚡ 立即运行',
    ctxEdit: '✎ 编辑', ctxDup: '⧉ 复制脚本', ctxCopy: '📋 复制代码', ctxDel: '✕ 删除',
    on: '开', off: '关', noName: '未命名',
    statsFmt: (l, c) => `行数: ${l} | 字符: ${c}`,
    memFmt: (t, a, kb) => `总计: ${t} | 启用: ${a} | 占用: ${kb} KB`
  }
};

window.mmResolveLang = (setting) => {
  if (setting && setting !== 'auto' && window.MM_I18N[setting]) return setting;
  const nav = (chrome.i18n?.getUILanguage?.() || navigator.language || 'en').slice(0, 2).toLowerCase();
  return window.MM_I18N[nav] ? nav : 'en';
};

window.mmApplyLang = (setting) => {
  const lang = window.mmResolveLang(setting);
  window.mmCurrentLang = lang;
  const dict = window.MM_I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const key = el.dataset.i18nPh;
    if (dict[key]) el.placeholder = dict[key];
  });
  return dict;
};
