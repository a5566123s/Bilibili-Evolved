const views = {
  horizontal: ['full', 'top', 'bottom', 'dual'],
  vertical: ['full', 'left', 'right', 'sides'],
} as const
type Axis = keyof typeof views
export type SubtitleView = (typeof views)[Axis][number]
const labels = {
  full: '完整画面',
  top: '顶部字幕',
  bottom: '底部字幕',
  dual: '上下对照',
  left: '左侧字幕',
  right: '右侧字幕',
  sides: '左右对照',
}
type InlineVideo = HTMLVideoElement & { webkitPresentationMode?: string }

function requireElement<T extends HTMLElement = HTMLElement>(root: HTMLElement, selector: string) {
  const element = root.querySelector<T>(selector)
  if (!element) {
    throw new Error(`Missing A5FX control: ${selector}`)
  }
  return element
}

// The video remains inline, mounted and playing under the canvas. Keeping both
// strips in a single draw pass makes them advance together even on slow devices.
export function setupSubtitleView(
  viewport: HTMLElement,
  video: InlineVideo,
  controls: HTMLElement,
  signal: AbortSignal,
  recoverAv1: () => boolean,
) {
  const canvas = requireElement<HTMLCanvasElement>(viewport, '[data-dual]')
  const button = requireElement<HTMLButtonElement>(controls, '[data-subtitles]')
  const panel = requireElement<HTMLElement>(controls, '[data-subtitle-panel]')
  const axes = panel.querySelectorAll<HTMLButtonElement>('[data-axis]')
  const modes = panel.querySelectorAll<HTMLButtonElement>('[data-view]')
  const zoom = requireElement<HTMLInputElement>(panel, '[data-zoom]')
  const value = requireElement<HTMLElement>(panel, '[data-zoom-value]')
  const minus = requireElement<HTMLButtonElement>(panel, '[data-zoom-out]')
  const plus = requireElement<HTMLButtonElement>(panel, '[data-zoom-in]')
  const reset = requireElement<HTMLButtonElement>(panel, '[data-zoom-reset]')
  const status = requireElement<HTMLElement>(controls, '[data-view-status]')
  const codec = requireElement<HTMLSelectElement>(controls, '[data-codec]')
  const options = { signal }
  const defaults = { horizontal: Number(zoom.defaultValue), vertical: 1.1 }
  const factors = { ...defaults }
  let axis: Axis = 'horizontal'
  let mode: SubtitleView = 'full'
  let drawing = false
  let outputWidth = 0
  let outputHeight = 0
  let nativeFullscreen = false
  let ctx: CanvasRenderingContext2D | null = null
  let width = 0
  let height = 0
  let limit = 1440
  let slowFrames = 0
  let frame: number | undefined
  const hasFrames = typeof video.requestVideoFrameCallback === 'function'

  function syncPanel() {
    const full = mode === 'full'
    const factor = factors[axis]
    button.setAttribute('aria-expanded', String(!panel.hidden))
    button.toggleAttribute('data-active', !full)
    const side = mode === 'dual' || mode === 'sides' ? '对照' : labels[mode].slice(0, 2)
    requireElement(button, 'span').textContent = panel.hidden && !full ? side : '字幕'
    modes.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.view === mode)))
    zoom.value = String(full ? 1 : factor)
    zoom.style.setProperty('--fill', `${((zoom.valueAsNumber - 1) / 1.5) * 100}%`)
    value.textContent = `${zoom.valueAsNumber.toFixed(1)}×`
    zoom.setAttribute('aria-valuetext', value.textContent)
    zoom.disabled = full
    reset.disabled = full
    minus.disabled = full || factor <= 1
    plus.disabled = full || factor >= 2.5
  }

  function stop() {
    if (frame === undefined) {
      return
    }
    if (hasFrames) {
      video.cancelVideoFrameCallback(frame)
    } else {
      cancelAnimationFrame(frame)
    }
    frame = undefined
  }

  function clearCanvas() {
    stop()
    drawing = false
    canvas.hidden = true
    if (canvas.width) {
      canvas.width = 0
      canvas.height = 0
    }
    delete viewport.dataset.crop
    delete viewport.dataset.vertical
  }

  function fallback() {
    clearCanvas()
    mode = 'full'
    syncPanel()
    status.textContent = '暂时无法绘制字幕，已恢复完整画面。'
  }

  function draw() {
    if (!ctx || video.seeking || video.readyState < 2 || !video.videoWidth) {
      return
    }
    const { videoWidth: w, videoHeight: h } = video
    const factor = factors[axis]
    const { width: cw, height: ch } = canvas
    if (cw < 4 || ch < 4) {
      return
    }
    const gap = Math.max(1, Math.round((2 * cw) / outputWidth))
    const start = performance.now()
    try {
      if (mode === 'dual') {
        const sw = w / factor
        const x = (w - sw) / 2
        const band = (ch - gap) / 2
        const sh = Math.min(h / 2, (sw * band) / cw)
        ctx.drawImage(video, x, 0, sw, sh, 0, 0, cw, band)
        ctx.drawImage(video, x, h - sh, sw, sh, 0, band + gap, cw, band)
        ctx.fillRect(0, Math.floor(band), cw, gap)
      } else {
        // Fit by height, then zoom around the vertical midpoint. Each strip
        // stays anchored to its outer edge, even after rotating the device.
        const band = mode === 'sides' ? (cw - gap) / 2 : cw
        const sh = Math.min(h / factor, (w * ch) / band)
        const sw = (sh * band) / ch
        const y = (h - sh) / 2
        if (mode !== 'right') {
          ctx.drawImage(video, 0, y, sw, sh, 0, 0, band, ch)
        }
        if (mode !== 'left') {
          ctx.drawImage(video, w - sw, y, sw, sh, cw - band, 0, band, ch)
        }
        if (mode === 'sides') {
          ctx.fillRect(Math.floor(band), 0, gap, ch)
        }
      }
      if (canvas.hidden) {
        canvas.hidden = false
      }
    } catch {
      fallback()
      return
    }
    // Reduce the backing store only under sustained pressure, never on one seek.
    if (!video.paused && limit > 720) {
      slowFrames = performance.now() - start > 12 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
      if (slowFrames >= 6) {
        limit = limit === 1440 ? 960 : 720
        slowFrames = 0
        // Resizing clears the bitmap. Do it before the next draw, not after this one.
      }
    }
  }

  function resizeCanvas() {
    const horizontal = axis === 'horizontal'
    const source = horizontal ? video.videoWidth : video.videoHeight
    const size = horizontal ? outputWidth : outputHeight
    const scale = Math.min(limit / size, source / size, devicePixelRatio, 2)
    const pixels = Math.round(outputWidth * scale)
    const rows = Math.round(outputHeight * scale)
    if (canvas.width !== pixels) {
      canvas.width = pixels
    }
    if (canvas.height !== rows) {
      canvas.height = rows
    }
  }

  let lastTime = -1
  function schedule(callback: () => void) {
    if (frame !== undefined || video.paused || video.ended || video.seeking) {
      return
    }
    frame = hasFrames ? video.requestVideoFrameCallback(callback) : requestAnimationFrame(callback)
  }
  function next() {
    frame = undefined
    if (!drawing || document.hidden || video.paused || video.seeking) {
      return
    }
    if ((axis === 'horizontal' ? canvas.width : canvas.height) > limit) {
      resizeCanvas()
    }
    if (hasFrames || video.currentTime !== lastTime) {
      draw()
    }
    lastTime = video.currentTime
    if (drawing) {
      schedule(next)
    }
  }

  function refresh() {
    stop()
    const external =
      nativeFullscreen ||
      (video.getRootNode() as ShadowRoot).pictureInPictureElement === video ||
      video.webkitPresentationMode === 'picture-in-picture' ||
      video.webkitPresentationMode === 'fullscreen'
    if (
      mode === 'full' ||
      external ||
      video.hidden ||
      video.error ||
      !video.videoWidth ||
      !width ||
      !height
    ) {
      clearCanvas()
      return
    }
    if (document.hidden) {
      return
    }
    if (mode === 'top' || mode === 'bottom') {
      const factor = factors.horizontal
      clearCanvas()
      viewport.dataset.crop = mode
      const scaledHeight = (width * factor * video.videoHeight) / video.videoWidth
      viewport.style.setProperty('--crop-width', `${factor * 100}%`)
      viewport.style.setProperty('--crop-offset', `${Math.max(0, (height - scaledHeight) / 2)}px`)
      return
    }
    delete viewport.dataset.crop
    if (axis === 'vertical') {
      viewport.dataset.vertical = mode
      controls.style.setProperty('--scene-height', `${height}px`)
      // Measure only on a layout or mode change, never inside a frame callback.
      canvas.hidden = false
      outputWidth = canvas.clientWidth
      outputHeight = canvas.clientHeight
    } else {
      delete viewport.dataset.vertical
      outputWidth = width
      outputHeight = Math.min(height, (width * video.videoHeight) / video.videoWidth)
      canvas.style.setProperty('--dual-height', `${outputHeight}px`)
    }
    if (!outputWidth || !outputHeight) {
      return
    }
    drawing = true
    ctx ??= canvas.getContext('2d', { alpha: false })
    if (!ctx || ctx.isContextLost?.()) {
      fallback()
      return
    }
    resizeCanvas()
    draw()
    if (drawing) {
      schedule(next)
    }
  }

  // Some WebKit AV1 seeks emit seeked and advance currentTime while the
  // decoder still presents the old frame. Check presentation, not timeupdate.
  let check: number | undefined
  let timeout: ReturnType<typeof setTimeout> | undefined
  function cancelCheck() {
    if (check !== undefined) {
      video.cancelVideoFrameCallback(check)
    }
    check = undefined
    clearTimeout(timeout)
  }
  function clear() {
    cancelCheck()
    clearCanvas()
  }
  function watchSeek() {
    stop()
    cancelCheck()
    if (!hasFrames || codec.value !== 'av1' || document.hidden) {
      return
    }
    check = video.requestVideoFrameCallback(() => {
      cancelCheck()
      if (drawing && video.paused && !video.seeking) {
        refresh()
      }
    })
  }
  function checkPresentation() {
    if (check === undefined || mode === 'full' || video.seeking) {
      return
    }
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      if (
        mode === 'full' ||
        video.seeking ||
        video.ended ||
        video.readyState < 2 ||
        video.error ||
        document.hidden ||
        nativeFullscreen ||
        (video.getRootNode() as ShadowRoot).pictureInPictureElement === video
      ) {
        return
      }
      if (recoverAv1()) {
        status.textContent = '跳转后画面未更新，已切换至 H.264。'
      }
    }, 1000)
  }

  const observer = new ResizeObserver(([entry]) => {
    ;({ width, height } = entry.contentRect)
    // Entering portrait mode changes the viewport after we have measured the
    // canvas. Folding landscape controls can also resize just the reference.
    if (
      drawing &&
      axis === 'vertical' &&
      outputWidth === canvas.clientWidth &&
      outputHeight === canvas.clientHeight
    ) {
      controls.style.setProperty('--scene-height', `${height}px`)
      return
    }
    if (mode !== 'full') {
      refresh()
    }
  })
  observer.observe(viewport)
  button.addEventListener(
    'click',
    () => {
      panel.hidden = !panel.hidden
      syncPanel()
    },
    options,
  )
  function changeView() {
    status.textContent = ''
    syncPanel()
    refresh()
    checkPresentation()
  }
  function selectAxis(nextAxis: Axis, chosen?: SubtitleView) {
    const index = views[axis].findIndex(view => view === mode)
    axis = nextAxis
    mode = chosen ?? views[axis][index]
    panel.dataset.direction = axis
    axes.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.axis === axis)))
    modes.forEach((item, i) => {
      const view = views[axis][i]
      item.dataset.view = view
      item.setAttribute('aria-label', labels[view])
      requireElement(item, '[data-side]').textContent = labels[view].slice(0, 2)
    })
    reset.title = `恢复 ${defaults[axis]} 倍`
    changeView()
  }

  axes.forEach(item =>
    item.addEventListener('click', () => selectAxis(item.dataset.axis as Axis), options),
  )
  modes.forEach(item =>
    item.addEventListener(
      'click',
      () => {
        mode = item.dataset.view as SubtitleView
        changeView()
      },
      options,
    ),
  )
  function updateZoom() {
    factors[axis] = zoom.valueAsNumber
    syncPanel()
    refresh()
  }
  zoom.addEventListener('input', updateZoom, options)
  minus.addEventListener(
    'click',
    () => {
      zoom.stepDown()
      updateZoom()
    },
    options,
  )
  plus.addEventListener(
    'click',
    () => {
      zoom.stepUp()
      updateZoom()
    },
    options,
  )
  reset.addEventListener(
    'click',
    () => {
      zoom.value = String(defaults[axis])
      updateZoom()
    },
    options,
  )
  function refreshIfCropped() {
    if (mode !== 'full') {
      refresh()
    }
  }
  for (const event of [
    'loadeddata',
    'resize',
    'playing',
    'pause',
    'seeked',
    'ended',
    'enterpictureinpicture',
    'leavepictureinpicture',
    'webkitpresentationmodechanged',
  ]) {
    video.addEventListener(event, refreshIfCropped, options)
  }
  video.addEventListener(
    'webkitbeginfullscreen',
    () => {
      nativeFullscreen = true
      clear()
    },
    options,
  )
  video.addEventListener(
    'webkitendfullscreen',
    () => {
      nativeFullscreen = false
      refresh()
    },
    options,
  )
  video.addEventListener('seeking', watchSeek, options)
  video.addEventListener('seeked', checkPresentation, options)
  video.addEventListener('emptied', clear, options)
  video.addEventListener('error', clear, options)
  canvas.addEventListener(
    'contextlost',
    () => {
      if (drawing) {
        fallback()
      }
    },
    options,
  )
  document.addEventListener('visibilitychange', refresh, options)
  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect()
      clear()
    },
    { once: true },
  )
  syncPanel()
  function setView(view: SubtitleView) {
    if (view === 'full') {
      selectAxis(axis, view)
    } else if (views.vertical.some(item => item === view)) {
      selectAxis('vertical', view)
    } else if (views.horizontal.some(item => item === view)) {
      selectAxis('horizontal', view)
    } else {
      throw new RangeError('未知字幕视图')
    }
  }
  return { clear, setView }
}
