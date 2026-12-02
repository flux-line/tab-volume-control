<div align="center">
  <img src="./icon128.png" alt="VOLUME.CTRL Logo" width="84" height="84" />
  <h1>VOLUME.CTRL</h1>
  <p><strong>Minimalist per-tab volume controller & 200% audio booster for Chromium browsers.</strong></p>
  <p>
    <a href="#english">English</a> •
    <a href="#русский">Русский</a> •
    <a href="https://github.com/sologubleo6-pixel/tab-volume-control/releases/latest">Download Latest Release</a>
  </p>
</div>

---

## English

A lightweight, brutalist Chrome extension (Manifest V3) designed for individual tab volume control and audio amplification up to **200%** with zero persistent background overhead.

### Features
* **Per-Tab Volume & Boost (`0% – 200%`)** — Fine-tune quiet streams or balance multiple audio sources independently via the Web Audio API (`GainNode`).
* **Zero Idle RAM Footprint** — No background Service Worker running 24/7. The UI process completely unloads when the popup is closed; audio processing runs only for actively captured tabs.
* **100% Local & Private** — No analytics, no tracking, no external network requests. Everything runs locally in your browser.
* **Browser Compatibility** — Works on Google Chrome, Microsoft Edge, Brave, Opera, Vivaldi, and Yandex Browser.

### Installation
1. Download the latest `.zip` archive from **[Releases](https://github.com/sologubleo6-pixel/tab-volume-control/releases/latest)** and extract it to a permanent folder.
2. Open `chrome://extensions/` in your browser.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder.
5. Pin **VOLUME.CTRL** to your browser toolbar.

### Usage
1. Switch to the tab playing audio or video.
2. Click the **VOLUME.CTRL** icon in the toolbar to capture the tab's audio stream (required by Chrome's security model).
3. Adjust the slider from `0%` to `200%`. Captured tabs remain listed and controllable from any tab until closed.

---

## Русский

Минималистичное расширение для браузеров на базе Chromium (Manifest V3) для индивидуальной регулировки громкости каждой вкладки и усиления тихого звука до **200%** без фоновой нагрузки на систему.

### Особенности
* **Громкость и усиление для каждой вкладки (`0% – 200%`)** — независимая настройка звука и разгон тихих видео через Web Audio API (`GainNode`).
* **Нулевой расход оперативной памяти в простое** — в расширении нет фонового Service Worker, висящего в памяти 24/7. Интерфейс полностью выгружается при закрытии окна, а аудиодвижок работает только для захваченных вкладок.
* **Полная приватность** — никакой телеметрии, аналитики и сетевых запросов. Весь звук обрабатывается строго локально.
* **Совместимость** — работает в Google Chrome, Microsoft Edge, Brave, Opera, Vivaldi и Яндекс Браузере.

### Установка
1. Скачайте свежий `.zip`-архив из раздела **[Releases](https://github.com/sologubleo6-pixel/tab-volume-control/releases/latest)** и распакуйте его в любую папку.
2. Откройте в браузере страницу `chrome://extensions/`.
3. В правом верхнем углу включите **Режим разработчика** (*Developer mode*).
4. Нажмите **Загрузить распакованное расширение** (*Load unpacked*) и выберите распакованную папку.
5. Закрепите иконку **VOLUME.CTRL** на панели расширений.

### Использование
1. Перейдите на вкладку, где играет звук или видео.
2. Нажмите на иконку **VOLUME.CTRL** на панели браузера, чтобы активировать захват аудиопотока (ограничение безопасности Chrome).
3. Выставьте нужную громкость от `0%` до `200%`. Захваченные вкладки остаются в общем списке и доступны для регулировки с любой другой вкладки.
