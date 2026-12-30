/**
 * Stop-by-stop smooth scroll helper.
 * One wheel/trackpad flick (or PageUp/PageDown / vertical touch swipe)
 * glides smoothly to the next/previous stop, while leaving tall reading
 * sections and inner scrollable containers free to scroll normally.
 */
export function attachStopSnap({
  getStops,
  getFreeRanges = () => [],
  isBlocked = () => false,
  goTo,
  cancel,
  calm = false,
  minMs = 1150,
  maxMs = 1950,
}) {
  const TOL = 20;
  const WHEEL_MIN = 8;
  const GESTURE_GAP_MS = 180;
  const LOCK_PAD_MS = 220;

  let activeUntil = 0;
  let lastWheelAt = 0;
  let lastDir = 0;
  let touchX = 0;
  let touchY = 0;
  let touchOk = false;

  const isTypingTarget = (el) =>
    !!el?.closest?.('input,textarea,select,[contenteditable="true"],[role="slider"],dialog[open]');

  const canInnerScroll = (el, dir) => {
    let cur = el instanceof Element ? el : el?.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const st = getComputedStyle(cur);
      const oy = st.overflowY;
      if ((oy === 'auto' || oy === 'scroll') && cur.scrollHeight > cur.clientHeight + 2) {
        if (dir > 0 && cur.scrollTop + cur.clientHeight < cur.scrollHeight - 2) return true;
        if (dir < 0 && cur.scrollTop > 2) return true;
      }
      cur = cur.parentElement;
    }
    return false;
  };

  const inFreeRange = (y, dir) => {
    for (const [start, end] of getFreeRanges()) {
      if (y > start + TOL && y < end - TOL) return true;
      if (dir > 0 && y >= start - TOL && y < end - TOL) return true;
      if (dir < 0 && y > start + TOL && y <= end + TOL) return true;
    }
    return false;
  };

  const pickTarget = (y, dir) => {
    const raw = getStops()
      .map((n) => Math.round(n))
      .filter((n) => Number.isFinite(n))
      .sort((a, b) => a - b);
    const stops = [];
    for (const s of raw) {
      if (!stops.length || s - stops[stops.length - 1] > TOL) stops.push(s);
    }
    if (!stops.length) return null;
    if (dir > 0) return stops.find((s) => s > y + TOL) ?? null;
    for (let i = stops.length - 1; i >= 0; i--) {
      if (stops[i] < y - TOL) return stops[i];
    }
    return null;
  };

  const glideTo = (y, target, now) => {
    const dist = Math.abs(target - y);
    const ms = calm ? 0 : Math.round(Math.min(maxMs, Math.max(minMs, 950 + dist * 0.34)));
    activeUntil = now + (ms ? ms + LOCK_PAD_MS : 180);
    goTo(target, ms);
    return true;
  };

  const onWheel = (e) => {
    if (calm || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
    if (isBlocked() || isTypingTarget(e.target)) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    const now = performance.now();
    const absY = Math.abs(e.deltaY);
    const sameStream = now - lastWheelAt < GESTURE_GAP_MS;

    // Ignore residual micro-inertia from the same gesture, keeping our glide uninterrupted
    if (sameStream && now < activeUntil) {
      lastWheelAt = now;
      e.preventDefault();
      return;
    }
    if (now < activeUntil && lastDir !== 0 && Math.sign(e.deltaY) === lastDir && absY < 45) {
      lastWheelAt = now;
      e.preventDefault();
      return;
    }
    if (absY < WHEEL_MIN) return;

    const dir = e.deltaY > 0 ? 1 : -1;
    if (canInnerScroll(e.target, dir)) return;

    const y = window.scrollY;
    if (inFreeRange(y, dir)) return;

    const target = pickTarget(y, dir);
    if (target === null) return;

    e.preventDefault();
    lastWheelAt = now;
    lastDir = dir;
    glideTo(y, target, now);
  };

  const onKeyDown = (e) => {
    if (calm || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (isBlocked() || isTypingTarget(e.target)) return;
    let dir = 0;
    if (e.key === 'PageDown') dir = 1;
    else if (e.key === 'PageUp') dir = -1;
    else return;

    const y = window.scrollY;
    if (inFreeRange(y, dir)) return;
    const target = pickTarget(y, dir);
    if (target === null) return;
    e.preventDefault();
    glideTo(y, target, performance.now());
  };

  const onTouchStart = (e) => {
    if (calm || isBlocked() || e.touches.length !== 1 || isTypingTarget(e.target)) {
      touchOk = false;
      return;
    }
    touchOk = true;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
    cancel?.();
  };

  const onTouchEnd = (e) => {
    if (!touchOk || calm || isBlocked() || !e.changedTouches.length) return;
    touchOk = false;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = touchY - e.changedTouches[0].clientY; // positive = swipe up = scroll down
    if (Math.abs(dy) < 52 || Math.abs(dy) < Math.abs(dx) * 1.45) return;
    const dir = dy > 0 ? 1 : -1;
    if (canInnerScroll(e.target, dir)) return;
    const y = window.scrollY;
    if (inFreeRange(y, dir)) return;
    const target = pickTarget(y, dir);
    if (target === null) return;
    glideTo(y, target, performance.now());
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });

  return {
    owns: () => performance.now() < activeUntil,
    destroy: () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    },
  };
}
