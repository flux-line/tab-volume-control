const ICON_SOUND = `
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 4.2H3.4L6.5 1.5V10.5L3.4 7.8H1V4.2Z" fill="currentColor"/>
    <path d="M8.5 3.8C9.3 4.5 9.7 5.2 9.7 6C9.7 6.8 9.3 7.5 8.5 8.2" stroke="currentColor" stroke-width="1.3"/>
  </svg>
`;

const ICON_MUTED = `
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 4.2H3.4L6.5 1.5V10.5L3.4 7.8H1V4.2Z" fill="currentColor" opacity="0.45"/>
    <path d="M8.2 4.2L11.2 7.8M11.2 4.2L8.2 7.8" stroke="currentColor" stroke-width="1.3"/>
  </svg>
`;

const ICON_JUMP = `
  <svg class="jump-icon" width="11" height="11" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.5 2.5H9.5V8.5M9.2 2.8L2.5 9.5" stroke="currentColor" stroke-width="1.3"/>
  </svg>
`;

document.addEventListener('DOMContentLoaded', async () => {
  await ensureOffscreen();

  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const capturedState = await chrome.runtime.sendMessage({ target: 'offscreen', type: 'GET_STATE' }) || {};

  if (activeTab && activeTab.id && activeTab.url && !activeTab.url.startsWith('chrome://') && !activeTab.url.startsWith('edge://')) {
    if (capturedState[activeTab.id] === undefined) {
      try {
        const streamId = await chrome.tabCapture.getMediaStreamId({ targetTabId: activeTab.id });
        const res = await chrome.runtime.sendMessage({
          target: 'offscreen',
          type: 'START_CAPTURE',
          tabId: activeTab.id,
          streamId
        });
        if (res && res.success) {
          capturedState[activeTab.id] = 1.0;
        }
      } catch (e) {
        console.warn('Не удалось захватить активную вкладку:', e);
      }
    }
  }

  if (Object.keys(capturedState).length === 0) {
    await chrome.runtime.sendMessage({ target: 'offscreen', type: 'CLOSE_IF_IDLE' }).catch(() => {});
  }

  const allTabs = await chrome.tabs.query({});
  const listEl = document.getElementById('tabs-list');
  const footerEl = document.getElementById('footer-keys');

  const targetTabs = allTabs.filter(tab =>
    capturedState[tab.id] !== undefined || tab.audible
  );

  if (targetTabs.length === 0) {
    listEl.innerHTML = '<div class="empty">// NO ACTIVE AUDIO TABS FOUND<br>ОТКРОЙТЕ ВКЛАДКУ С АУДИО/ВИДЕО И НАЖМИТЕ НА ИКОНКУ</div>';
    return;
  }

  footerEl.style.display = 'block';

  for (const tab of targetTabs) {
    const isCaptured = capturedState[tab.id] !== undefined;
    const currentVol = isCaptured ? capturedState[tab.id] : 1.0;

    const item = document.createElement('div');
    item.className = 'tab-item';

    const header = document.createElement('div');
    header.className = 'tab-header';

    // Кликабельная область названия + стрелка перехода на фоновую вкладку
    const tabLink = document.createElement('div');
    tabLink.className = 'tab-link';
    tabLink.title = tab.active ? tab.title : `Перейти на вкладку: ${tab.title}`;

    const title = document.createElement('div');
    title.className = 'tab-title';
    title.textContent = (tab.title || 'UNTITLED').toUpperCase();
    tabLink.appendChild(title);

    if (!tab.active) {
      tabLink.insertAdjacentHTML('beforeend', ICON_JUMP);
    }

    tabLink.addEventListener('click', async () => {
      await chrome.tabs.update(tab.id, { active: true });
      await chrome.windows.update(tab.windowId, { focused: true });
    });

    // Кнопка Mute / Unmute с иконкой динамика и процентами
    const muteBtn = document.createElement('button');
    muteBtn.type = 'button';
    muteBtn.className = 'mute-btn';
    muteBtn.disabled = !isCaptured;
    muteBtn.title = isCaptured ? 'Mute / Unmute' : 'Сначала активируйте вкладку';

    const iconSlot = document.createElement('span');
    iconSlot.style.display = 'inline-flex';
    const valText = document.createElement('span');

    muteBtn.appendChild(iconSlot);
    muteBtn.appendChild(valText);

    header.appendChild(tabLink);
    header.appendChild(muteBtn);

    const sliderContainer = document.createElement('div');
    sliderContainer.className = 'slider-container';

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '2';
    slider.step = '0.05';
    slider.value = currentVol;
    slider.disabled = !isCaptured;

    const syncUI = (vol) => {
      slider.value = vol;
      valText.textContent = `${Math.round(vol * 100)}%`;
      const isMuted = vol === 0;
      muteBtn.classList.toggle('muted', isMuted);
      iconSlot.innerHTML = isMuted ? ICON_MUTED : ICON_SOUND;
      const pct = (vol / 2) * 100;
      slider.style.background = `linear-gradient(to right, #d4d4d8 0%, #d4d4d8 ${pct}%, #27272a ${pct}%, #27272a 100%)`;
    };

    syncUI(currentVol);

    if (isCaptured) {
      slider.addEventListener('input', async (e) => {
        const vol = parseFloat(e.target.value);
        syncUI(vol);
        await chrome.runtime.sendMessage({
          target: 'offscreen',
          type: 'SET_VOLUME',
          tabId: tab.id,
          volume: vol
        });
      });

      slider.addEventListener('dblclick', async () => {
        syncUI(1.0);
        await chrome.runtime.sendMessage({
          target: 'offscreen',
          type: 'SET_VOLUME',
          tabId: tab.id,
          volume: 1.0
        });
      });

      muteBtn.addEventListener('click', async () => {
        const res = await chrome.runtime.sendMessage({
          target: 'offscreen',
          type: 'TOGGLE_MUTE',
          tabId: tab.id
        });
        if (res && res.success) {
          syncUI(res.volume);
        }
      });

      item.addEventListener('wheel', async (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.05 : -0.05;
        const nextVol = Math.round(Math.min(2, Math.max(0, parseFloat(slider.value) + delta)) * 100) / 100;
        syncUI(nextVol);
        await chrome.runtime.sendMessage({
          target: 'offscreen',
          type: 'SET_VOLUME',
          tabId: tab.id,
          volume: nextVol
        });
      }, { passive: false });
    }

    sliderContainer.appendChild(slider);
    item.appendChild(header);
    item.appendChild(sliderContainer);

    if (!isCaptured) {
      const hint = document.createElement('div');
      hint.className = 'hint';
      hint.textContent = '[ НАЖМИТЕ ↗ И ОТКРОЙТЕ ИКОНКУ ДЛЯ ЗАХВАТА ]';
      item.appendChild(hint);
    }

    listEl.appendChild(item);
  }
});

async function ensureOffscreen() {
  const existingContexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT']
  });
  if (existingContexts.length > 0) return;

  await chrome.offscreen.createDocument({
    url: 'offscreen.html',
    reasons: ['USER_MEDIA'],
    justification: 'Audio volume processing via Web Audio API'
  });
}