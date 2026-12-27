import { setupSubtitleView } from '../../web/src/subtitle-view.ts';
import { bindFrames } from './frames.js';
import controls from './controls.html';
import css from './controls.css';
import surfaceCss from './surface.css';

const key = Symbol.for('a5fx.player.bilibili');
const getPlayer = () => {
  const player = document.getElementById('playerWrap');
  if (!player) return;
  const selector = '.bpx-player-video-perch .bpx-player-video-wrap > video';
  const video = Array.from(player.querySelectorAll(selector)).find(v =>
    v.videoWidth && !v.error && v.clientWidth && v.clientHeight && v.checkVisibility());
  const perch = video?.closest('.bpx-player-video-perch');
  const area = perch?.closest('.bpx-player-video-area');
  if (area) return {player, video, perch, area};
};

export function toggle() {
  if (globalThis[key]) {
    globalThis[key]();
    return 'off';
  }
  if (location.origin !== 'https://www.bilibili.com' || !location.pathname.startsWith('/video/')) return 'missing';
  const target = getPlayer();
  if (!target) return 'missing';
  const {player, video, perch, area} = target;
  const lifetime = new AbortController();
  const {signal} = lifetime;
  const bar = document.createElement('div');
  bar.id = 'a5fx-controls';
  const shadow = bar.attachShadow({mode: 'open'});
  shadow.innerHTML = '<style>' + css + '</style>' + controls;
  shadow.querySelector('img').src = A5FX_ICON;
  const panel = shadow.querySelector('.glass');
  const surface = document.createElement('div');
  surface.id = 'a5fx-surface';
  surface.setAttribute('aria-hidden','true');
  surface.innerHTML = '<style>' + surfaceCss + '</style><canvas data-dual hidden width="0" height="0"></canvas>';
  // Keep every node owned by Bilibili in place. The video remains the only decoder.
  perch.append(surface);
  let timer;
  function close() {
    if (signal.aborted) return;
    lifetime.abort();
    clearTimeout(timer);
    bar.remove();
    surface.remove();
    delete globalThis[key];
  }
  globalThis[key] = close;
  try {
    const crop = document.createElement('style');
    crop.textContent = '.bpx-player-video-perch:has(> #a5fx-surface[data-crop]) {}';
    surface.append(crop);
    const properties = crop.sheet.cssRules[0].style;
    const updateCrop = () => {
      // Bridge the shared viewport's CSS properties to its adjacent video without inline edits.
      if (!surface.dataset.crop) return;
      for (const name of ['width', 'offset']) {
        properties.setProperty('--a5fx-' + name, surface.style.getPropertyValue('--crop-' + name));
      }
    };
    const props = new MutationObserver(updateCrop);
    props.observe(surface,{attributes:true,attributeFilter:['style','data-crop']});
    signal.addEventListener('abort', () => props.disconnect(), {once:true});
    setupSubtitleView(surface, video, panel, signal, () => false);
    bindFrames(video, panel, signal);
    panel.querySelector('[data-close]').addEventListener('click',close,{signal});
    for (const event of ['click','dblclick','pointerdown','keydown','keyup']) {
      bar.addEventListener(event, e => e.stopPropagation(), {signal});
    }
    const reveal = () => {
      clearTimeout(timer);
      bar.removeAttribute('data-idle');
      if (bar.hasAttribute('data-floating'))
        timer = setTimeout(() => bar.setAttribute('data-idle',''), 2000);
    };
    const layout = () => {
      // Both web fullscreen and native fullscreen keep the original video area.
      const floating = !!document.fullscreenElement?.contains(area) ||
        (area.clientWidth >= innerWidth - 3 && area.clientHeight >= innerHeight - 86);
      bar.toggleAttribute('data-floating',floating);
      if (floating && bar.parentNode !== area) area.append(bar);
      if (!floating && bar.previousElementSibling !== player) player.after(bar);
      reveal();
    };
    const size = new ResizeObserver(layout);
    size.observe(area);
    signal.addEventListener('abort', () => size.disconnect(), {once:true});
    document.addEventListener('fullscreenchange',layout,{signal});
    area.addEventListener('pointermove',() => {
      if (bar.hasAttribute('data-floating')) reveal();
    },{signal,passive:true});
    layout();

    // Watch the current chain only. Comments and moving danmaku must not trigger rescans.
    const verify = () => {
      if (!perch.contains(video) || !surface.isConnected || !bar.isConnected || !player.contains(perch)) close();
    };
    const tree = new MutationObserver(verify);
    for (let node = video.parentElement; node; node = node.parentElement) tree.observe(node, {childList:true});
    signal.addEventListener('abort', () => tree.disconnect(), {once:true});
    const path = location.pathname;
    window.navigation?.addEventListener('currententrychange', () => { if (location.pathname !== path) close(); },{signal});
    window.addEventListener('pagehide',close,{signal});
    return 'on';
  } catch (error) {
    close();
    throw error;
  }
}
