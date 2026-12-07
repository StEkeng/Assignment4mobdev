export type ScrollStats = {
  totalFrames: number;
  avgFps: number;
  minFps: number;
  worstFrameMs: number;
  /** Frames that took longer than 25ms, i.e. at least one missed 60fps frame. */
  slowFrames: number;
};

const SLOW_FRAME_MS = 25;

function summarize(deltas: number[]): ScrollStats {
  const total = deltas.reduce((a, b) => a + b, 0);
  const worst = Math.max(...deltas);
  return {
    totalFrames: deltas.length,
    avgFps: total > 0 ? (deltas.length * 1000) / total : 0,
    minFps: worst > 0 ? 1000 / worst : 0,
    worstFrameMs: worst,
    slowFrames: deltas.filter((d) => d > SLOW_FRAME_MS).length,
  };
}

/**
 * Scrolls a list from top to bottom at a constant speed, one scroll per
 * animation frame, and records the time between frames.
 *
 * This measures how well the JS thread keeps up while the list is moving.
 * UI-thread frame rate is read from the platform's Perf Monitor overlay.
 */
export function runAutoScroll(opts: {
  durationMs: number;
  maxOffset: number;
  scrollTo: (y: number) => void;
}): Promise<ScrollStats> {
  const { durationMs, maxOffset, scrollTo } = opts;
  return new Promise((resolve) => {
    const deltas: number[] = [];
    let start = 0;
    let prev = 0;

    const step = (now: number) => {
      if (start === 0) {
        start = now;
      } else {
        deltas.push(now - prev);
      }
      prev = now;

      const progress = Math.min((now - start) / durationMs, 1);
      scrollTo(progress * maxOffset);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        resolve(summarize(deltas.length ? deltas : [0]));
      }
    };

    requestAnimationFrame(step);
  });
}
