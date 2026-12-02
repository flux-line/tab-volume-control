const audioTabs = new Map();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.target !== 'offscreen') return;

  if (message.type === 'START_CAPTURE') {
    startCapture(message.tabId, message.streamId)
      .then(() => sendResponse({ success: true }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true; // Указываем, что ответ придет асинхронно
  }

  if (message.type === 'SET_VOLUME') {
    const tabData = audioTabs.get(message.tabId);
    if (tabData) {
      tabData.gainNode.gain.value = message.volume;
      tabData.volume = message.volume;
    }
    sendResponse({ success: true });
  }

  if (message.type === 'GET_STATE') {
    const state = {};
    for (const [id, data] of audioTabs.entries()) {
      state[id] = data.volume;
    }
    sendResponse(state);
  }
});

async function startCapture(tabId, streamId) {
  if (audioTabs.has(tabId)) return;

  const media = await navigator.mediaDevices.getUserMedia({
    audio: {
      mandatory: {
        chromeMediaSource: 'tab',
        chromeMediaSourceId: streamId
      }
    },
    video: false
  });

  const audioCtx = new AudioContext();
  const source = audioCtx.createMediaStreamSource(media);
  const gainNode = audioCtx.createGain();
  
  gainNode.gain.value = 1.0; // 100% по умолчанию
  source.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  // Очищаем ресурсы, если вкладка закрылась или поток оборвался
  media.getAudioTracks()[0].onended = () => {
    audioCtx.close();
    audioTabs.delete(tabId);
  };

  audioTabs.set(tabId, { audioCtx, gainNode, media, volume: 1.0 });
}