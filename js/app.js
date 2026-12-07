(function () {
  var Pages = window.KratonFlipbook.Pages;
  var AudioMgr = window.KratonFlipbook.Audio;
  var DrawMgr = window.KratonFlipbook.Draw;
  var Ill = window.KratonFlipbook.Illustrations;

  var totalPages = Pages.count(); // 12
  var currentPage = 1;
  var isAnimating = false;

  // Natural page dimensions (matching CSS --book-page-w / --book-page-h)
  var NATURAL_PAGE_W = 440;
  var NATURAL_PAGE_H = 600;

  // Auto-fit, Zoom & Pan state
  var fitScale = 1;
  var zoomLevel = 1;
  var panX = 0;
  var panY = 0;
  var isPanning = false;
  var panStartX = 0;
  var panStartY = 0;
  var lastModeSingle = null;

  // Auto-narration state
  var autoNarrateEnabled = true;
  var autoNarrateTimer = null;
  var pendingInitialUnlock = false;

  // DOM References
  var bookContainer = document.getElementById('book-container');
  var bookZoomStage = document.getElementById('book-zoom-stage');
  var leftContent = document.getElementById('left-page-content');
  var rightContent = document.getElementById('right-page-content');
  var flipLeaf = document.getElementById('flip-leaf');
  var flipFront = document.getElementById('flip-front');
  var flipBack = document.getElementById('flip-back');
  var coverHint = document.getElementById('cover-hint');

  var pageIndicatorText = document.getElementById('page-indicator-text');
  var dockPageLabel = document.getElementById('dock-page-label');
  var pageScrubber = document.getElementById('page-scrubber');

  var btnPrevArrow = document.getElementById('btn-prev-arrow');
  var btnNextArrow = document.getElementById('btn-next-arrow');
  var btnPrevDock = document.getElementById('btn-prev-dock');
  var btnNextDock = document.getElementById('btn-next-dock');

  var btnHomeTop = document.getElementById('btn-home-top');
  var btnHomeDock = document.getElementById('btn-home-dock');
  var btnTocHome = document.getElementById('btn-toc-home');

  var btnAudioToggle = document.getElementById('btn-audio-toggle');
  var audioBanner = document.getElementById('audio-banner');
  var audioBannerTitle = document.getElementById('audio-banner-title');
  var audioBannerSubtitle = document.getElementById('audio-banner-subtitle');
  var btnAudioStop = document.getElementById('btn-audio-stop');
  var autoplayUnlockPill = document.getElementById('autoplay-unlock-pill');
  var btnAutoNarrate = document.getElementById('btn-auto-narrate');
  var autoNarrateIcon = document.getElementById('auto-narrate-icon');
  var autoNarrateLabel = document.getElementById('auto-narrate-label');
  var btnKlikSfx = document.getElementById('btn-klik-sfx');
  var sfxIcon = document.getElementById('sfx-icon');
  var sfxLabel = document.getElementById('sfx-label');

  var btnZoomIn = document.getElementById('btn-zoom-in');
  var btnZoomOut = document.getElementById('btn-zoom-out');
  var btnZoomReset = document.getElementById('btn-zoom-reset');

  var btnDrawToggle = document.getElementById('btn-draw-toggle');
  var drawToolbar = document.getElementById('draw-toolbar');
  var btnDrawUndo = document.getElementById('btn-draw-undo');
  var btnDrawClear = document.getElementById('btn-draw-clear');
  var btnDrawDone = document.getElementById('btn-draw-done');
  var drawSizeInput = document.getElementById('draw-size');
  var annotationCanvas = document.getElementById('annotation-canvas');

  var tocSidebar = document.getElementById('toc-sidebar');
  var tocList = document.getElementById('toc-list');
  var btnTocToggle = document.getElementById('btn-toc-toggle');
  var btnTocClose = document.getElementById('btn-toc-close');
  var btnFullscreen = document.getElementById('btn-fullscreen');
  var viewportEl = document.getElementById('flipbook-viewport');

  function isSingleMode() {
    return window.innerWidth <= 820;
  }

  // Given a target page, return view descriptor { mode, leftNum, rightNum, primaryNum, viewKey }
  function getViewState(pageNum) {
    var p = Math.max(1, Math.min(totalPages, pageNum));
    if (isSingleMode()) {
      return {
        mode: 'single',
        leftNum: null,
        rightNum: p,
        primaryNum: p,
        viewKey: 'single-' + p
      };
    }

    if (p === 1) {
      return {
        mode: 'cover-front',
        leftNum: null,
        rightNum: 1,
        primaryNum: 1,
        viewKey: 'spread-1'
      };
    }

    if (p === totalPages) {
      return {
        mode: 'cover-back',
        leftNum: totalPages,
        rightNum: null,
        primaryNum: totalPages,
        viewKey: 'spread-' + totalPages
      };
    }

    // Even-Odd spread: (2,3), (4,5), (6,7), (8,9), (10,11)
    var leftNum = p % 2 === 0 ? p : p - 1;
    var rightNum = leftNum + 1;
    return {
      mode: 'spread',
      leftNum: leftNum,
      rightNum: rightNum,
      primaryNum: p,
      viewKey: 'spread-' + leftNum + '-' + rightNum
    };
  }

  function renderView(animateDir, prevView) {
    var view = getViewState(currentPage);

    function applyDom() {
      bookContainer.classList.remove('mode-cover-front', 'mode-cover-back', 'mode-single');
      if (view.mode === 'cover-front') bookContainer.classList.add('mode-cover-front');
      if (view.mode === 'cover-back') bookContainer.classList.add('mode-cover-back');
      if (view.mode === 'single') bookContainer.classList.add('mode-single');

      leftContent.innerHTML = view.leftNum ? Pages.getPage(view.leftNum).render() : '';
      rightContent.innerHTML = view.rightNum ? Pages.getPage(view.rightNum).render() : '';

      leftContent.scrollTop = 0;
      rightContent.scrollTop = 0;

      updateIndicators(view);
      computeFitScale(view);
      DrawMgr.setViewKey(view.viewKey);
      setTimeout(function () {
        DrawMgr.resizeCanvas();
      }, 360);
    }

    if (animateDir && prevView && prevView.viewKey !== view.viewKey && !isAnimating) {
      isAnimating = true;
      AudioMgr.playFlip();

      // Prepare 3D flip leaf faces
      if (animateDir === 'next') {
        flipFront.innerHTML = prevView.rightNum ? Pages.getPage(prevView.rightNum).render() : '';
        flipBack.innerHTML = view.leftNum ? Pages.getPage(view.leftNum).render() : (view.rightNum ? Pages.getPage(view.rightNum).render() : '');
      } else {
        flipFront.innerHTML = prevView.leftNum ? Pages.getPage(prevView.leftNum).render() : (prevView.rightNum ? Pages.getPage(prevView.rightNum).render() : '');
        flipBack.innerHTML = view.rightNum ? Pages.getPage(view.rightNum).render() : '';
      }

      applyDom();

      flipLeaf.classList.remove('hidden', 'flip-next', 'flip-prev');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          flipLeaf.classList.add(animateDir === 'next' ? 'flip-next' : 'flip-prev');
        });
      });

      setTimeout(function () {
        flipLeaf.classList.add('hidden');
        flipLeaf.classList.remove('flip-next', 'flip-prev');
        isAnimating = false;
      }, 600);
    } else {
      applyDom();
    }
  }

  function updateIndicators(view) {
    var label;
    if (view.mode === 'cover-front') {
      label = 'Sampul (1 / ' + totalPages + ')';
    } else if (view.mode === 'cover-back') {
      label = 'Sampul Belakang (' + totalPages + ' / ' + totalPages + ')';
    } else if (view.mode === 'spread') {
      label = 'Hal. ' + view.leftNum + '–' + view.rightNum + ' / ' + totalPages;
    } else {
      label = 'Hal. ' + view.primaryNum + ' / ' + totalPages;
    }

    pageIndicatorText.textContent = label;
    dockPageLabel.textContent = view.primaryNum + ' / ' + totalPages;
    pageScrubber.value = String(view.primaryNum);

    var atStart = view.primaryNum <= 1;
    var atEnd = view.primaryNum >= totalPages;

    btnPrevArrow.disabled = atStart;
    btnPrevDock.disabled = atStart;
    btnNextArrow.disabled = atEnd;
    btnNextDock.disabled = atEnd;

    coverHint.classList.toggle('hidden', view.primaryNum !== 1);

    // Highlight active items in Right TOC
    var tocButtons = tocList.querySelectorAll('.toc-item');
    tocButtons.forEach(function (btn) {
      var n = Number(btn.getAttribute('data-page'));
      var active = n === view.leftNum || n === view.rightNum;
      btn.classList.toggle('active', active);
    });
  }

  function goToPage(targetNum) {
    var clamped = Math.max(1, Math.min(totalPages, targetNum));
    var prevView = getViewState(currentPage);
    var nextView = getViewState(clamped);
    var dir = clamped > currentPage ? 'next' : clamped < currentPage ? 'prev' : null;
    currentPage = clamped;

    cancelAutoNarration();
    if (AudioMgr.getIsSpeaking()) {
      AudioMgr.stop();
    }

    if (prevView.viewKey === nextView.viewKey) {
      updateIndicators(nextView);
      return;
    }
    renderView(dir, prevView);
    if (autoNarrateEnabled) {
      scheduleAutoNarration(dir ? 540 : 180);
    }
  }

  function stepNext() {
    AudioMgr.playClick();
    if (isSingleMode()) {
      goToPage(currentPage + 1);
      return;
    }
    var view = getViewState(currentPage);
    if (view.mode === 'cover-front') {
      goToPage(2);
    } else if (view.mode === 'spread') {
      var nextLeft = view.rightNum + 1;
      goToPage(Math.min(totalPages, nextLeft));
    }
  }

  function stepPrev() {
    AudioMgr.playClick();
    if (isSingleMode()) {
      goToPage(currentPage - 1);
      return;
    }
    var view = getViewState(currentPage);
    if (view.mode === 'cover-back') {
      goToPage(totalPages - 1);
    } else if (view.mode === 'spread') {
      var prevTarget = view.leftNum - 1;
      goToPage(Math.max(1, prevTarget));
    }
  }

  function goHome() {
    AudioMgr.playClick();
    goToPage(1);
  }

  // Build Right-Side Daftar Isi
  function buildToc() {
    var all = Pages.getAll();
    tocList.innerHTML = all
      .map(function (p) {
        return `
          <button class="toc-item" data-page="${p.num}">
            <span class="toc-page-num">${p.num}</span>
            <span class="toc-item-text">
              <strong>${p.shortTitle}</strong>
              <span>${p.subtitle}</span>
            </span>
          </button>
        `;
      })
      .join('');

    tocList.addEventListener('click', function (e) {
      var btn = e.target.closest('.toc-item');
      if (!btn) return;
      AudioMgr.playClick();
      var pNum = Number(btn.getAttribute('data-page'));
      goToPage(pNum);
      if (window.innerWidth <= 1200) {
        toggleToc(false);
      }
    });
  }

  function toggleToc(forceState) {
    var willOpen = typeof forceState === 'boolean' ? forceState : tocSidebar.classList.contains('collapsed');
    tocSidebar.classList.toggle('collapsed', !willOpen);
    btnTocToggle.setAttribute('aria-pressed', String(willOpen));
    setTimeout(function () {
      computeFitScale();
      DrawMgr.resizeCanvas();
    }, 310);
  }

  // Compute responsive Heyzine-style auto-fit scale so the book never clips or looks zoomed on mobile
  function computeFitScale(viewOpt) {
    var view = viewOpt || getViewState(currentPage);
    var cs = window.getComputedStyle(viewportEl);
    var padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    var padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    var availW = Math.max(220, viewportEl.clientWidth - padX);
    var availH = Math.max(240, viewportEl.clientHeight - padY);

    var naturalW = view.mode === 'spread' ? NATURAL_PAGE_W * 2 : NATURAL_PAGE_W;
    var naturalH = NATURAL_PAGE_H;

    var scaleW = availW / naturalW;
    var scaleH = availH / naturalH;
    var maxUp = isSingleMode() ? 1.05 : 1.18;
    fitScale = Math.max(0.35, Math.min(scaleW, scaleH, maxUp));
    applyZoomTransform();
  }

  // Zoom & Pan
  function applyZoomTransform() {
    if (zoomLevel <= 1) {
      panX = 0;
      panY = 0;
    } else {
      var maxPanX = Math.max(80, (NATURAL_PAGE_W * fitScale * zoomLevel) * 0.55);
      var maxPanY = Math.max(80, (NATURAL_PAGE_H * fitScale * zoomLevel) * 0.45);
      panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
      panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
    }
    var finalScale = fitScale * zoomLevel;
    bookZoomStage.style.transform = 'translate3d(' + panX + 'px, ' + panY + 'px, 0) scale(' + finalScale.toFixed(4) + ')';
    btnZoomReset.textContent = Math.round(zoomLevel * 100) + '%';
    bookZoomStage.classList.toggle('panning', zoomLevel > 1 && !DrawMgr.getActive());
  }

  function setZoom(nextZoom) {
    zoomLevel = Math.max(0.7, Math.min(2.0, Math.round(nextZoom * 100) / 100));
    applyZoomTransform();
  }

  // Draw Mode
  function setDrawMode(active) {
    DrawMgr.setActive(active);
    drawToolbar.classList.toggle('hidden', !active);
    btnDrawToggle.setAttribute('aria-pressed', String(active));
    applyZoomTransform();
  }

  // Fullscreen
  function toggleFullscreen() {
    AudioMgr.playClick();
    if (!document.fullscreenElement) {
      var el = document.documentElement;
      if (el.requestFullscreen) {
        el.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  function cancelAutoNarration() {
    if (autoNarrateTimer) {
      clearTimeout(autoNarrateTimer);
      autoNarrateTimer = null;
    }
  }

  function scheduleAutoNarration(delayMs) {
    cancelAutoNarration();
    if (!autoNarrateEnabled) return;
    autoNarrateTimer = setTimeout(function () {
      autoNarrateTimer = null;
      speakCurrentView({ isAuto: true });
    }, delayMs || 380);
  }

  function speakCurrentView(opts) {
    opts = opts || {};
    if (!opts.isAuto && AudioMgr.getIsSpeaking()) {
      AudioMgr.playClick();
      AudioMgr.stop();
      return;
    }
    var view = getViewState(currentPage);
    var textParts = [];
    var title = '';
    if (view.leftNum && view.rightNum) {
      var pL = Pages.getPage(view.leftNum);
      var pR = Pages.getPage(view.rightNum);
      title = pL.narrationTitle + ' & ' + pR.narrationTitle;
      textParts.push(pL.narration, pR.narration);
    } else {
      var pSingle = Pages.getPage(view.primaryNum);
      title = pSingle.narrationTitle;
      textParts.push(pSingle.narration);
    }
    AudioMgr.speak(title, textParts.join(' '), opts);
  }

  function getAngleTypeName(deg) {
    if (deg < 90) return 'Sudut Lancip';
    if (deg === 90) return 'Sudut Siku-Siku';
    if (deg < 180) return 'Sudut Tumpul';
    return 'Sudut Lurus';
  }

  function updateProtractorUI(deg) {
    var host = document.getElementById('protractor-svg-host');
    var badge = document.getElementById('protractor-type-badge');
    var slider = document.getElementById('protractor-slider');
    if (host) host.innerHTML = Ill.renderProtractorSvg(deg);
    if (badge) badge.textContent = deg + '° • ' + getAngleTypeName(deg);
    if (slider) slider.value = String(deg);
  }

  function bindBookContentDelegation() {
    bookContainer.addEventListener('click', function (e) {
      // Jump to page from inside cover / printed Daftar Isi
      var gotoBtn = e.target.closest('[data-goto-page]');
      if (gotoBtn) {
        AudioMgr.playClick();
        goToPage(Number(gotoBtn.getAttribute('data-goto-page')));
        return;
      }

      // Speak page button ('Klik Narasi')
      var speakPageBtn = e.target.closest('[data-speak-page]');
      if (speakPageBtn) {
        cancelAutoNarration();
        var pNum = Number(speakPageBtn.getAttribute('data-speak-page'));
        var pObj = Pages.getPage(pNum);
        if (pObj) {
          AudioMgr.speak(pObj.narrationTitle, pObj.narration);
        }
        return;
      }

      // Custom angle card click ('Klik')
      var speakCustom = e.target.closest('[data-speak-custom]');
      if (speakCustom) {
        cancelAutoNarration();
        AudioMgr.speak(
          speakCustom.getAttribute('data-speak-title') || 'Penjelasan Sudut',
          speakCustom.getAttribute('data-speak-custom')
        );
        return;
      }

      // Protractor presets
      var presetBtn = e.target.closest('.preset-btn');
      if (presetBtn) {
        AudioMgr.playClick();
        var deg = Number(presetBtn.getAttribute('data-angle'));
        updateProtractorUI(deg);
        return;
      }

      // Quiz option
      var quizBtn = e.target.closest('.quiz-opt-btn');
      if (quizBtn) {
        var qBox = quizBtn.closest('.quiz-q');
        var isCorrect = quizBtn.getAttribute('data-correct') === 'true';
        var allOpts = qBox.querySelectorAll('.quiz-opt-btn');
        allOpts.forEach(function (b) {
          b.classList.remove('correct', 'wrong');
        });
        quizBtn.classList.add(isCorrect ? 'correct' : 'wrong');
        AudioMgr.playChime(isCorrect);
        var fb = qBox.querySelector('.quiz-feedback');
        if (fb) {
          fb.textContent = isCorrect
            ? '✓ Tepat sekali! Pilihan Anda benar.'
            : '✗ Kurang tepat, coba diskusikan kembali bersama siswa.';
          fb.style.color = isCorrect ? '#15803d' : '#b91c1c';
        }
      }
    });

    bookContainer.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'protractor-slider') {
        updateProtractorUI(Number(e.target.value));
      }
    });
  }

  function bindGlobalEvents() {
    btnPrevArrow.addEventListener('click', stepPrev);
    btnNextArrow.addEventListener('click', stepNext);
    btnPrevDock.addEventListener('click', stepPrev);
    btnNextDock.addEventListener('click', stepNext);

    btnHomeTop.addEventListener('click', goHome);
    btnHomeDock.addEventListener('click', goHome);
    btnTocHome.addEventListener('click', function () {
      goHome();
      if (window.innerWidth <= 1200) toggleToc(false);
    });

    pageScrubber.addEventListener('input', function () {
      goToPage(Number(pageScrubber.value));
    });

    btnAudioToggle.addEventListener('click', function () {
      cancelAutoNarration();
      speakCurrentView({ isAuto: false });
    });
    btnAudioStop.addEventListener('click', function () {
      cancelAutoNarration();
      AudioMgr.playClick();
      AudioMgr.stop();
    });

    AudioMgr.onStateChange(function (st) {
      btnAudioToggle.setAttribute('aria-pressed', String(st.active));
      audioBanner.classList.toggle('hidden', !st.active);
      if (st.active) {
        autoplayUnlockPill.classList.add('hidden');
        audioBannerTitle.textContent = st.title || 'Narasi Audio';
        audioBannerSubtitle.textContent = st.text || '';
      }
    });

    AudioMgr.onAutoplayBlocked(function (blocked) {
      pendingInitialUnlock = blocked && autoNarrateEnabled;
      autoplayUnlockPill.classList.toggle('hidden', !pendingInitialUnlock);
    });

    function handleFirstUnlock(e) {
      AudioMgr.unlock();
      if (!pendingInitialUnlock) return;
      pendingInitialUnlock = false;
      autoplayUnlockPill.classList.add('hidden');

      var target = e && e.target;
      var willTriggerOwnSpeech =
        target &&
        target.closest &&
        target.closest(
          '#btn-next-arrow, #btn-prev-arrow, #btn-next-dock, #btn-prev-dock, [data-goto-page], .toc-item, #page-scrubber, #btn-audio-toggle, #btn-auto-narrate, [data-speak-page], [data-speak-custom]'
        );

      if (!willTriggerOwnSpeech && autoNarrateEnabled) {
        speakCurrentView({ isAuto: false });
      }
    }

    autoplayUnlockPill.addEventListener('click', function (e) {
      e.stopPropagation();
      pendingInitialUnlock = false;
      autoplayUnlockPill.classList.add('hidden');
      AudioMgr.unlock().then(function () {
        speakCurrentView({ isAuto: false });
      });
    });

    document.addEventListener('pointerdown', handleFirstUnlock, { passive: true });
    document.addEventListener('keydown', handleFirstUnlock, { passive: true });

    btnAutoNarrate.addEventListener('click', function () {
      autoNarrateEnabled = !autoNarrateEnabled;
      AudioMgr.playClick();
      btnAutoNarrate.classList.toggle('active', autoNarrateEnabled);
      btnAutoNarrate.setAttribute('aria-pressed', String(autoNarrateEnabled));
      autoNarrateIcon.textContent = autoNarrateEnabled ? '🔊' : '🔇';
      autoNarrateLabel.textContent = autoNarrateEnabled ? 'Auto-Baca: ON' : 'Auto-Baca: OFF';

      if (autoNarrateEnabled) {
        speakCurrentView({ isAuto: false, skipClickSfx: true });
      } else {
        cancelAutoNarration();
        pendingInitialUnlock = false;
        autoplayUnlockPill.classList.add('hidden');
        AudioMgr.stop();
      }
    });

    btnKlikSfx.addEventListener('click', function () {
      var next = !AudioMgr.isSfxEnabled();
      AudioMgr.setSfxEnabled(next);
      sfxIcon.textContent = next ? '🔔' : '🔕';
      sfxLabel.textContent = next ? "Suara 'Klik': ON" : "Suara 'Klik': OFF";
      if (next) AudioMgr.playClick();
    });

    // Zoom Controls
    btnZoomIn.addEventListener('click', function () {
      AudioMgr.playClick();
      setZoom(zoomLevel + 0.15);
    });
    btnZoomOut.addEventListener('click', function () {
      AudioMgr.playClick();
      setZoom(zoomLevel - 0.15);
    });
    btnZoomReset.addEventListener('click', function () {
      AudioMgr.playClick();
      setZoom(1);
    });

    viewportEl.addEventListener(
      'wheel',
      function (e) {
        if (e.ctrlKey) {
          e.preventDefault();
          setZoom(zoomLevel + (e.deltaY < 0 ? 0.1 : -0.1));
        }
      },
      { passive: false }
    );

    // Pan when zoomed in
    bookZoomStage.addEventListener('pointerdown', function (e) {
      if (zoomLevel <= 1 || DrawMgr.getActive()) return;
      if (e.target.closest('button, input, a')) return;
      isPanning = true;
      bookZoomStage.classList.add('no-transition');
      panStartX = e.clientX - panX;
      panStartY = e.clientY - panY;
    });
    window.addEventListener('pointermove', function (e) {
      if (!isPanning) return;
      panX = e.clientX - panStartX;
      panY = e.clientY - panStartY;
      applyZoomTransform();
    });
    window.addEventListener('pointerup', function () {
      if (!isPanning) return;
      isPanning = false;
      bookZoomStage.classList.remove('no-transition');
    });

    // Coret-Coret controls
    btnDrawToggle.addEventListener('click', function () {
      AudioMgr.playClick();
      setDrawMode(!DrawMgr.getActive());
    });
    btnDrawDone.addEventListener('click', function () {
      AudioMgr.playClick();
      setDrawMode(false);
    });
    btnDrawUndo.addEventListener('click', function () {
      AudioMgr.playClick();
      DrawMgr.undo();
    });
    btnDrawClear.addEventListener('click', function () {
      AudioMgr.playClick();
      DrawMgr.clear();
    });
    drawSizeInput.addEventListener('input', function () {
      DrawMgr.setSize(drawSizeInput.value);
    });

    drawToolbar.addEventListener('click', function (e) {
      var modeBtn = e.target.closest('.draw-mode-btn');
      if (modeBtn) {
        AudioMgr.playClick();
        drawToolbar.querySelectorAll('.draw-mode-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        modeBtn.classList.add('active');
        DrawMgr.setMode(modeBtn.getAttribute('data-mode'));
        return;
      }
      var swatch = e.target.closest('.color-swatch');
      if (swatch) {
        AudioMgr.playClick();
        drawToolbar.querySelectorAll('.color-swatch').forEach(function (s) {
          s.classList.remove('active');
        });
        swatch.classList.add('active');
        DrawMgr.setColor(swatch.getAttribute('data-color'));
      }
    });

    // Right TOC Toggle
    btnTocToggle.addEventListener('click', function () {
      AudioMgr.playClick();
      toggleToc();
    });
    btnTocClose.addEventListener('click', function () {
      AudioMgr.playClick();
      toggleToc(false);
    });

    // Fullscreen
    btnFullscreen.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', function () {
      btnFullscreen.setAttribute('aria-pressed', String(!!document.fullscreenElement));
      setTimeout(function () {
        DrawMgr.resizeCanvas();
      }, 250);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', function (e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') stepNext();
      if (e.key === 'ArrowLeft') stepPrev();
      if (e.key === 'Home') goHome();
    });

    // Touch swipe on book for mobile (ignore vertical scroll) & double-tap zoom
    var touchStartX = 0;
    var touchStartY = 0;
    var lastTapTime = 0;
    viewportEl.addEventListener(
      'touchstart',
      function (e) {
        if (DrawMgr.getActive() || e.touches.length !== 1) return;
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      },
      { passive: true }
    );
    viewportEl.addEventListener(
      'touchend',
      function (e) {
        if (DrawMgr.getActive() || e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;

        if (zoomLevel <= 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx < 0) stepNext();
          else stepPrev();
          return;
        }

        // Double tap on non-interactive book area to toggle smooth zoom
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && !e.target.closest('button, input, a, .toc-sidebar')) {
          var now = Date.now();
          if (now - lastTapTime < 280) {
            setZoom(zoomLevel > 1.05 ? 1 : 1.45);
            lastTapTime = 0;
          } else {
            lastTapTime = now;
          }
        }
      },
      { passive: true }
    );

    function handleViewportResize() {
      var nowSingle = isSingleMode();
      if (lastModeSingle !== nowSingle) {
        lastModeSingle = nowSingle;
        renderView(null, null);
      } else {
        computeFitScale();
      }
      DrawMgr.resizeCanvas();
    }

    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () {
        handleViewportResize();
      });
      ro.observe(viewportEl);
    }
    window.addEventListener('resize', handleViewportResize);
  }

  function init() {
    lastModeSingle = isSingleMode();
    DrawMgr.init(annotationCanvas);
    buildToc();
    // Show Right-Side Daftar Isi open by default on wide desktop so user immediately sees it on the right
    if (window.innerWidth <= 1200) {
      toggleToc(false);
    } else {
      toggleToc(true);
    }
    bindBookContentDelegation();
    bindGlobalEvents();
    renderView(null, null);

    // Langsung coba bacakan halaman sampul saat web dibuka
    if (autoNarrateEnabled) {
      scheduleAutoNarration(320);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
