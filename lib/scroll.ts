import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

const NAV_HEIGHT = 76;

let lenis: Lenis | null = null;
let locks = 0;

/** Starts eased scrolling and takes over in-page anchor links. Returns a stop function. */
export function startSmoothScroll() {
  const instance = new Lenis({ lerp: 0.09, smoothWheel: true });
  const raf = (seconds: number) => instance.raf(seconds * 1000);
  instance.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  if (locks > 0) instance.stop();
  lenis = instance;

  const onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;
    const hash = event.target.closest('a[href^="#"]')?.getAttribute("href");
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (!target) return;
    event.preventDefault();
    instance.scrollTo(target, { offset: hash === "#top" ? 0 : -NAV_HEIGHT, duration: 1.4 });
  };
  // On window, so React handlers (which may release a scroll lock) have already run.
  window.addEventListener("click", onClick);

  return () => {
    window.removeEventListener("click", onClick);
    gsap.ticker.remove(raf);
    instance.destroy();
    lenis = null;
  };
}

/** Freezes page scroll until the returned function is called. Locks can overlap. */
export function lockScroll() {
  let released = false;
  if (locks++ === 0) {
    document.documentElement.classList.add("modal-open");
    lenis?.stop();
  }
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) {
      document.documentElement.classList.remove("modal-open");
      lenis?.start();
    }
  };
}

type ScrollJob = () => () => void;

const jobs = new Set<ScrollJob>();
let queued = false;

function queueJobs() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const writes = Array.from(jobs, (read) => read());
    writes.forEach((write) => write());
  });
}

/**
 * Runs `job` at most once per frame while scrolling or resizing. A job measures the page and
 * returns a function that applies the result, so every read happens before any write.
 */
export function onScrollFrame(job: ScrollJob) {
  if (jobs.size === 0) {
    window.addEventListener("scroll", queueJobs, { passive: true });
    window.addEventListener("resize", queueJobs, { passive: true });
  }
  jobs.add(job);
  queueJobs();
  return () => {
    jobs.delete(job);
    if (jobs.size === 0) {
      window.removeEventListener("scroll", queueJobs);
      window.removeEventListener("resize", queueJobs);
    }
  };
}
