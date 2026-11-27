// A lightweight 3D device presentation, with a separate live-app interaction mode.
document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('phone-stage');
  if (!stage) return;
  const phone = document.getElementById('phone-model');
  const slider = document.getElementById('phone-rotation');
  const reset = document.getElementById('reset-preview');
  const mode = document.getElementById('preview-mode');
  const frame = document.getElementById('app-preview');
  let rotation = -28;
  let interactive = false;
  let drag = null;
  const clamp = value => Math.max(Number(slider.min), Math.min(Number(slider.max), value));
  function rotate(value) {
    rotation = clamp(Number(value));
    phone.style.setProperty('--rotate-y', `${rotation}deg`);
    slider.value = String(Math.round(rotation));
  }
  function finishDrag() {
    drag = null;
    stage.classList.remove('is-dragging');
  }
  function updateModeLabel() {
    const label = interactive ? 'Rotate phone' : 'Interact with app';
    mode.querySelector('span').textContent = window.siteLanguage?.text(label) || label;
  }
  const film = document.getElementById('feature-film');
  const slides = Array.from(film.querySelectorAll('.film-slide'));
  const playback = document.getElementById('film-play');
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scene = 0;
  function refreshPlayback() { playback.textContent = paused ? '▶' : 'Ⅱ'; }
  refreshPlayback();
  playback.addEventListener('pointerdown', event => event.stopPropagation());
  playback.addEventListener('click', () => { paused = !paused; refreshPlayback(); });
  window.setInterval(() => {
    if (paused || interactive || document.hidden) return;
    slides[scene].hidden = true;
    scene = (scene + 1) % slides.length;
    slides[scene].hidden = false;
  }, 3600);
  function setMode(value) {
    interactive = value;
    film.hidden = interactive;
    finishDrag();
    stage.classList.toggle('is-interactive', interactive);
    mode.setAttribute('aria-pressed', String(interactive));
    frame.inert = !interactive;
    frame.tabIndex = interactive ? 0 : -1;
    slider.disabled = interactive;
    phone.style.setProperty('--rotate-x', interactive ? '0deg' : '8deg');
    rotate(interactive ? 0 : -28);
    updateModeLabel();
  }
  stage.addEventListener('pointerdown', event => {
    if (interactive || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag = { x: event.clientX, rotation };
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', event => {
    if (drag) rotate(drag.rotation + (event.clientX - drag.x) * .32);
  });
  stage.addEventListener('pointerup', finishDrag);
  stage.addEventListener('pointercancel', finishDrag);
  stage.addEventListener('lostpointercapture', finishDrag);
  stage.addEventListener('keydown', event => {
    if (interactive) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      rotate(rotation + (event.key === 'ArrowLeft' ? -3 : 3));
    }
  });
  slider.addEventListener('input', () => rotate(slider.value));
  reset.addEventListener('click', () => { setMode(false); rotate(-28); });
  mode.addEventListener('click', () => setMode(!interactive));
  window.addEventListener('languagechange', updateModeLabel);
  function fitPhone() {
    const compact = window.matchMedia('(max-width: 600px)').matches;
    const maxScale = compact ? .68 : 1;
    const sideSpace = compact ? 64 : 32;
    const scale = Math.max(.25, Math.min(maxScale, (stage.clientWidth - sideSpace) / 350));
    phone.style.setProperty('--phone-scale', String(scale));
    stage.style.height = String(670 * scale) + 'px';
  }
  if ('ResizeObserver' in window) {
    new ResizeObserver(fitPhone).observe(stage);
  }
  window.addEventListener('resize', fitPhone);
  fitPhone();
  setMode(false);
});
