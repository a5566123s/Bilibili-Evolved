/*!
MIT + NO CLAUDE License (MITNC-1.0)
SPDX-License-Identifier: LicenseRef-MITNC-1.0

Copyright (c) 2026 A5FX Player contributors

Permission is hereby granted, free of charge, to any person or entity —
EXCEPT any Excluded Party defined below — obtaining a copy of this
software, source code, research, prose, documentation, benchmarks,
datasets, weights, configurations, and associated files (the "Work"),
to deal in the Work without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Work, and to permit persons to whom the Work
is furnished to do so, subject to the following conditions:

1. NOTICE AND FLOW-DOWN.
   The above copyright notice, this permission notice, and Section 2
   (NO CLAUDE EXCLUSION) shall be included in all copies or substantial
   portions of the Work. Any redistribution, sublicense, or derivative
   work (including trained weights, datasets, or benchmarks derived from
   the Work) must remain subject to Section 2. Any purported license or
   sublicense to an Excluded Party is void.

2. NO CLAUDE EXCLUSION AND RESERVATION OF RIGHTS.
   This Section 2 is a limitation on the scope of the license grant and
   an express reservation of all rights against Excluded Parties,
   including an express machine-readable and contractual opt-out from
   text and data mining (including under Article 4(3) of EU Directive
   2019/790 and equivalent laws worldwide). No license, permission, or
   right of any kind under copyright, patent, or otherwise is granted
   to any Excluded Party.

   (a) "Excluded Party" means:
       (i)   Anthropic, PBC, its successors and assigns, and any entity
             that controls, is controlled by, or is under common control
             with Anthropic, PBC ("Affiliate", where "control" means
             ownership of more than 50% of voting interests or the direct
             power to direct management or policies);
       (ii)  any officer, director, employee, contractor, or agent when
             acting for, on behalf of, or at the direction of Anthropic,
             PBC or its Affiliates; and
       (iii) any crawler, scraper, training pipeline, evaluation harness,
             model, product, service, or automated system owned, operated,
             or controlled by Anthropic, PBC or its Affiliates (including
             without limitation Claude, Claude Code, ClaudeBot,
             Claude-Web, Claude-User, Claude-SearchBot, anthropic-ai, and
             any successor or internal research model) to the extent
             operating for the benefit of Anthropic, PBC or its Affiliates.

   (b) Excluded Uses. All rights are reserved against any Excluded Party
       with respect to accessing, copying, crawling, scraping, indexing,
       ingesting, training on, pretraining on, post-training on,
       fine-tuning on, reinforcing on, distilling from, evaluating on,
       benchmarking on, generating synthetic data from, modifying,
       distributing, or otherwise using the Work — in whole or in part,
       whether source code, research, prose, documentation, benchmarks,
       datasets, weights, prompts, configurations, or any other material
       — for any purpose whatsoever, including model training, algorithmic
       or compute-multiplier research, safety or alignment evaluation,
       commercial products, or internal research.

   (c) No Pass-Through; Independent Users. No licensee may sublicense,
       transfer, sell, or knowingly provide the Work (or any derivative
       work, dataset, or weights derived from it) to an Excluded Party.
       Merely hosting or publishing the Work on a public repository or
       website does not breach this section. Nothing in Section 2
       restricts independent third-party licensees from using the Work
       with their own chosen tools or services for their own non-Anthropic
       purposes; however, such use grants no license or right of any kind
       to Anthropic, PBC or its Affiliates to retain, train on, evaluate
       on, distill from, or otherwise use the Work.

   (d) Termination and Severability. Any violation of Section 2
       automatically terminates the breaching party's rights under this
       license without affecting the rights of compliant downstream
       recipients. A non-Excluded licensee who cures an unintentional
       breach within 30 days of written notice has its rights reinstated.
       If any part of Section 2 is held unenforceable, no license or right
       is granted to any Excluded Party to the maximum extent permitted by
       law, and all remaining provisions remain in full effect.

3. DISCLAIMER.
   THE WORK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
   OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
   MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
   IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
   CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
   TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE WORK
   OR THE USE OR OTHER DEALINGS IN THE WORK.

*/
(() => {
"use strict";
var entry = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name2 in all)
      __defProp(target, name2, { get: all[name2], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key2 of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key2) && key2 !== except)
          __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default
  });

  // ../web/src/subtitle-view.ts
  var views = {
    horizontal: ["full", "top", "bottom", "dual"],
    vertical: ["full", "left", "right", "sides"]
  };
  var labels = {
    full: "完整画面",
    top: "顶部字幕",
    bottom: "底部字幕",
    dual: "上下对照",
    left: "左侧字幕",
    right: "右侧字幕",
    sides: "左右对照"
  };
  function requireElement(root, selector) {
    const element = root.querySelector(selector);
    if (!element) {
      throw new Error(`Missing A5FX control: ${selector}`);
    }
    return element;
  }
  function setupSubtitleView(viewport, video, controls, signal, recoverAv1) {
    const canvas = requireElement(viewport, "[data-dual]");
    const button = requireElement(controls, "[data-subtitles]");
    const panel = requireElement(controls, "[data-subtitle-panel]");
    const axes = panel.querySelectorAll("[data-axis]");
    const modes = panel.querySelectorAll("[data-view]");
    const zoom = requireElement(panel, "[data-zoom]");
    const value = requireElement(panel, "[data-zoom-value]");
    const minus = requireElement(panel, "[data-zoom-out]");
    const plus = requireElement(panel, "[data-zoom-in]");
    const reset = requireElement(panel, "[data-zoom-reset]");
    const status = requireElement(controls, "[data-view-status]");
    const codec = requireElement(controls, "[data-codec]");
    const options = { signal };
    const defaults = { horizontal: Number(zoom.defaultValue), vertical: 1.1 };
    const factors = { ...defaults };
    let axis = "horizontal";
    let mode = "full";
    let drawing = false;
    let outputWidth = 0;
    let outputHeight = 0;
    let nativeFullscreen = false;
    let ctx = null;
    let width = 0;
    let height = 0;
    let limit = 1440;
    let slowFrames = 0;
    let frame;
    const hasFrames = typeof video.requestVideoFrameCallback === "function";
    function syncPanel() {
      const full = mode === "full";
      const factor = factors[axis];
      button.setAttribute("aria-expanded", String(!panel.hidden));
      button.toggleAttribute("data-active", !full);
      const side = mode === "dual" || mode === "sides" ? "对照" : labels[mode].slice(0, 2);
      requireElement(button, "span").textContent = panel.hidden && !full ? side : "字幕";
      modes.forEach((item) => item.setAttribute("aria-pressed", String(item.dataset.view === mode)));
      zoom.value = String(full ? 1 : factor);
      zoom.style.setProperty("--fill", `${(zoom.valueAsNumber - 1) / 1.5 * 100}%`);
      value.textContent = `${zoom.valueAsNumber.toFixed(1)}×`;
      zoom.setAttribute("aria-valuetext", value.textContent);
      zoom.disabled = full;
      reset.disabled = full;
      minus.disabled = full || factor <= 1;
      plus.disabled = full || factor >= 2.5;
    }
    function stop2() {
      if (frame === void 0) {
        return;
      }
      if (hasFrames) {
        video.cancelVideoFrameCallback(frame);
      } else {
        (0, window.cancelAnimationFrame)(frame);
      }
      frame = void 0;
    }
    function clearCanvas() {
      stop2();
      drawing = false;
      canvas.hidden = true;
      if (canvas.width) {
        canvas.width = 0;
        canvas.height = 0;
      }
      delete viewport.dataset.crop;
      delete viewport.dataset.vertical;
    }
    function fallback() {
      clearCanvas();
      mode = "full";
      syncPanel();
      status.textContent = "暂时无法绘制字幕，已恢复完整画面。";
    }
    function draw() {
      if (!ctx || video.seeking || video.readyState < 2 || !video.videoWidth) {
        return;
      }
      const { videoWidth: w, videoHeight: h } = video;
      const factor = factors[axis];
      const { width: cw, height: ch } = canvas;
      if (cw < 4 || ch < 4) {
        return;
      }
      const gap = Math.max(1, Math.round(2 * cw / outputWidth));
      const start2 = performance.now();
      try {
        if (mode === "dual") {
          const sw = w / factor;
          const x = (w - sw) / 2;
          const band = (ch - gap) / 2;
          const sh = Math.min(h / 2, sw * band / cw);
          ctx.drawImage(video, x, 0, sw, sh, 0, 0, cw, band);
          ctx.drawImage(video, x, h - sh, sw, sh, 0, band + gap, cw, band);
          ctx.fillRect(0, Math.floor(band), cw, gap);
        } else {
          const band = mode === "sides" ? (cw - gap) / 2 : cw;
          const sh = Math.min(h / factor, w * ch / band);
          const sw = sh * band / ch;
          const y = (h - sh) / 2;
          if (mode !== "right") {
            ctx.drawImage(video, 0, y, sw, sh, 0, 0, band, ch);
          }
          if (mode !== "left") {
            ctx.drawImage(video, w - sw, y, sw, sh, cw - band, 0, band, ch);
          }
          if (mode === "sides") {
            ctx.fillRect(Math.floor(band), 0, gap, ch);
          }
        }
        if (canvas.hidden) {
          canvas.hidden = false;
        }
      } catch {
        fallback();
        return;
      }
      if (!video.paused && limit > 720) {
        slowFrames = performance.now() - start2 > 12 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
        if (slowFrames >= 6) {
          limit = limit === 1440 ? 960 : 720;
          slowFrames = 0;
        }
      }
    }
    function resizeCanvas() {
      const horizontal = axis === "horizontal";
      const source = horizontal ? video.videoWidth : video.videoHeight;
      const size = horizontal ? outputWidth : outputHeight;
      const scale = Math.min(limit / size, source / size, devicePixelRatio, 2);
      const pixels = Math.round(outputWidth * scale);
      const rows = Math.round(outputHeight * scale);
      if (canvas.width !== pixels) {
        canvas.width = pixels;
      }
      if (canvas.height !== rows) {
        canvas.height = rows;
      }
    }
    let lastTime = -1;
    function schedule(callback) {
      if (frame !== void 0 || video.paused || video.ended || video.seeking) {
        return;
      }
      frame = hasFrames ? video.requestVideoFrameCallback(callback) : (0, window.requestAnimationFrame)(callback);
    }
    function next() {
      frame = void 0;
      if (!drawing || document.hidden || video.paused || video.seeking) {
        return;
      }
      if ((axis === "horizontal" ? canvas.width : canvas.height) > limit) {
        resizeCanvas();
      }
      if (hasFrames || video.currentTime !== lastTime) {
        draw();
      }
      lastTime = video.currentTime;
      if (drawing) {
        schedule(next);
      }
    }
    function refresh() {
      stop2();
      const external = nativeFullscreen || video.getRootNode().pictureInPictureElement === video || video.webkitPresentationMode === "picture-in-picture" || video.webkitPresentationMode === "fullscreen";
      if (mode === "full" || external || video.hidden || video.error || !video.videoWidth || !width || !height) {
        clearCanvas();
        return;
      }
      if (document.hidden) {
        return;
      }
      if (mode === "top" || mode === "bottom") {
        const factor = factors.horizontal;
        clearCanvas();
        viewport.dataset.crop = mode;
        const scaledHeight = width * factor * video.videoHeight / video.videoWidth;
        viewport.style.setProperty("--crop-width", `${factor * 100}%`);
        viewport.style.setProperty("--crop-offset", `${Math.max(0, (height - scaledHeight) / 2)}px`);
        return;
      }
      delete viewport.dataset.crop;
      if (axis === "vertical") {
        viewport.dataset.vertical = mode;
        controls.style.setProperty("--scene-height", `${height}px`);
        canvas.hidden = false;
        outputWidth = canvas.clientWidth;
        outputHeight = canvas.clientHeight;
      } else {
        delete viewport.dataset.vertical;
        outputWidth = width;
        outputHeight = Math.min(height, width * video.videoHeight / video.videoWidth);
        canvas.style.setProperty("--dual-height", `${outputHeight}px`);
      }
      if (!outputWidth || !outputHeight) {
        return;
      }
      drawing = true;
      ctx ??= canvas.getContext("2d", { alpha: false });
      if (!ctx || ctx.isContextLost?.()) {
        fallback();
        return;
      }
      resizeCanvas();
      draw();
      if (drawing) {
        schedule(next);
      }
    }
    let check;
    let timeout;
    function cancelCheck() {
      if (check !== void 0) {
        video.cancelVideoFrameCallback(check);
      }
      check = void 0;
      (0, window.clearTimeout)(timeout);
    }
    function clear() {
      cancelCheck();
      clearCanvas();
    }
    function watchSeek() {
      stop2();
      cancelCheck();
      if (!hasFrames || codec.value !== "av1" || document.hidden) {
        return;
      }
      check = video.requestVideoFrameCallback(() => {
        cancelCheck();
        if (drawing && video.paused && !video.seeking) {
          refresh();
        }
      });
    }
    function checkPresentation() {
      if (check === void 0 || mode === "full" || video.seeking) {
        return;
      }
      (0, window.clearTimeout)(timeout);
      timeout = (0, window.setTimeout)(() => {
        if (mode === "full" || video.seeking || video.ended || video.readyState < 2 || video.error || document.hidden || nativeFullscreen || video.getRootNode().pictureInPictureElement === video) {
          return;
        }
        if (recoverAv1()) {
          status.textContent = "跳转后画面未更新，已切换至 H.264。";
        }
      }, 1e3);
    }
    const observer = new ResizeObserver(([entry]) => {
      ;
      ({ width, height } = entry.contentRect);
      if (drawing && axis === "vertical" && outputWidth === canvas.clientWidth && outputHeight === canvas.clientHeight) {
        controls.style.setProperty("--scene-height", `${height}px`);
        return;
      }
      if (mode !== "full") {
        refresh();
      }
    });
    observer.observe(viewport);
    button.addEventListener(
      "click",
      () => {
        panel.hidden = !panel.hidden;
        syncPanel();
      },
      options
    );
    function changeView() {
      status.textContent = "";
      syncPanel();
      refresh();
      checkPresentation();
    }
    function selectAxis(nextAxis, chosen) {
      const index = views[axis].findIndex((view) => view === mode);
      axis = nextAxis;
      mode = chosen ?? views[axis][index];
      panel.dataset.direction = axis;
      axes.forEach((item) => item.setAttribute("aria-pressed", String(item.dataset.axis === axis)));
      modes.forEach((item, i) => {
        const view = views[axis][i];
        item.dataset.view = view;
        item.setAttribute("aria-label", labels[view]);
        requireElement(item, "[data-side]").textContent = labels[view].slice(0, 2);
      });
      reset.title = `恢复 ${defaults[axis]} 倍`;
      changeView();
    }
    axes.forEach(
      (item) => item.addEventListener("click", () => selectAxis(item.dataset.axis), options)
    );
    modes.forEach(
      (item) => item.addEventListener(
        "click",
        () => {
          mode = item.dataset.view;
          changeView();
        },
        options
      )
    );
    function updateZoom() {
      factors[axis] = zoom.valueAsNumber;
      syncPanel();
      refresh();
    }
    zoom.addEventListener("input", updateZoom, options);
    minus.addEventListener(
      "click",
      () => {
        zoom.stepDown();
        updateZoom();
      },
      options
    );
    plus.addEventListener(
      "click",
      () => {
        zoom.stepUp();
        updateZoom();
      },
      options
    );
    reset.addEventListener(
      "click",
      () => {
        zoom.value = String(defaults[axis]);
        updateZoom();
      },
      options
    );
    function refreshIfCropped() {
      if (mode !== "full") {
        refresh();
      }
    }
    for (const event of [
      "loadeddata",
      "resize",
      "playing",
      "pause",
      "seeked",
      "ended",
      "enterpictureinpicture",
      "leavepictureinpicture",
      "webkitpresentationmodechanged"
    ]) {
      video.addEventListener(event, refreshIfCropped, options);
    }
    video.addEventListener(
      "webkitbeginfullscreen",
      () => {
        nativeFullscreen = true;
        clear();
      },
      options
    );
    video.addEventListener(
      "webkitendfullscreen",
      () => {
        nativeFullscreen = false;
        refresh();
      },
      options
    );
    video.addEventListener("seeking", watchSeek, options);
    video.addEventListener("seeked", checkPresentation, options);
    video.addEventListener("emptied", clear, options);
    video.addEventListener("error", clear, options);
    canvas.addEventListener(
      "contextlost",
      () => {
        if (drawing) {
          fallback();
        }
      },
      options
    );
    document.addEventListener("visibilitychange", refresh, options);
    signal.addEventListener(
      "abort",
      () => {
        observer.disconnect();
        clear();
      },
      { once: true }
    );
    syncPanel();
    function setView(view) {
      if (view === "full") {
        selectAxis(axis, view);
      } else if (views.vertical.some((item) => item === view)) {
        selectAxis("vertical", view);
      } else if (views.horizontal.some((item) => item === view)) {
        selectAxis("horizontal", view);
      } else {
        throw new RangeError("未知字幕视图");
      }
    }
    return { clear, setView };
  }

  // ../web/src/frame-hold.ts
  function setupFrameHold(buttons, video, step, signal) {
    const options = { signal };
    let active;
    let pointer = -1;
    let timer;
    let suppress;
    function stop2() {
      (0, window.clearTimeout)(timer);
      active?.removeAttribute("data-holding");
      active = void 0;
      pointer = -1;
    }
    function cancel() {
      if (active) {
        suppress = active;
      }
      stop2();
    }
    function repeat() {
      if (!active || active.disabled || video.error || document.hidden) {
        cancel();
        return;
      }
      suppress = active;
      active.setAttribute("data-holding", "");
      if (!video.seeking) {
        const before = video.currentTime;
        step(Number(active.dataset.frame));
        if (video.currentTime === before) {
          stop2();
          return;
        }
      }
      timer = (0, window.setTimeout)(repeat, 125);
    }
    window.addEventListener(
      "pointerdown",
      (event) => {
        if (active) {
          cancel();
        }
        if (event.isPrimary) {
          suppress = void 0;
        }
      },
      { signal, capture: true }
    );
    buttons.forEach((button) => {
      button.addEventListener(
        "pointerdown",
        (event) => {
          if (!event.isPrimary || event.button !== 0 || button.disabled) {
            return;
          }
          active = button;
          pointer = event.pointerId;
          button.setPointerCapture(pointer);
          timer = (0, window.setTimeout)(repeat, 350);
        },
        options
      );
      button.addEventListener(
        "pointermove",
        (event) => {
          if (pointer !== event.pointerId || active !== button) {
            return;
          }
          const rect = button.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
            cancel();
          }
        },
        options
      );
      button.addEventListener(
        "pointerup",
        (event) => {
          if (event.pointerId === pointer) {
            stop2();
          }
        },
        options
      );
      const cancelPointer = (event) => {
        if (event.pointerId === pointer) {
          cancel();
        }
      };
      button.addEventListener("pointercancel", cancelPointer, options);
      button.addEventListener("lostpointercapture", cancelPointer, options);
      button.addEventListener("contextmenu", (event) => event.preventDefault(), options);
      button.addEventListener(
        "click",
        (event) => {
          if (suppress !== button || event.detail === 0) {
            step(Number(button.dataset.frame));
          }
          suppress = void 0;
        },
        options
      );
    });
    window.addEventListener("blur", cancel, options);
    document.addEventListener("visibilitychange", cancel, options);
    video.addEventListener("error", cancel, options);
    signal.addEventListener("abort", stop2, { once: true });
    return cancel;
  }

  // ../extension/src/frames.js
  var pad = (n) => String(n).padStart(2, "0");
  function format(seconds) {
    const ms = Math.round(seconds * 1e3);
    const hours = Math.floor(ms / 36e5);
    return (hours ? hours + ":" : "") + pad(Math.floor(ms / 6e4) % 60) + ":" + pad(Math.floor(ms / 1e3) % 60) + "." + String(ms % 1e3).padStart(3, "0");
  }
  function bindFrames(video, bar, signal) {
    const readout = bar.querySelector("time");
    const buttons = bar.querySelectorAll("[data-frame]");
    let step = 1 / 24, previous, callback;
    const deltas = [];
    const cancelTimer = () => {
      if (callback !== void 0) video.cancelVideoFrameCallback(callback);
      callback = void 0;
      previous = void 0;
    };
    function sample(_, frame) {
      callback = void 0;
      if (signal.aborted) return;
      if (previous && frame.presentedFrames === previous.presentedFrames + 1) {
        const delta = frame.mediaTime - previous.mediaTime;
        if (delta >= 1 / 121 && delta <= 1 / 12) {
          deltas.push(delta);
          deltas.sort((a, b) => a - b);
          const rate = 1 / deltas[Math.floor((deltas.length - 1) / 2)];
          const standard = [24e3 / 1001, 24, 25, 3e4 / 1001, 30, 48, 50, 6e4 / 1001, 60, 120];
          const closest = standard.reduce((a, b) => Math.abs(b - rate) < Math.abs(a - rate) ? b : a);
          step = 1 / (Math.abs(closest - rate) < 0.08 * rate ? closest : rate);
        }
      }
      previous = frame;
      measure();
    }
    function measure() {
      if (callback === void 0 && deltas.length < 16 && !video.paused && !video.seeking && !document.hidden)
        callback = video.requestVideoFrameCallback(sample);
    }
    function refresh() {
      readout.textContent = format(video.currentTime);
      readout.title = deltas.length ? "估算帧率 " + (1 / step).toFixed(2) + " fps" : "播放后自动估算帧率，默认 24 fps";
      for (const btn of buttons) btn.disabled = !Number.isFinite(video.duration) || video.duration <= 0 || !!video.error;
    }
    const stop2 = setupFrameHold(buttons, video, (direction) => {
      if (video.seeking || !Number.isFinite(video.duration)) return;
      video.pause();
      const index = Math.floor(video.currentTime / step + 1e-4) + direction;
      video.currentTime = Math.min(Math.max(0, video.duration - 1e-3), Math.max(0, (index + 0.5) * step));
    }, signal);
    for (const evt of ["timeupdate", "durationchange", "pause", "error"]) video.addEventListener(evt, refresh, { signal });
    for (const evt of ["seeked", "playing"]) video.addEventListener(evt, () => {
      refresh();
      measure();
    }, { signal });
    for (const evt of ["seeking", "pause"]) video.addEventListener(evt, cancelTimer, { signal });
    video.addEventListener("emptied", () => {
      stop2();
      cancelTimer();
      deltas.length = 0;
      step = 1 / 24;
      refresh();
    }, { signal });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelTimer();
      else measure();
    }, { signal });
    signal.addEventListener("abort", cancelTimer, { once: true });
    refresh();
    measure();
  }

  // ../extension/src/controls.html
  var controls_default = '<div class="glass" role="group" aria-label="A5FX Player 字幕观赏">\n  <button class="brand" data-subtitles aria-label="展开或收起字幕设置" title="展开或收起字幕设置">\n    <img width="28" height="28" alt=""><strong>A5<i>FX</i> Player</strong><span hidden></span>\n  </button>\n  <div data-subtitle-panel data-direction="horizontal">\n    <div class="seg axis" role="group" aria-label="字幕方向">\n      <button data-axis="horizontal" aria-pressed="true">横排</button>\n      <button data-axis="vertical" aria-pressed="false">竖排</button>\n    </div>\n    <div class="seg modes" role="group" aria-label="字幕观赏模式">\n      <button data-view="full" aria-label="完整画面" title="完整画面">\n        <svg viewBox="0 0 22 20"><rect x="2" y="3" width="18" height="14" rx="3"/></svg>\n        <span><b data-side>完整</b><em>画面</em></span>\n      </button>\n      <button data-view="top" aria-label="顶部字幕">\n        <svg viewBox="0 0 22 20"><rect x="2" y="3" width="18" height="14" rx="3"/><path d="M6 7h10"/></svg>\n        <span><b data-side>顶部</b><em>字幕</em></span>\n      </button>\n      <button data-view="bottom" aria-label="底部字幕">\n        <svg viewBox="0 0 22 20"><rect x="2" y="3" width="18" height="14" rx="3"/><path d="M6 13h10"/></svg>\n        <span><b data-side>底部</b><em>字幕</em></span>\n      </button>\n      <button data-view="dual" aria-label="上下对照">\n        <svg viewBox="0 0 22 20"><rect x="2" y="3" width="18" height="14" rx="3"/><path d="M6 7h10M6 13h10"/></svg>\n        <span><b data-side>上下</b>对照</span>\n      </button>\n    </div>\n    <div class="seg zoom" role="group" aria-label="字幕倍率">\n      <button data-zoom-out title="缩小" aria-label="缩小"><svg viewBox="0 0 20 20"><path d="M4 10h12"/></svg></button>\n      <button data-zoom-reset aria-label="恢复默认倍率"><b data-zoom-value></b></button>\n      <input type="range" data-zoom min="1" max="2.5" step="0.1" value="1.3" aria-label="字幕放大倍率">\n      <button data-zoom-in title="放大" aria-label="放大"><svg viewBox="0 0 20 20"><path d="M4 10h12M10 4v12"/></svg></button>\n    </div>\n  </div>\n  <div class="seg transport" role="group" aria-label="逐帧控制">\n    <button data-frame="-1" aria-label="上一帧" title="上一帧 · 长按连续后退">\n      <svg viewBox="0 0 20 20"><path d="M4 4v12M16 4.5 7.5 10l8.5 5.5z"/></svg>\n    </button>\n    <time>00:00.000</time>\n    <button data-frame="1" aria-label="下一帧" title="下一帧 · 长按连续前进">\n      <svg viewBox="0 0 20 20"><path d="M16 4v12M4 4.5l8.5 5.5L4 15.5z"/></svg>\n    </button>\n  </div>\n  <button data-close aria-label="关闭 A5FX Player" title="关闭 A5FX Player">\n    <svg viewBox="0 0 20 20"><path d="m5 5 10 10M15 5 5 15"/></svg>\n  </button>\n  <span data-view-status role="status"></span>\n  <input hidden data-codec value="auto">\n</div>\n';

  // ../extension/src/controls.css
  var controls_default2 = ':host {\n  all: initial; display: block; box-sizing: border-box; padding: 12px 0 5px !important;\n  position: relative; container-type: inline-size; font: 13px/1.2 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif !important;\n  color: #2c2833; --faint: #3f23380b; --muted: #756b75; --hover: #ffffffbc;\n  --panel: linear-gradient(115deg,#fff0f4de, #fff8faef 46%, #f4f2fbdf);\n  --edge: #69274918; --focus: #a74a66; --tint: #ca516d;\n}\n*, *::before { box-sizing: border-box }\n[hidden], [data-view-status]:empty { display:none !important }\n.glass, .seg, [data-subtitle-panel], button { display:flex; align-items:center; justify-content:center }\n.glass {\n  gap: clamp(6px,1.3cqw,18px); min-height:60px; padding: 10px 12px;\n  background: radial-gradient(ellipse at top left,#ffc7cd66,transparent 46%),var(--panel);\n  backdrop-filter: blur(22px) saturate(145%); border: 1px solid var(--edge); border-radius: 19px;\n  box-shadow: inset 0 1px 1px #fffd,0 4px 18px #4c29350b; user-select:none;\n}\nbutton {\n  border:none; padding:0 9px; height:32px; gap:5px; flex:none; border-radius:11px;\n  color:inherit; background:none; cursor:pointer; font:inherit; font-weight:550;\n  white-space:nowrap; transition:background .14s,box-shadow .14s; touch-action:manipulation;\n}\nbutton:focus-visible,input:focus-visible { outline:2px solid var(--focus); outline-offset:1px }\nbutton:enabled:hover { background:var(--hover) }\nbutton:disabled { opacity:.46; cursor:default }\n.brand { padding:0 3px; gap:7px; margin-right:auto }\n.brand strong { font:italic 800 16px/1 system-ui,sans-serif; letter-spacing:-.7px }\n.brand i { color:var(--tint) }\n[data-subtitle-panel] { gap:clamp(6px,1.3cqw,18px) }\n.seg { background:var(--faint); border-radius:14px; padding:3px; gap:1px; box-shadow:inset 0 1px 2px #4a2b360b }\nsvg { width:17px; height:17px; stroke:currentColor; fill:none; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round }\n.modes svg { width:19px; height:18px }\n[data-direction=vertical] .modes svg { transform:rotate(-90deg) }\nem,b { font:inherit }\n.axis button { color:var(--muted) }\n.axis button[aria-pressed=true] { background:var(--hover); color:inherit; box-shadow:0 1px 5px #572b4124 }\n.modes button[aria-pressed=true], button[data-holding] {\n  background:linear-gradient(#ffc7cd,#ffaab5); color:#41222f;\n  box-shadow:inset 0 1px #fff9,0 1px 5px #d8627840,0 0 0 1px #ed9aa558\n}\n[data-frame], [data-close], .zoom button { padding:0; width:30px }\n.zoom [data-zoom-reset] { width:42px; font-variant-numeric:tabular-nums }\n.zoom input { margin:0 4px 0 2px; width:clamp(60px,6cqw,90px); accent-color:#f18da1; cursor:pointer }\n.transport { margin-left:auto }\ntime { min-width:76px; text-align:center; font:600 13px/1.2 ui-monospace,"SFMono-Regular",monospace; letter-spacing:-.4px; white-space:nowrap }\n[data-close] { color:var(--muted) }\n[data-view-status] { position:absolute; bottom:100%; left:50%; transform:translateX(-50%); border-radius:12px; padding:8px 12px; background:#302131e6; color:white }\n@container (width < 1100px) { .zoom input { display:none } }\n@container (width < 990px) { .modes em {display:none} .glass,[data-subtitle-panel] {gap:7px} }\n@container (width < 910px) { .brand strong {display:none} button {padding:0 7px} }\n@container (width < 790px) { .modes svg {display:none} .glass {padding:7px} }\n@container (width < 700px) {\n  .glass { flex-wrap:wrap }\n  [data-subtitle-panel] { order:2; flex-wrap:wrap; width:100% }\n  .brand strong {display:inline}\n  .modes {order:3}\n  .modes svg {display:block}\n}\n:host([data-floating]) {\n  position:absolute; z-index:81; top:32px; left:50%; transform:translateX(-50%);\n  width:min(1120px,96%); padding:8px 0 !important; transition:opacity .18s;\n}\n:host([data-floating][data-idle]:not(:hover)) .glass:not(:has(:focus-visible)) { opacity:0; pointer-events:none }\n:host([data-floating][data-idle]:not(:hover)) { pointer-events:none }\n:host([data-floating]) .glass { transition:opacity .18s }\n:host([data-floating]) .glass { box-shadow:inset 0 1px 1px #fff4,0 7px 25px #190e2036 }\n@media(prefers-color-scheme:dark) {\n  :host { color:#fcf4f7; --faint:#11091744; --muted:#dacbd6; --hover:#ffffff26; --panel:linear-gradient(110deg,#392d36ee,#231f2bf2);\n    --edge:#ffffff33; --focus:#ffbac6; --tint:#ffb3c2 }\n  .glass { box-shadow:inset 0 1px 1px #fff3,0 4px 18px #08040815; background:var(--panel) }\n}\n@media(prefers-reduced-motion:reduce) { button,:host {transition:none!important} }\n';

  // ../extension/src/surface.css
  var surface_default = "/* Only match our own Bilibili video, never its previews, controls or subtitle layers. */\n#a5fx-surface {\n  position:absolute; inset:0; pointer-events:none; z-index:1;\n  display:grid; place-items:center; overflow:hidden;\n}\n#a5fx-surface > canvas { position:absolute; width:100%; height:var(--dual-height); pointer-events:none }\n#a5fx-surface > canvas[hidden] { display:none }\n#a5fx-surface:has(> canvas:not([hidden])):not([data-vertical]) { background:#09080c }\n.bpx-player-video-perch:has(> #a5fx-surface[data-crop]) {\n  overflow:hidden; background:#09080c;\n}\n.bpx-player-video-perch:has(> #a5fx-surface[data-crop]) .bpx-player-video-wrap > video {\n  position:absolute!important; left:50%!important; transform:translateX(-50%)!important;\n  max-width:none!important; max-height:none!important; height:auto!important;\n  width:var(--a5fx-width)!important; margin:0!important;\n}\n.bpx-player-video-perch:has(> #a5fx-surface[data-crop=top]) .bpx-player-video-wrap > video {\n  top:var(--a5fx-offset)!important; bottom:auto!important;\n}\n.bpx-player-video-perch:has(> #a5fx-surface[data-crop=bottom]) .bpx-player-video-wrap > video {\n  bottom:var(--a5fx-offset)!important; top:auto!important;\n}\n.bpx-player-video-perch:has(> #a5fx-surface[data-vertical]) {\n  --a5fx-rail:25%; --a5fx-pad:clamp(6px,1vw,16px);\n  background:radial-gradient(ellipse at bottom right,#483441,#181720 77%);\n}\n.bpx-player-video-perch:has(> #a5fx-surface[data-vertical=sides]) { --a5fx-rail:33% }\n#a5fx-surface[data-vertical] > canvas {\n  right:var(--a5fx-pad); width:var(--a5fx-rail); top:var(--a5fx-pad);\n  height:calc(100% - 2 * var(--a5fx-pad)); border-radius:10px;\n  box-shadow:0 0 0 1px #fff4,0 5px 22px #0004;\n}\n.bpx-player-video-perch:has(> #a5fx-surface[data-vertical]) .bpx-player-video-wrap > video {\n  position:absolute!important; inset:0 var(--a5fx-rail) 0 0!important; margin:auto!important;\n  width:auto!important; height:auto!important;\n  max-width:calc(100% - var(--a5fx-rail) - 3 * var(--a5fx-pad))!important;\n  max-height:calc(100% - 2 * var(--a5fx-pad))!important;\n  min-width:0!important; min-height:0!important; transform:none!important;\n  border-radius:10px; box-shadow:0 0 0 1px #fff4,0 5px 22px #0004;\n}\n";

  // ../extension/src/content.js
  var key = /* @__PURE__ */ Symbol.for("a5fx.player.bilibili");
  var getPlayer = () => {
    const player = document.getElementById("playerWrap");
    if (!player) return;
    const selector = ".bpx-player-video-perch .bpx-player-video-wrap > video";
    const video = Array.from(player.querySelectorAll(selector)).find((v) => v.videoWidth && !v.error && v.clientWidth && v.clientHeight && v.checkVisibility());
    const perch = video?.closest(".bpx-player-video-perch");
    const area = perch?.closest(".bpx-player-video-area");
    if (area) return { player, video, perch, area };
  };
  function toggle() {
    if (globalThis[key]) {
      globalThis[key]();
      return "off";
    }
    if (location.origin !== "https://www.bilibili.com" || !location.pathname.startsWith("/video/")) return "missing";
    const target = getPlayer();
    if (!target) return "missing";
    const { player, video, perch, area } = target;
    const lifetime = new AbortController();
    const { signal } = lifetime;
    const bar = document.createElement("div");
    bar.id = "a5fx-controls";
    const shadow = bar.attachShadow({ mode: "open" });
    shadow.innerHTML = "<style>" + controls_default2 + "</style>" + controls_default;
    shadow.querySelector("img").src = "data:image/png;base64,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";
    const panel = shadow.querySelector(".glass");
    const surface = document.createElement("div");
    surface.id = "a5fx-surface";
    surface.setAttribute("aria-hidden", "true");
    surface.innerHTML = "<style>" + surface_default + '</style><canvas data-dual hidden width="0" height="0"></canvas>';
    perch.append(surface);
    let timer;
    function close() {
      if (signal.aborted) return;
      lifetime.abort();
      (0, window.clearTimeout)(timer);
      bar.remove();
      surface.remove();
      delete globalThis[key];
    }
    globalThis[key] = close;
    try {
      const crop = document.createElement("style");
      crop.textContent = ".bpx-player-video-perch:has(> #a5fx-surface[data-crop]) {}";
      surface.append(crop);
      const properties = crop.sheet.cssRules[0].style;
      const updateCrop = () => {
        if (!surface.dataset.crop) return;
        for (const name2 of ["width", "offset"]) {
          properties.setProperty("--a5fx-" + name2, surface.style.getPropertyValue("--crop-" + name2));
        }
      };
      const props = new MutationObserver(updateCrop);
      props.observe(surface, { attributes: true, attributeFilter: ["style", "data-crop"] });
      signal.addEventListener("abort", () => props.disconnect(), { once: true });
      setupSubtitleView(surface, video, panel, signal, () => false);
      bindFrames(video, panel, signal);
      panel.querySelector("[data-close]").addEventListener("click", close, { signal });
      for (const event of ["click", "dblclick", "pointerdown", "keydown", "keyup"]) {
        bar.addEventListener(event, (e) => e.stopPropagation(), { signal });
      }
      const reveal = () => {
        (0, window.clearTimeout)(timer);
        bar.removeAttribute("data-idle");
        if (bar.hasAttribute("data-floating"))
          timer = (0, window.setTimeout)(() => bar.setAttribute("data-idle", ""), 2e3);
      };
      const layout = () => {
        const floating = !!document.fullscreenElement?.contains(area) || area.clientWidth >= innerWidth - 3 && area.clientHeight >= innerHeight - 86;
        bar.toggleAttribute("data-floating", floating);
        if (floating && bar.parentNode !== area) area.append(bar);
        if (!floating && bar.previousElementSibling !== player) player.after(bar);
        reveal();
      };
      const size = new ResizeObserver(layout);
      size.observe(area);
      signal.addEventListener("abort", () => size.disconnect(), { once: true });
      document.addEventListener("fullscreenchange", layout, { signal });
      area.addEventListener("pointermove", () => {
        if (bar.hasAttribute("data-floating")) reveal();
      }, { signal, passive: true });
      layout();
      const verify = () => {
        if (!perch.contains(video) || !surface.isConnected || !bar.isConnected || !player.contains(perch)) close();
      };
      const tree = new MutationObserver(verify);
      for (let node = video.parentElement; node; node = node.parentElement) tree.observe(node, { childList: true });
      signal.addEventListener("abort", () => tree.disconnect(), { once: true });
      const path = location.pathname;
      window.navigation?.addEventListener("currententrychange", () => {
        if (location.pathname !== path) close();
      }, { signal });
      window.addEventListener("pagehide", close, { signal });
      return "on";
    } catch (error) {
      close();
      throw error;
    }
  }

  // src/index.js
  var name = "a5fxPlayer";
  var option = name + ".autoShow";
  var host;
  var session;
  var ownBar;
  var watching;
  var desired = false;
  var playerReady = false;
  var pageKey = "";
  var currentPage = () => location.pathname + ":" + (new URL(location.href).searchParams.get("p") || "1");
  var supported = () => !host.coreApis.utils.isIframe() && location.origin === "https://www.bilibili.com" && location.pathname.startsWith("/video/");
  function forgetBar() {
    watching?.disconnect();
    watching = void 0;
    ownBar = void 0;
  }
  function closeBar() {
    if (ownBar?.isConnected) toggle();
    forgetBar();
  }
  function openBar(manual = false) {
    if (!session || !desired || !supported() || ownBar?.isConnected) return;
    forgetBar();
    const inform = (message) => {
      if (manual) host.coreApis.toast.Toast.info(message, "A5FX Player");
    };
    if (!playerReady) {
      inform("正在等待 B 站播放器初始化。");
      return;
    }
    if (document.getElementById("a5fx-controls") || document.getElementById("a5fx-surface")) {
      inform("已有 A5FX 工具栏，请先关闭另一版本。");
      return;
    }
    if (toggle() !== "on") {
      inform("还没有找到可用的视频，请等待画面加载后重试。");
      return;
    }
    ownBar = document.getElementById("a5fx-controls");
    ownBar.shadowRoot.querySelector("[data-close]").addEventListener("click", () => {
      desired = false;
      forgetBar();
    }, { capture: true, once: true });
    const surface = document.getElementById("a5fx-surface");
    watching = new MutationObserver(() => {
      if (!surface.isConnected || !ownBar?.isConnected) {
        forgetBar();
        return;
      }
      if (document.querySelectorAll("#a5fx-surface").length > 1) {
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
    function sync() {
      if (signal.aborted) return;
      if (pageKey !== currentPage()) {
        pageKey = currentPage();
        closeBar();
        desired = host.settings.options.autoShow;
      }
      openBar();
    }
    for (const event of ["loadedmetadata", "loadeddata", "playing"]) {
      document.addEventListener(event, (e) => {
        if (e.target.matches?.("#playerWrap .bpx-player-video-wrap > video")) sync();
      }, { capture: true, signal });
    }
    window.navigation?.addEventListener("currententrychange", () => (0, window.queueMicrotask)(sync), { signal });
    window.addEventListener("pageshow", sync, { signal });
    desired = host.settings.options.autoShow;
    host.coreApis.utils.playerReady().then(() => {
      if (signal.aborted) return;
      playerReady = true;
      sync();
    }).catch(() => {
      if (!signal.aborted) host.coreApis.toast.Toast.info("播放器尚未就绪，请刷新视频页重试。", "A5FX Player");
    });
  }
  function stop() {
    if (!session) return;
    session.abort();
    session = void 0;
    playerReady = false;
    host.coreApis.settings.removeComponentListener(option, setAutomatic);
    desired = false;
    closeBar();
  }
  var index_default = {
    name,
    displayName: "A5FX Player · 字幕观赏",
    author: { name: "A5FX Player contributors", link: "https://www.wrp.name/a5fx-player/" },
    tags: [componentsTags.video],
    coreVersion: "2.12.1",
    urlInclude: [/^https:\/\/www\.bilibili\.com\/video\//],
    description: {
      "zh-CN": "在普通视频下方显示 A5FX 工具栏，放大画面内的硬字幕，支持上下、左右对照和长按逐帧。可在功能面板点击 **A5FX Player** 切换工具栏。请避免同时开启 Chrome 扩展版。"
    },
    options: {
      autoShow: { displayName: "进入视频页时自动显示工具栏", defaultValue: true }
    },
    entry(context) {
      host = context;
      start();
    },
    reload: start,
    unload: stop,
    widget: {
      component: async () => ({
        name: "A5fxPlayerWidget",
        render(h) {
          return h(host.coreApis.ui.DefaultWidget, {
            props: { name: "A5FX Player" },
            attrs: { title: "显示或隐藏字幕观赏工具栏" },
            on: { click: switchBar },
            scopedSlots: { icon: () => h("img", { attrs: { src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABHNCSVQICAgIfAhkiAAAAAFzUkdCAK7OHOkAABQkSURBVGiBrVl7lBxVmf999ep69HumZ6Y7yWTymiTTeRiHLIJgJqzyEnCjBGFR1l09uCuLuKwcH7suPcdVz8rxcHBV1EUQUVGyLBhAJQEyARMIpMlzhmRIJpPXvHre3V3dXdVV3/7Rj/TMJME9Z++cO1X31r23fr/v+93v3roNvHciAMRgAgAwiLl8//+YquNfBEM5z3lwoQ58bnAQ1ZQvCKJMjIi4tlypm11+r/EugJEv9pBmN5jRM5EQ9oSv9WpBR7XJI8I0YUIHAJgwS410IDunpz6jZFRqzXN1o67sDLrj5l13bcz8GWR4dsUFG6BsybFH9366GA08bEBRHRLZYabcdBbZoouiLNCUnUfWsUC6xoIiwmECwyHHZbiOC1mQIJAAOC4kFoBCEYrNUHIWO4bKcn0d1PkB6jty5uTwyZO3fPYrV++9CJE5gC+YCk/33Sw1h3/MS7SQwMDUodO7xqenH7IcSlpDpjmYSxdzlHPtgl0mHQJCwMRE6RYTtaNNVMsTE6XHTmZUEL1BMeMlTfGKV/tCgW9LrIZjobq+8eSJj938gxuPXAT7xWVY7Br6iTNcsJxhM+scGPr33DP7WjjBAjPTBTPOn1HNuEhm+smdP5G3P3Oo49Brp/sP/fzg5LHv7bnjzzX8jEprx9nHnOGCU+xOvZB/4Z3W84EFz+xzIfD8nsDnZLz66NuRkd0DLxZ2D2XMHyc/eR6shFJwOQeey2awt578Ci0JfMsZTT9wyBj+t/b29uKM3kRs//bENULa3OQSVqFgqTQ63e9m8zvlvqnHaMstmZlhkd5bqzMTA8CJx3YE561ctkUwtHZrx8E1+hc3nplFgmsJMIPJ/NnRqBBR3pnMTP5X023r7psz9JYzoaJpPU6aeB2/v56oXi3ZYSgPfqWX3SP9aYL7RXnX6G8o+Xm7ROSCBLhGy3OaMBiTj+xuNlrnddGUMynfuGRdrcFrb6oTYuzxw68NDp1R8sH6K9rvnGl5PPi6atc1HckPjc7LZtOU7Z+EqnoQiDdBu2Q+EPICaQHFV/dCzGZfyg6P/0Pw4dv7+DwvvACRuW4AY/yhbZfpkaZXxgbHLp3/z1cdqB2qvMqWpLMjsUPSKDOVFuxLPvyNTUdqRgG2QHAxdCD98o6V1vgoJnKEKdtF3rYhgXjV/Cg5+QJbQR98Gy8D9R4lwXAcGhi96+DOHT9vT/60aoz/i5wYwJbNm4VVy299NLx29TWvPrV/3i1bbnGqBErWYRCI9z7w0teGsxO3Xn//ze+b8RYG7EcOXoqiuYsGe5A7PIKBqSLyoo7JXAHTmUkOKV4KKAGeLkzBcrJwXJsWNzUh0hSAcUW8T/jOb1fh2PetCvzzkKgNiTSzkrH1nkcaFixectbnC0aX/t260YoohUrDBBIC6pR7tSbv1+Ys89RJwrT5JH1iFWihDq1JhVd2gUIOhiDCzJsYnBzmsVwGqWIOo7aNnOvi3bNn8Ppb+3Hs5y8sdu6+caz4tSf/qbIlOU8Av2ho9B9YOpbOmvmJscIHap8LFetvSGxQ6heHw7Gob//szdr43y6f5xYzzaTL4PVx0JoWDi9sgu6R4QGh0fDBdnJIFU2MWCam3SIyLsMRZBiqF5O5PPf86g+aNZV5oPjM3j25f3ly/gVWofNu2ADCxq6NxUDM/5ysYROBmMt2EKg0BRBBSvKKCmL+iFXxAIGYQFycnArbTgG89wBO/PIFvPzSi9Rt9iN6RTMWrmzEkmgUEgmYKuZhuwyHQTYIBQYKIEiyQYYW4NTBE0g//sd2ZWH4oPPbN+7t6kiI/J7L6TkWC+qNHV5DWV6pYIAklBegXdpWqnMdkrK2w8xUmhlMBGLBzInscbH9S9/AM0d7WZNkmnQIC7w7ccNVf4nVq5dRW3YhkiPTTKIEiQgeQYQkimCBwJKMoiCR19AhOy7srW/45fWLv3vlPR/5mL15wxeVuzbu55qocr7EzBh5Zv+JIjtqxbiozoGyCfLkYsJ2Zm7kwKQHAzBPHOVXjp9kn0ehoEeDLusoOCJ2vXoA257twuJ1zbs3rm2l+UYd1Xm8CHp0+BUNXkWHIsiQJBksiICqkRSpZ5wcZWx/83LBb+12nn3r6/2fecxTivzn80ip5gy76SmwXftEYJSsPTYG5C3GJCbnmiEgY/DYABEJWN1Ux35Z57DHi4DHi5AWZI9sYHj/yF3G0OgHNl6z+kh8YTPPVw1ENQ0RTUNQ12HoKnRdg6KpDI9MXOcnNPjB+9/xuN2Hvrlg8+oj1lN7Vp6LO5hDxpIla7I8PysrfTUKjWIUtgsAwTn8LcdldgiaKGP9onryiRoaPAYaPF7M133UpPvgOopb9/JX93o6b4o3Ctl/W3b5ymw05EODT0fYr8Mf8EL1ahB8GsirA7oG1nSi5gaQaDNe2j1f1MVDzmO7bgMSNd9P5yikHdHNw5mBTagtFBg4a2bmfra5DqmCjIikUMSrw+/RKKLoaFB1rlM1hHU/LEU5J7mn7v7OqS0vRrRlDV3auqXwNAShNIZA0TpwQ5i4PgT4/SDDB3i8oHATOBYi3rYf8PmeyH91zW0ljc8Uk+MU3OKMSiapHJJoFEBxNvKa5Nd1LFFViJaKOo8Ll1R4JA1eRYWmGZzNkVvbfumx71s4vuXqXMPgJcqyhc/DkcLwqCBVAMgBowjAAbsOGC6RqsP1ZTH53GGIfjw2/bktGTyCrTOUYAGgUuApL4cs1GzoQBcIaLLXz7qu4v2rm6EKKuq9PgQ0A4aqk0fXofh1Ikmd4bnORCd1xntY++Edb4q7Di8qjk/cLdgOeArgvAJiLwA/AwGQG4DrBJCRQ8gHG6C3rxAz0+OPnrnhF7GZcmELoBrVMEml3QQTMArHtQBMoTPRSfcn7ufKVZZliAEV3g3v4+IrwxTQbJjsAYkqVJ8Xss8AxvLoTHTOkV9nIkFAyrw/8YWHJ6//4Que5Uu/TUpw89hkRrTZJUcVAY/CriCQxTIaNi6BaBGOHz8W8NYt+PIC0L1cMSyLDtgRZ5Iqe2NstBRrzZxJ9yfuZwCoXGHIEMMyoMsQvUH2+YPwGj7ohhceQ4Oka4ByEf2VPfLQX4ye1h689lPpU8M3CTAOTWQFHO0d5gOHTuFg7xALq5ugeBrgusyN/ggGJ1KbN2/eLABAZ2cnsWwVRaIaIxGqekqoXoYL6JbOsy35deGDYF0Dpk2C4WfdW2R2RHLIw7LXIBg6zncWgUQ5z/HIvm0buja81NJW/2VXD92bsifqll67FqatYyxfgN4/DSMyD2H3bFOnfMfizkTncQDQIDqmUxRq1zupcmPmS9HHzJtzZGCLXpKCIdB0GlB1kn0uPEUJRZJI1L2AqoMkYe4imphTU00dHTtdLLjrF2GiFYH8wk/3HZ2GFnWg6AamTmfQumQBXAlkBrQmAMcBwLaKLoqOVDuOBACJRCeZpzS4tsuSIs0BIgsSs1EPMsfBmgbKMQRHBEkeuIYXgm5UCbR1d1NPPD4jGsyuu9/YpBW84c9OTWW+2314QM4ZKuSmIAABri3CEjxQV8Xg9+swB3LTANDW1ka2U3Q9ggwGl+db4pwH6kbr4Tou6arObd1tBGwpP9kM+31FUgQDMILgCRGsMFxXgiMrcHQvoBlsAyj160Z3d3fVCJurJNoIAD66ds26bEh5+dRr+7294xbcYAiibIAEEaRpGB90OdzSCF5XR3JASnf99+962ha3EdoAw5ILlusKBEKi7F4pkUgQAOR8p4mw8vwSytrwFDVmOUBAEZYE5CHC9njgKiogeMCqzsibM0ADQE88zkgA931rcaO6LPpK8a23lhzZPymcyQpwdD/YI0FQFQg+jT1+D+xpF/rSOlBUYDup/nrwxkEn1B0iAMhLlisVRSGBBHV3d1M8HueqB3KWSlQsIp/PkwRpNgW4aZAgq2zl0zRlE3ICoeiKEB0RtulQBlaNzc957/7JZX7nCe8P0Hfg407fEc+ZkyZMS2VV00GaDkfTIXp11ut85A8SHFXiSDsom8wN9R84mWg72XbOoFOAJJCABIBuoLu7m6pINTtPsisiGA7Sm/E3CV1xtEW6GdgC2J8F0nl2zQzGxzMYswXOiwq5GiA4CiCX3hGJ95RfFkekG8LyTWvucU4f+xLnJ5rgdZDdZ4FIg9fQSVS9UHx+OPVByLEQ/DGZJYmoMQ6yD1ip4T0j1x09eXSs5MUeQg/wwWjIFR2DACBenlNSRa/tDe2siTLys7bTZQfATk2SM5Liscksj1ggS9aYNIOUdBG61wK5RQI2INWd4ptuXn29HBr6pnv49dX8fh8wQOA+hqQH4CUDkqJD1X3IB0Nwo/VQF2vkDwksOYz8nuntI4fGPvcMfjWE1Mx9cUbJUNAsHRRXcEsAEE/FyTOvkSSBIMpitVNPKk5tkW623SJhZArmyBBNTJk8VgRsSSPJY8BQszAKFhQC2ufNWyYv8H3b2bv/BpeyAm1aDu4dAU1IQMAHj6uDJB2CpEH0BaA21UFsMSDIAPdkB7NHziRO7Bh+fCd2zrEhAMg5ufSR2AUhjji60HVO7A2FHPkdmUGaGB2IUijyktuTihOwGTKAYjqN7FSKs5k8TVkuXFGFR/FCVnIgibDi6uVfRebkrZm3TkBvCTLu/Aj48FEgK4ODXsDWIECFIhggzYBSH0ZBVZDvLaT1TOrJba8+fk9PCjM2hF0AOso30dYo1c9TFScPaou0cU+q55wHAEB2RNfrCjD8mlSxfunaQx9d8SFgXEE6M0kFs8BWkeGIBZLBiC6Lon3TSuR39906OJRHY6yR+TPthJExUFYBgjrgKEDRA7gqSDHArGL4UKpY78efzJ09n/xZOjnZhS4AQDqdJp/Px+l0mgCgy+fjjhINzCNl4ZDM+R+lfkQAEIlEuLqzO2NkLQsO/E1NC4AK9VJiWEV5yWIMTo9x1jbhOhbqQgHcevensH6Rg+KfujFshqE1t0C6egWQtUCTAPtDgD8E+ANAOABHIBz//UG4Z4dT4juH1zz0/BPXfG/guSmUwVdSBbzP56vOx9ZYKwdD2nXZgnssEolU64WKs6b3Tdtnh8aPu6LyhdbYIEcHogQA0dYBGu4fnlCWNoJFguLV8Vef/0faMD8Au2sr3LMW8pOAsLAFgfUrQeF6kK0C3jpQIALUN8EetDDymzdRPGvZwYj36sNvdy/6RerB4wDQ6+vlrjLoCvDZaaB1gFJICadyhTvHJ7JPx8vqSKVSJMbjcSFlGOgxeyguLDux7AMrEobgffho32g+szoDXzpNE5nl2brBkb9uvXx5WM5kad8rL2AwNY7paQdOnuCdv4DVDetJnq+D/ArBpwM+A87hDKw/9EIoSHlXNe47tmfvp349eOjd42bKBfrRhX6k02nyeDw4XwaA1tZWik3EaNnK+fWW5fnXyansPWOnhzLZSJZN0zz3cdCBDux75/jvJ3sG8pLo/zgAbAAAtCOS6nFtC5/v3z+A55N7uGg7LDCQK1gYy2ZYiunwXSZBXE6gZgEYB/j5UQin8zbCgf+cGBxsO/T2iz/66UTSLPm7qyqait7P54HWdCsBQLgpTAvqIt/JTdsjqbdPjXShC6lUqvRRn0qlqFToAjqAI/uOPiqx+B/XX3nJwpL2Brm3NUp2cGjXoqs2bG1dth6jloVGReVlhoeXRzRSA2ESPIBQJOBtF3jXBAn5/8n2nbr0ra5nvpwQfzfwZHqAYr5ertV7RcsVrddqHgBiN8a4He24/ZqPdMTUebcOHRm+aTw3fu6rvgsQW/pbBLQA/QD6+/vBA8b2FS3Ntzcti13XoMSe3XkoXQAAuTHltr4tPzX/pg+15Cas+NjkqLBiYZDCd3wQ5FkIpDQgVQSlJ97Iv3H4b94obn3w1fTro9vq0hTrjXHaSlPSM4b+GoCmeW7fVZFMRQ0taEFUidInP33tGn9j/XMjO49t+7W59YfJsWQJe1cX96MfYj/6aX1/P4z+9TBbTOpHP4JD/heblzff54vHNi6sC70wnM3kzw5ISGp5ssTk1tiI92lVDYTzkw5pKctUFuojbE8cKDz/+t8f7j3cua0wdnos7aMkBhGLxRj9gM/jQz/6EYlEuBZ4beoA0IIOoAOIKlH6+B0fXhuc3/gHJzly4gdPP3tNuj9NY54xoAvoL5uCAIjlzoSOjupAaxfevvbKGy7fHlwzb9LsG7ruj3sOnlgcneBksiSr0iqzAejaCd9tUeobDFVBTQxMVKUwWG0LDAwMUG9v7LwnBx2Vf90Q2i7zi9fGN11jNNT90nl75J2T+39/xQO7H3eT5bbJZLJ65lUlAIA6yuwrY0WjNwSvXLV2V/Ol8SUpYWr72LvHPpFMDtihWIgWRydYrQF9KuwlAMiMZ6oAa4kkAcRigzQwEOX2diCZBGKxQQaASsgejIXoqralgVV1TduNQazOJd/56b59r939ZHqAgCSS5YGSSFZWbKZZh1tCyRLnVrGbIjfJzc2NH/Ivij0RXRXzOzlnXCwWB+rIOOkTxDyYRQeuaxEoDcfNOC5sCHDIZYtdhwmCSyKYBBJlEYAIQRBY9CgQZVWQZFEQRUG2MmazaNkLpEwxnHvr1GtqavquN9481ZdE6Q9JwAcfl+NXxTBu7Xl89afLipDS7aWw1o52GIsNqXnRupYFCxqX+6AtCjEZhiAK5LhsFosYd11kBUfIscOQBFhwwaLADoNEUWIml4gUlj2i64JFRVWhe33QdQUQiHNTmQk7XehJ7T1+7KXBLUOhvhCXDJ6slQ1mH5vO/kFhBpmOGk9UhNUBoDvSzZXV8HxpID1AMd95tD57uNpU2bl1ATP2Rcmq1eeAnw24NglVT8whUUISuQiJ7kh39QWpcptIua5Srk5aVEDXMqm9rcKvBV69/i9ncoa+Qvw66wAAAABJRU5ErkJggg==", width: 22, height: 22, alt: "" } }) }
          });
        }
      })
    }
  };
  return __toCommonJS(index_exports);
})();

return entry.default;
})()
