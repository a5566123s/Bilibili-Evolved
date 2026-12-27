import { setupFrameHold } from '../../web/src/frame-hold.ts';

const pad = n => String(n).padStart(2, '0');
function format(seconds) {
  const ms = Math.round(seconds * 1000);
  const hours = Math.floor(ms / 3600000);
  return (hours ? hours + ':' : '') + pad(Math.floor(ms / 60000) % 60) + ':' +
    pad(Math.floor(ms / 1000) % 60) + '.' + String(ms % 1000).padStart(3, '0');
}

export function bindFrames(video, bar, signal) {
  const readout = bar.querySelector('time');
  const buttons = bar.querySelectorAll('[data-frame]');
  let step = 1 / 24, previous, callback;
  const deltas = [];
  const cancelTimer = () => {
    if (callback !== undefined) video.cancelVideoFrameCallback(callback);
    callback = undefined;
    previous = undefined;
  };
  // Measure a short sequence in media time, even at 2x playback. Ignore seeks and dropped samples.
  function sample(_, frame) {
    callback = undefined;
    if (signal.aborted) return;
    if (previous && frame.presentedFrames === previous.presentedFrames + 1) {
      const delta = frame.mediaTime - previous.mediaTime;
      if (delta >= 1 / 121 && delta <= 1 / 12) {
        deltas.push(delta);
        deltas.sort((a, b) => a - b);
        const rate = 1 / deltas[Math.floor((deltas.length - 1) / 2)];
        const standard = [24000/1001, 24, 25, 30000/1001, 30, 48, 50, 60000/1001, 60, 120];
        const closest = standard.reduce((a, b) => Math.abs(b - rate) < Math.abs(a - rate) ? b : a);
        step = 1 / (Math.abs(closest - rate) < 0.08 * rate ? closest : rate);
      }
    }
    previous = frame;
    measure();
  }
  function measure() {
    if (callback === undefined && deltas.length < 16 && !video.paused && !video.seeking && !document.hidden)
      callback = video.requestVideoFrameCallback(sample);
  }
  function refresh() {
    readout.textContent = format(video.currentTime);
    readout.title = deltas.length ? '估算帧率 ' + (1 / step).toFixed(2) + ' fps' : '播放后自动估算帧率，默认 24 fps';
    for (const btn of buttons) btn.disabled = !Number.isFinite(video.duration) || video.duration <= 0 || !!video.error;
  }
  const stop = setupFrameHold(buttons, video, direction => {
    if (video.seeking || !Number.isFinite(video.duration)) return;
    video.pause();
    const index = Math.floor(video.currentTime / step + 0.0001) + direction;
    video.currentTime = Math.min(Math.max(0, video.duration - .001), Math.max(0, (index + .5) * step));
  }, signal);
  for (const evt of ['timeupdate', 'durationchange', 'pause', 'error']) video.addEventListener(evt, refresh, {signal});
  for (const evt of ['seeked', 'playing']) video.addEventListener(evt, () => { refresh(); measure(); }, {signal});
  for (const evt of ['seeking', 'pause']) video.addEventListener(evt, cancelTimer, {signal});
  video.addEventListener('emptied', () => {
    stop(); cancelTimer(); deltas.length = 0; step = 1/24; refresh();
  }, {signal});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelTimer(); else measure();
  }, {signal});
  signal.addEventListener('abort', cancelTimer, {once:true});
  refresh();
  measure();
}
