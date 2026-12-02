<div align="center">
  <img src="./icon128.png" alt="VOLUME.CTRL Logo" width="76" height="76" />
  <h1>VOLUME.CTRL</h1>
  <p><strong>Minimalist per-tab volume controller & 200% audio booster for Chromium browsers.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Manifest-V3-000000?style=flat-square&logo=googlechrome&logoColor=white" alt="Manifest V3" />
    <img src="https://img.shields.io/badge/Idle_RAM-0_MB-000000?style=flat-square" alt="0 MB Idle RAM" />
    <img src="https://img.shields.io/badge/Boost-Up_to_200%25-000000?style=flat-square" alt="200% Boost" />
    <img src="https://img.shields.io/github/license/sologubleo6-pixel/tab-volume-control?style=flat-square&color=000000" alt="MIT License" />
  </p>
  <p>
    <a href="#english">English</a> •
    <a href="#русский">Русский</a> •
    <a href="https://github.com/sologubleo6-pixel/tab-volume-control/releases/latest">Download Latest Release</a>
  </p>
  <br />
  <img src="./preview.png" alt="VOLUME.CTRL Interface Preview" width="100%" />
</div>

---

## English

A lightweight, brutalist Chrome extension (Manifest V3) for individual tab volume control and distortion-free audio amplification up to **200%** with zero persistent background overhead.

### Features
* **Per-Tab Volume & Boost (`0% – 200%`)** — Independent volume control via Web Audio API (`GainNode`) with smooth ramping to prevent audio clicks.
* **Brickwall Anti-Clipping Limiter** — Built-in `DynamicsCompressorNode` (`-1 dBFS` threshold, `20:1` ratio) keeps boosted quiet streams clean without harsh peak clipping.
* **True 0 MB Idle RAM Footprint** — No background Service Worker running 24/7. The UI unloads on close, and the `offscreen` audio document calls `window.close()` automatically when the last captured tab closes.
* **100% Local & Private** — No `<all_urls>` host permissions, no content script injection, no analytics, and zero network requests.
* **Chromium Compatibility** — Works on Google Chrome, Microsoft Edge, Brave, Opera, Vivaldi, and Yandex Browser.

### Controls
* **Mute / Unmute** — Click the `[ 🔊 100% ]` button to toggle mute while remembering your previous volume.
* **Jump to Tab** — Click any background tab title (`↗`) to switch directly to it.
* **Fine Adjust** — Scroll the mouse wheel over any card (`±5%`).
* **Reset to 100%** — Double-click the slider to snap back to the center calibration mark.

### Installation
1. Download the latest `.zip` archive from **[Releases](https://github.com/sologubleo6-pixel/tab-volume-control/releases/latest)** and extract it to a permanent folder.
2. Open `chrome://extensions/` in your browser.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder.
5. Pin **VOLUME.CTRL** to your browser toolbar.

---

## Русский

Минималистичное расширение для браузеров на базе Chromium (Manifest V3) для индивидуальной регулировки громкости каждой вкладки и усиления тихого звука до **200%** без фоновой нагрузки на систему.

### Особенности
* **Громкость и усиление (`0% – 200%`)** — независимая настройка звука через Web Audio API (`GainNode`) с плавным изменением уровня без щелчков.
* **Защитный лимитер от хрипа** — встроенный `DynamicsCompressorNode` (порог `-1 dBFS`, `ratio 20:1`) подрезает перегруженные пики при разгоне тихих видео до 200%.
* **Честный 0 МБ в простое** — в расширении нет фонового Service Worker. Интерфейс выгружается сразу после закрытия окна, а `offscreen`-документ автоматически закрывается через `window.close()`, когда закрыта последняя аудиовкладка.
* **Полная приватность** — без доступа к содержимому сайтов (`<all_urls>`), инъекций в страницы, аналитики и сетевых запросов.
* **Совместимость** — работает в Google Chrome, Microsoft Edge, Brave, Opera, Vivaldi и Яндекс Браузере.

### Управление
* **Mute / Unmute** — клик по кнопке `[ 🔊 100% ]` выключает и возвращает звук с запоминанием прошлого уровня.
* **Переход на вкладку** — клик по названию фоновой вкладки со стрелкой `↗` сразу переключает на неё.
* **Колесико мыши** — прокрутка над карточкой меняет громкость с шагом `±5%`.
* **Сброс на 100%** — двойной клик по ползунку возвращает громкость к центральной калибровочной риске.

### Установка
1. Скачайте свежий `.zip`-архив из раздела **[Releases](https://github.com/sologubleo6-pixel/tab-volume-control/releases/latest)** и распакуйте его в любую папку.
2. Откройте в браузере страницу `chrome://extensions/`.
3. В правом верхнем углу включите **Режим разработчика** (*Developer mode*).
4. Нажмите **Загрузить распакованное расширение** (*Load unpacked*) и выберите распакованную папку.
5. Закрепите иконку **VOLUME.CTRL** на панели расширений.
