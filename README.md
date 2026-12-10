# 🐵 MiniMonkey v4.0

[🇬🇧 English](#english) | [🇷🇺 Русский](#русский)

---

<a name="english"></a>
## 🇬🇧 English

A lightweight, fast, and modern custom JavaScript userscript manager for Chromium-based browsers (Google Chrome, Microsoft Edge, Yandex Browser, Brave) built on **Manifest V3**.

### ✨ Key Features
* **Split-pane UI:** code editor with line numbers on the left and installed scripts list on the right.
* **Instant Execution (`▶ Run`):** run JavaScript directly on the active tab without reloading the page (with CSP fallback).
* **Live Cleanup:** supports `window.__mmCleanup` hooks to remove injected UI elements immediately when toggling a script off.
* **Flexible Execution Control:** choose `runAt` timing (`document_start`, `document_end`, `document_idle`), comma-separated URL match patterns, and a global domain blacklist.
* **Smart Code Editor:** built-in code templates, auto-closing brackets, code formatting, shortcuts (`Ctrl+S`, `Tab`), and a full-page editor tab mode.
* **Customization & Localization:** 6 UI languages (EN, RU, ES, DE, FR, ZH), dark & light themes, custom extension CSS, and a global pause button.
* **Backup & Cloud Sync:** JSON export/import and optional cross-device synchronization via Google Sync.

### 📥 Manual Installation
1. Go to the **[Releases](../../releases)** section on the right and download **`minimonkey-v4.0.zip`** from the latest release.
2. Extract the archive to a permanent folder on your computer (do not delete this folder after installation).
3. Open your browser's extensions page:
   * Chrome: `chrome://extensions`
   * Edge: `edge://extensions`
   * Yandex Browser: `browser://extensions`
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the extracted folder.
6. *(Important for Chrome)* Click **Details** on the MiniMonkey card and make sure **Allow User Scripts** is enabled.

---

<a name="русский"></a>
## 🇷🇺 Русский

Лёгкий, быстрый и современный менеджер пользовательских JavaScript-скриптов (userscripts) для браузеров на базе Chromium (Google Chrome, Microsoft Edge, Яндекс Браузер, Brave) на стандарте **Manifest V3**.

### ✨ Основные возможности
* **Двухколоночный интерфейс:** редактор кода с нумерацией строк слева и список установленных скриптов справа.
* **Мгновенный запуск (`▶ Запустить`):** выполнение кода на открытой вкладке без перезагрузки страницы (с обходом CSP).
* **Очистка без обновления страницы:** поддержка функции `window.__mmCleanup` при отключении скрипта тумблером.
* **Гибкое управление запуском:** выбор момента срабатывания (`document_start`, `document_end`, `document_idle`), поддержка нескольких масок URL через запятую и глобальный чёрный список доменов.
* **Удобный редактор:** готовые шаблоны кода, автозакрытие скобок, форматирование отступов, горячие клавиши (`Ctrl+S`, `Tab`) и полноэкранный режим в отдельной вкладке.
* **Кастомизация и мультиязычность:** 6 языков интерфейса (RU, EN, ES, DE, FR, ZH), тёмная и светлая темы, пользовательский CSS и глобальная кнопка паузы.
* **Резервное копирование и облако:** экспорт/импорт скриптов в JSON и опциональная синхронизация через Google Sync.

### 📥 Установка (Ручной режим)
1. Перейдите в раздел **[Releases](../../releases)** справа и скачайте архив **`minimonkey-v4.0.zip`** из последнего релиза.
2. Распакуйте архив в любую удобную папку на компьютере (не удаляйте эту папку после установки).
3. Откройте в браузере страницу управления расширениями:
   * Для Chrome: `chrome://extensions`
   * Для Edge: `edge://extensions`
   * Для Яндекс Браузера: `browser://extensions`
4. Включите тумблер **«Режим разработчика»** (Developer mode) в правом верхнем углу.
5. Нажмите кнопку **«Загрузить распакованное расширение»** (Load unpacked) и выберите распакованную папку с файлами.
6. *(Важно для Chrome)* Нажмите **«Сведения»** на карточке MiniMonkey и убедитесь, что включён переключатель **«Разрешить пользовательские скрипты»** (Allow User Scripts).
