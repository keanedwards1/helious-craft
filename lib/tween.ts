type TweenOptions = { from: number; to: number; duration: number; onUpdate: (value: number) => void };

/** Ease-out cubic number tween. Returns a cancel function. */
export function tween({ from, to, duration, onUpdate }: TweenOptions) {
  const start = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const progress = Math.min(1, (now - start) / duration);
    onUpdate(from + (to - from) * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame);
}
