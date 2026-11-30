(() => {
  const canvas = document.getElementById('matrix-rain');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const glyphs = '01';
  const fontSize = 16;
  let columns = [];
  let width = 0;
  let height = 0;
  let frame = 0;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.font = `bold ${fontSize}px monospace`;
    columns = Array.from({ length: Math.ceil(width / fontSize) }, () => ({
      y: Math.random() * height / fontSize,
      speed: 0.35 + Math.random() * 0.85,
      length: 7 + Math.floor(Math.random() * 19),
      tick: Math.floor(Math.random() * 5)
    }));
    draw(true);
  }

  function draw(initial = false) {
    const darkTheme = document.documentElement.getAttribute('data-theme') === 'dark';
    if (!initial) {
      ctx.fillStyle = darkTheme ? 'rgba(8, 12, 22, 0.16)' : 'rgba(255, 255, 255, 0.2)';
      ctx.fillRect(0, 0, width, height);
    } else {
      ctx.clearRect(0, 0, width, height);
    }

    columns.forEach((stream, x) => {
      if (!initial && (++stream.tick % 2 !== 0)) return;
      const headY = Math.floor(stream.y);
      for (let trail = stream.length; trail >= 0; trail--) {
        const row = headY - trail;
        const y = row * fontSize;
        if (row < 0 || y > height) continue;
        const char = glyphs[Math.floor(Math.random() * glyphs.length)];
        const fade = 1 - trail / stream.length;
        ctx.fillStyle = trail === 0
          ? darkTheme
            ? `rgba(225, 255, 239, ${0.82 + Math.random() * 0.18})`
            : `rgba(0, 105, 68, ${0.72 + Math.random() * 0.22})`
          : darkTheme
            ? `rgba(32, 230, 154, ${0.08 + fade * 0.48})`
            : `rgba(0, 105, 68, ${0.08 + fade * 0.4})`;
        ctx.fillText(char, x * fontSize, y);
      }
      if (!initial) {
        stream.y += stream.speed;
        if (headY * fontSize - stream.length * fontSize > height) {
          stream.y = -Math.random() * 24;
          stream.speed = 0.35 + Math.random() * 0.85;
          stream.length = 7 + Math.floor(Math.random() * 19);
        }
      }
    });

    if (!initial && !reducedMotion.matches) frame = requestAnimationFrame(() => draw());
  }

  function start() {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) draw(true);
    else frame = requestAnimationFrame(() => draw());
  }

  new ResizeObserver(resize).observe(canvas);
  reducedMotion.addEventListener?.('change', start);
  resize();
  start();
})();
