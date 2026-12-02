document.addEventListener('DOMContentLoaded', async () => {
  await ensureOffscreen();

  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const capturedState = await chrome.runtime.sendMessage({ target: 'offscreen', type: 'GET_STATE' }) || {};

  if (activeTab && activeTab.id && !activeTab.url.startsWith('chrome://')) {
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

  const allTabs = await chrome.tabs.query({});
  const listEl = document.getElementById('tabs-list');

  const targetTabs = allTabs.filter(tab => 
    capturedState[tab.id] !== undefined || tab.audible
  );

  if (targetTabs.length === 0) {
    listEl.innerHTML = '<div class="empty">// NO ACTIVE AUDIO TABS FOUND<br>ОТКРОЙТЕ ВКЛАДКУ С АУДИО/ВИДЕО И НАЖМИТЕ НА ИКОНКУ</div>';
    return;
  }

  for (const tab of targetTabs) {
    const isCaptured = capturedState[tab.id] !== undefined;
    const currentVol = isCaptured ? capturedState[tab.id] : 1.0;

    const item = document.createElement('div');
    item.className = 'tab-item';

    const header = document.createElement('div');
    header.className = 'tab-header';

    const title = document.createElement('div');
    title.className = 'tab-title';
    title.textContent = (tab.title || 'UNTITLED').toUpperCase();
    title.title = tab.title;

    const valLabel = document.createElement('div');
    valLabel.className = 'vol-value';
    valLabel.textContent = `${Math.round(currentVol * 100)}%`;

    header.appendChild(title);
    header.appendChild(valLabel);

    const sliderContainer = document.createElement('div');
    sliderContainer.className = 'slider-container';

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '2';
    slider.step = '0.05';
    slider.value = currentVol;
    slider.disabled = !isCaptured;

    slider.addEventListener('input', async (e) => {
      const vol = parseFloat(e.target.value);
      valLabel.textContent = `${Math.round(vol * 100)}%`;
      await chrome.runtime.sendMessage({
        target: 'offscreen',
        type: 'SET_VOLUME',
        tabId: tab.id,
        volume: vol
      });
    });

    sliderContainer.appendChild(slider);
    item.appendChild(header);
    item.appendChild(sliderContainer);

    if (!isCaptured) {
      const hint = document.createElement('div');
      hint.className = 'hint';
      hint.textContent = '[ КЛИКНИТЕ НА ВКЛАДКУ ДЛЯ АКТИВАЦИИ ]';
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