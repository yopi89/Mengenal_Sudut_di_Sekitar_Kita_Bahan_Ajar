window.KratonFlipbook = window.KratonFlipbook || {};

window.KratonFlipbook.Audio = (function () {
  var audioCtx = null;
  var sfxEnabled = true;
  var isSpeaking = false;
  var currentUtterance = null;
  var stateListener = null;
  var blockedListener = null;
  var fallbackTimer = null;
  var autoplayCheckTimer = null;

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

  function unlock() {
    var ctx = ensureContext();
    if (ctx && ctx.state === 'suspended') {
      return ctx.resume().catch(function () {});
    }
    return Promise.resolve();
  }

  function playClick() {
    if (!sfxEnabled) return;
    var ctx = ensureContext();
    if (!ctx || ctx.state === 'suspended') return;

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
    if (!ctx || ctx.state === 'suspended') return;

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
    if (!ctx || ctx.state === 'suspended') return;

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

  function notifyBlocked(blocked) {
    if (typeof blockedListener === 'function') {
      blockedListener(!!blocked);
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

  // Pre-warm voices list in Chrome/Edge
  if ('speechSynthesis' in window && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = function () {
      pickIndonesianVoice();
    };
  }

  function stop() {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    if (autoplayCheckTimer) {
      clearTimeout(autoplayCheckTimer);
      autoplayCheckTimer = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    currentUtterance = null;
    notifyState(false, '', '');
  }

  function speak(title, text, opts) {
    opts = opts || {};
    if (!opts.skipClickSfx && !opts.isAuto) {
      playClick();
    }
    stop();

    if (!text) return;

    notifyState(true, title, text);

    if ('speechSynthesis' in window) {
      try {
        var started = false;
        var utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'id-ID';
        utter.rate = 0.98;
        utter.pitch = 1.02;
        var voice = pickIndonesianVoice();
        if (voice) utter.voice = voice;

        utter.onstart = function () {
          started = true;
          if (autoplayCheckTimer) {
            clearTimeout(autoplayCheckTimer);
            autoplayCheckTimer = null;
          }
          notifyBlocked(false);
        };

        utter.onend = function () {
          if (autoplayCheckTimer) {
            clearTimeout(autoplayCheckTimer);
            autoplayCheckTimer = null;
          }
          currentUtterance = null;
          notifyState(false, '', '');
        };

        utter.onerror = function (ev) {
          if (autoplayCheckTimer) {
            clearTimeout(autoplayCheckTimer);
            autoplayCheckTimer = null;
          }
          currentUtterance = null;
          notifyState(false, '', '');
          if (opts.isAuto && ev && (ev.error === 'not-allowed' || ev.error === 'interrupted')) {
            notifyBlocked(true);
          }
        };

        currentUtterance = utter;
        window.speechSynthesis.speak(utter);

        // If browser silently blocks autoplay on initial load, detect when speech never starts
        if (opts.isAuto) {
          autoplayCheckTimer = setTimeout(function () {
            if (!started && !window.speechSynthesis.speaking) {
              notifyState(false, '', '');
              notifyBlocked(true);
            }
          }, 550);
        }
      } catch (err) {
        fallbackTimer = setTimeout(function () {
          notifyState(false, '', '');
        }, 4500);
      }
    } else {
      fallbackTimer = setTimeout(function () {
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

  function onAutoplayBlocked(fn) {
    blockedListener = fn;
  }

  return {
    unlock: unlock,
    playClick: playClick,
    playFlip: playFlip,
    playChime: playChime,
    speak: speak,
    stop: stop,
    setSfxEnabled: setSfxEnabled,
    isSfxEnabled: isSfxEnabled,
    getIsSpeaking: getIsSpeaking,
    onStateChange: onStateChange,
    onAutoplayBlocked: onAutoplayBlocked
  };
})();
