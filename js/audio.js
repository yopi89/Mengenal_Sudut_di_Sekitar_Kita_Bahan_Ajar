window.KratonFlipbook = window.KratonFlipbook || {};

window.KratonFlipbook.Audio = (function () {
  var audioCtx = null;
  var sfxEnabled = true;
  var isSpeaking = false;
  var currentUtterance = null;
  var stateListener = null;

  function ensureContext() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playClick() {
    if (!sfxEnabled) return;
    var ctx = ensureContext();
    if (!ctx) return;

    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.055);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function playFlip() {
    if (!sfxEnabled) return;
    var ctx = ensureContext();
    if (!ctx) return;

    var now = ctx.currentTime;
    var bufferSize = Math.floor(ctx.sampleRate * 0.14);
    var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < bufferSize; i++) {
      var env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.12;
    }

    var noise = ctx.createBufferSource();
    noise.buffer = buffer;

    var filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(1.2, now);

    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start(now);
  }

  function playChime(correct) {
    if (!sfxEnabled) return;
    var ctx = ensureContext();
    if (!ctx) return;

    var now = ctx.currentTime;
    var freqs = correct ? [523.25, 659.25, 783.99] : [310, 240];
    freqs.forEach(function (f, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.1, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  }

  function notifyState(active, title, text) {
    isSpeaking = active;
    if (typeof stateListener === 'function') {
      stateListener({ active: active, title: title || '', text: text || '' });
    }
  }

  function pickIndonesianVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < voices.length; i++) {
      if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('id') === 0) {
        return voices[i];
      }
    }
    return voices[0] || null;
  }

  function stop() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    currentUtterance = null;
    notifyState(false, '', '');
  }

  function speak(title, text) {
    playClick();
    stop();

    if (!text) return;

    notifyState(true, title, text);

    if ('speechSynthesis' in window) {
      try {
        var utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'id-ID';
        utter.rate = 0.98;
        utter.pitch = 1.02;
        var voice = pickIndonesianVoice();
        if (voice) utter.voice = voice;

        utter.onend = function () {
          currentUtterance = null;
          notifyState(false, '', '');
        };
        utter.onerror = function () {
          currentUtterance = null;
          notifyState(false, '', '');
        };

        currentUtterance = utter;
        window.speechSynthesis.speak(utter);
      } catch (err) {
        // Fallback timer if SpeechSynthesis throws
        setTimeout(function () {
          notifyState(false, '', '');
        }, 4500);
      }
    } else {
      setTimeout(function () {
        notifyState(false, '', '');
      }, 4500);
    }
  }

  function setSfxEnabled(val) {
    sfxEnabled = !!val;
  }

  function isSfxEnabled() {
    return sfxEnabled;
  }

  function getIsSpeaking() {
    return isSpeaking;
  }

  function onStateChange(fn) {
    stateListener = fn;
  }

  return {
    playClick: playClick,
    playFlip: playFlip,
    playChime: playChime,
    speak: speak,
    stop: stop,
    setSfxEnabled: setSfxEnabled,
    isSfxEnabled: isSfxEnabled,
    getIsSpeaking: getIsSpeaking,
    onStateChange: onStateChange
  };
})();
