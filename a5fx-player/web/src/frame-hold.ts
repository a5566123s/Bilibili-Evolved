// Single taps still use the native click, including keyboard and assistive activation.
export function setupFrameHold(buttons: NodeListOf<HTMLButtonElement>, video: HTMLVideoElement,
  step: (direction: number) => void, signal: AbortSignal) {
  const options = { signal };
  let active: HTMLButtonElement | undefined;
  let pointer = -1;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let suppress: HTMLButtonElement | undefined;

  function stop() {
    clearTimeout(timer);
    active?.removeAttribute('data-holding');
    active = undefined;
    pointer = -1;
  }
  function cancel() {
    if (active) suppress = active;
    stop();
  }
  function repeat() {
    if (!active || active.disabled || video.error || document.hidden) return cancel();
    suppress = active;
    active.setAttribute('data-holding', '');
    // Never queue seeks while a previous frame is still decoding.
    if (!video.seeking) {
      const before = video.currentTime;
      step(Number(active.dataset.frame));
      if (video.currentTime === before) return stop();
    }
    timer = setTimeout(repeat, 125);
  }
  window.addEventListener('pointerdown', event => {
    if (active) cancel();
    if (event.isPrimary) suppress = undefined;
  }, { signal, capture: true });
  buttons.forEach(button => {
    button.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || button.disabled) return;
      active = button;
      pointer = event.pointerId;
      button.setPointerCapture(pointer);
      timer = setTimeout(repeat, 350);
    }, options);
    button.addEventListener('pointermove', event => {
      if (pointer !== event.pointerId || active !== button) return;
      const rect = button.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) cancel();
    }, options);
    button.addEventListener('pointerup', event => {
      if (event.pointerId === pointer) stop();
    }, options);
    for (const name of ['pointercancel', 'lostpointercapture'] as const) {
      button.addEventListener(name, event => {
        if (event.pointerId === pointer) cancel();
      }, options);
    }
    button.addEventListener('contextmenu', event => event.preventDefault(), options);
    button.addEventListener('click', event => {
      if (suppress !== button || event.detail === 0) step(Number(button.dataset.frame));
      suppress = undefined;
    }, options);
  });
  window.addEventListener('blur', cancel, options);
  document.addEventListener('visibilitychange', cancel, options);
  video.addEventListener('error', cancel, options);
  signal.addEventListener('abort', stop, { once: true });
  return cancel;
}
