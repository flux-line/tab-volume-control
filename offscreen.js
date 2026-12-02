const audioTabs = new Map();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.target !== 'offscreen') return;

  if (message.type === 'START_CAPTURE') {
    startCapture(message.tabId, message.streamId)
      .then(() => sendResponse({ success: true }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (message.type === 'SET_VOLUME') {
    const tabData = audioTabs.get(message.tabId);
    if (tabData) {
      const vol = Math.min(2, Math.max(0, message.volume));
      tabData.gainNode.gain.setTargetAtTime(vol, tabData.audioCtx.currentTime, 0.015);
      tabData.volume = vol;
      if (vol > 0) {
        tabData.prevVolume = vol;
      }
    }
    sendResponse({ success: true });
  }

  if (message.type === 'TOGGLE_MUTE') {
    const tabData = audioTabs.get(message.tabId);
    if (!tabData) {
      sendResponse({ success: false });
      return;
    }
    const nextVol = tabData.volume > 0
      ? 0
      : (tabData.prevVolume > 0 ? tabData.prevVolume : 1.0);

    if (tabData.volume > 0) {
      tabData.prevVolume = tabData.volume;
    }
    tabData.volume = nextVol;
    tabData.gainNode.gain.setTargetAtTime(nextVol, tabData.audioCtx.currentTime, 0.015);
    sendResponse({ success: true, volume: nextVol });
  }

  if (message.type === 'GET_STATE') {
    const state = {};
    for (const [id, data] of audioTabs.entries()) {
      state[id] = data.volume;
    }
    sendResponse(state);
  }

  if (message.type === 'CLOSE_IF_IDLE') {
    if (audioTabs.size === 0) {
      window.close();
    }
    sendResponse({ success: true });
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
  gainNode.gain.value = 1.0;

  // Защитный лимитер от клиппинга при усилении 100%–200%
  const limiterNode = audioCtx.createDynamicsCompressor();
  limiterNode.threshold.value = -1.0;
  limiterNode.knee.value = 0.0;
  limiterNode.ratio.value = 20.0;
  limiterNode.attack.value = 0.002;
  limiterNode.release.value = 0.05;

  source.connect(gainNode);
  gainNode.connect(limiterNode);
  limiterNode.connect(audioCtx.destination);

  const track = media.getAudioTracks()[0];
  if (track) {
    track.onended = async () => {
      await audioCtx.close().catch(() => {});
      audioTabs.delete(tabId);
      if (audioTabs.size === 0) {
        window.close();
      }
    };
  }

  audioTabs.set(tabId, {
    audioCtx,
    gainNode,
    limiterNode,
    media,
    volume: 1.0,
    prevVolume: 1.0
  });
}