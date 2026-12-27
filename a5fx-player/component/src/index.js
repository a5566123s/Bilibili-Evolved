// Bilibili Evolved feature. Loading the metadata must not touch the current page.
import { toggle } from '../../extension/src/content.js';

const name = 'a5fxPlayer';
const option = name + '.autoShow';
let host;
let session;
let ownBar;
let watching;
let desired = false;
let playerReady = false;
let pageKey = '';
const currentPage = () => location.pathname + ':' + (new URL(location.href).searchParams.get('p') || '1');
const supported = () => !host.coreApis.utils.isIframe() && location.origin === 'https://www.bilibili.com' &&
  location.pathname.startsWith('/video/');

function forgetBar() {
  watching?.disconnect();
  watching = undefined;
  ownBar = undefined;
}

function closeBar() {
  if (ownBar?.isConnected) toggle();
  forgetBar();
}

function openBar(manual = false) {
  if (!session || !desired || !supported() || ownBar?.isConnected) return;
  forgetBar();
  const inform = message => {
    if (manual) host.coreApis.toast.Toast.info(message, 'A5FX Player');
  };
  if (!playerReady) {
    inform('正在等待 B 站播放器初始化。');
    return;
  }
  // The unpacked Chrome extension and a userscript have different JS globals but share DOM.
  if (document.getElementById('a5fx-controls') || document.getElementById('a5fx-surface')) {
    inform('已有 A5FX 工具栏，请先关闭另一版本。');
    return;
  }
  if (toggle() !== 'on') {
    inform('还没有找到可用的视频，请等待画面加载后重试。');
    return;
  }
  ownBar = document.getElementById('a5fx-controls');
  ownBar.shadowRoot.querySelector('[data-close]').addEventListener('click', () => {
    desired = false;
    forgetBar();
  }, { capture: true, once: true });
  const surface = document.getElementById('a5fx-surface');
  watching = new MutationObserver(() => {
    if (!surface.isConnected || !ownBar?.isConnected) {
      forgetBar();
      return;
    }
    // If Chrome was turned on after our widget, yield to it without touching its controls.
    if (document.querySelectorAll('#a5fx-surface').length > 1) {
      desired = false;
      closeBar();
    }
  });
  watching.observe(surface.parentNode, { childList: true });
}

function switchBar() {
  if (!session) return;
  desired = !ownBar?.isConnected;
  if (desired) openBar(true);
  else closeBar();
}

function setAutomatic(on) {
  desired = on;
  if (on) openBar();
  else closeBar();
}

function start() {
  if (session || !host || !supported()) return;
  session = new AbortController();
  const { signal } = session;
  pageKey = currentPage();
  host.coreApis.settings.addComponentListener(option, setAutomatic);
  // Wait for media events if the script loads before video dimensions are known.
  // Re-evaluate on SPA navigation after the old player's own cleanup has finished.
  function sync() {
    if (signal.aborted) return;
    if (pageKey !== currentPage()) {
      pageKey = currentPage();
      closeBar();
      desired = host.settings.options.autoShow;
    }
    openBar();
  }
  for (const event of ['loadedmetadata', 'loadeddata', 'playing']) {
    document.addEventListener(event, e => {
      if (e.target.matches?.('#playerWrap .bpx-player-video-wrap > video')) sync();
    }, { capture: true, signal });
  }
  window.navigation?.addEventListener('currententrychange', () => queueMicrotask(sync), {signal});
  window.addEventListener('pageshow', sync, {signal});
  // A metadata-ready video may still belong to server-rendered markup. Adding a sibling
  // before Bilibili finishes hydrating it breaks web fullscreen and the rest of the page.
  desired = host.settings.options.autoShow;
  host.coreApis.utils.playerReady().then(() => {
    if (signal.aborted) return;
    playerReady = true;
    sync();
  }).catch(() => {
    if (!signal.aborted) host.coreApis.toast.Toast.info('播放器尚未就绪，请刷新视频页重试。','A5FX Player');
  });
}

function stop() {
  if (!session) return;
  session.abort();
  session = undefined;
  playerReady = false;
  host.coreApis.settings.removeComponentListener(option, setAutomatic);
  desired = false;
  closeBar();
}

export default {
  name,
  displayName: 'A5FX Player · 字幕观赏',
  author: { name: 'A5FX Player contributors', link: 'https://www.wrp.name/a5fx-player/' },
  tags: [componentsTags.video],
  coreVersion: '2.12.1',
  urlInclude: [/^https:\/\/www\.bilibili\.com\/video\//],
  description: {
    'zh-CN': '在普通视频下方显示 A5FX 工具栏，放大画面内的硬字幕，支持上下、左右对照和长按逐帧。可在功能面板点击 **A5FX Player** 切换工具栏。请避免同时开启 Chrome 扩展版。',
  },
  options: {
    autoShow: { displayName: '进入视频页时自动显示工具栏', defaultValue: true },
  },
  entry(context) {
    host = context;
    start();
  },
  reload: start,
  unload: stop,
  widget: {
    component: async () => ({
      name: 'A5fxPlayerWidget',
      render(h) {
        return h(host.coreApis.ui.DefaultWidget, {
          props: { name: 'A5FX Player' },
          attrs: { title: '显示或隐藏字幕观赏工具栏' },
          on: { click: switchBar },
          scopedSlots: { icon: () => h('img', { attrs: { src: A5FX_ICON, width: 22, height: 22, alt: '' } }) },
        });
      },
    }),
  },
};
