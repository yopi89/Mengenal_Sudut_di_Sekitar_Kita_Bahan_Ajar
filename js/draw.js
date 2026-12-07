window.KratonFlipbook = window.KratonFlipbook || {};

window.KratonFlipbook.Draw = (function () {
  var canvas = null;
  var ctx = null;
  var isActive = false;
  var isDrawing = false;
  var currentMode = 'pen'; // 'pen' | 'highlighter' | 'eraser'
  var currentColor = '#b91c1c';
  var currentSize = 4;
  var currentViewKey = 'view-1';
  var strokesByView = {}; // viewKey -> Array<{ mode, color, size, points: [{x,y}] }>
  var activeStroke = null;

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    bindPointerEvents();
    resizeCanvas();
  }

  function resizeCanvas() {
    if (!canvas) return;
    var parent = canvas.parentElement;
    if (!parent) return;
    var rect = parent.getBoundingClientRect();
    var w = Math.max(1, Math.round(parent.clientWidth || rect.width));
    var h = Math.max(1, Math.round(parent.clientHeight || rect.height));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      redraw();
    }
  }

  function setViewKey(key) {
    currentViewKey = key || 'view-1';
    redraw();
  }

  function setActive(flag) {
    isActive = !!flag;
    if (canvas) {
      canvas.classList.toggle('active', isActive);
    }
  }

  function getActive() {
    return isActive;
  }

  function setMode(mode) {
    currentMode = mode;
  }

  function setColor(color) {
    currentColor = color;
  }

  function setSize(size) {
    currentSize = Number(size) || 4;
  }

  function getNormalizedPoint(e) {
    var rect = canvas.getBoundingClientRect();
    var x = (e.clientX - rect.left) / (rect.width || 1);
    var y = (e.clientY - rect.top) / (rect.height || 1);
    return {
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y))
    };
  }

  function drawStroke(stroke) {
    if (!ctx || !stroke || !stroke.points || stroke.points.length === 0) return;
    var w = canvas.width;
    var h = canvas.height;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (stroke.mode === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = stroke.size * 3.2;
    } else if (stroke.mode === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.size * 3.4;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.size;
    }

    ctx.beginPath();
    var p0 = stroke.points[0];
    ctx.moveTo(p0.x * w, p0.y * h);
    if (stroke.points.length === 1) {
      ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
    } else {
      for (var i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x * w, stroke.points[i].y * h);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function redraw() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var list = strokesByView[currentViewKey] || [];
    for (var i = 0; i < list.length; i++) {
      drawStroke(list[i]);
    }
  }

  function bindPointerEvents() {
    canvas.addEventListener('pointerdown', function (e) {
      if (!isActive) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      var pt = getNormalizedPoint(e);
      activeStroke = {
        mode: currentMode,
        color: currentColor,
        size: currentSize,
        points: [pt]
      };
      if (!strokesByView[currentViewKey]) {
        strokesByView[currentViewKey] = [];
      }
      strokesByView[currentViewKey].push(activeStroke);
      redraw();
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!isActive || !isDrawing || !activeStroke) return;
      e.preventDefault();
      activeStroke.points.push(getNormalizedPoint(e));
      redraw();
    });

    function finishStroke(e) {
      if (!isDrawing) return;
      isDrawing = false;
      activeStroke = null;
      try {
        if (e && e.pointerId !== undefined) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch (err) {}
    }

    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);
  }

  function undo() {
    var list = strokesByView[currentViewKey];
    if (list && list.length > 0) {
      list.pop();
      redraw();
    }
  }

  function clear() {
    strokesByView[currentViewKey] = [];
    redraw();
  }

  return {
    init: init,
    resizeCanvas: resizeCanvas,
    setViewKey: setViewKey,
    setActive: setActive,
    getActive: getActive,
    setMode: setMode,
    setColor: setColor,
    setSize: setSize,
    undo: undo,
    clear: clear
  };
})();
