"use client";

import { useEffect, useRef, useState } from "react";

import { drawPour } from "./pour-water";

function easeProgress(progress: number) {
  const t = Math.max(0, Math.min(1, progress));
  return t * t * (3 - 2 * t);
}

export default function PalmBanner() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const water = useRef<HTMLCanvasElement>(null);
  const coconut = useRef<HTMLButtonElement>(null);
  const bottle = useRef<HTMLDivElement>(null);
  const paintWater = useRef<(elapsed: number, tilt: number) => void>(() => {});
  const waterFrame = useRef({ elapsed: 0, tilt: 0 });
  const [canSelect, setCanSelect] = useState(false);
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    const root = section.current;
    const frame = stage.current;
    if (!root || !frame) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    let selectable = false;

    const updateSelection = (enabled: boolean) => {
      if (selectable === enabled) return;
      selectable = enabled;
      setCanSelect(enabled);
      setSelected(enabled);
    };

    const paint = () => {
      pending = 0;
      if (preference.matches) {
        updateSelection(false);
        frame.removeAttribute("data-packaging");
        frame.removeAttribute("data-packed");
        waterFrame.current = { elapsed: 0, tilt: 0 };
        paintWater.current(0, 0);
        return;
      }
      const bounds = root.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - frame.offsetHeight);
      const stickyTop = parseFloat(getComputedStyle(frame).top);
      const progress = Math.max(0, Math.min(1, (stickyTop - bounds.top) / travel));
      const landingEnd = 0.34;
      const cuttingEnd = 0.52;
      const landingProgress = Math.min(1, progress / landingEnd);
      const cuttingProgress = Math.min(1, Math.max(0, (progress - landingEnd) / (cuttingEnd - landingEnd)));
      const pourProgress = Math.max(0, (progress - cuttingEnd) / (1 - cuttingEnd));
      const approach = Math.min(1, pourProgress / 0.13);
      const elapsed = Math.max(0, (pourProgress - 0.13) / 0.87) * 13.85;
      const bottleSlide = easeProgress((elapsed - 6.38) / 1.1);
      const lift = easeProgress((elapsed - 7.52) / .72);
      const bottleScale = 1 + .32 * bottleSlide * (1 - lift) - .19 * lift;
      const cross = easeProgress((elapsed - 8.08) / .76);
      const lower = easeProgress((elapsed - 8.84) / 1.12);
      const centerCarton = easeProgress((elapsed - 10.16) / 1.05);
      const turn = -27 * easeProgress((elapsed - 11.23) / .46)
        + 27 * easeProgress((elapsed - 11.69) / .58);
      const tuckFlaps = easeProgress((elapsed - 12.34) / .38);
      const closeLid = easeProgress((elapsed - 12.66) / .82);
      const tilt = 57 * approach;
      frame.style.setProperty("--coconut-time", `-${landingProgress}s`);
      frame.style.setProperty("--cut-time", `-${cuttingProgress}s`);
      frame.style.setProperty("--crow-time", `-${landingProgress * 4.6}s`);
      frame.style.setProperty("--seal-delay", `${3.12 - elapsed}s`);
      frame.style.setProperty("--bottle-slide", String(bottleSlide));
      frame.style.setProperty("--bottle-scale", String(bottleScale));
      frame.style.setProperty("--bottle-cross", String(cross));
      frame.style.setProperty("--bottle-lift", String(lift * (1 - lower)));
      frame.style.setProperty("--carton-center", String(centerCarton));
      frame.style.setProperty("--carton-turn", `${turn}deg`);
      frame.style.setProperty("--carton-tuck", String(tuckFlaps));
      frame.style.setProperty("--carton-close", String(closeLid));
      frame.style.setProperty("--pour-approach", String(approach));
      frame.style.setProperty("--pour-angle", `${tilt}deg`);
      frame.toggleAttribute("data-pouring", pourProgress > 0);
      frame.toggleAttribute("data-sealing", elapsed >= 3.12);
      frame.toggleAttribute("data-packaging", lower === 1);
      frame.toggleAttribute("data-packed", closeLid === 1);
      updateSelection(cuttingProgress >= 0.94);
      waterFrame.current = { elapsed, tilt };
      paintWater.current(elapsed, tilt);
    };

    const schedule = () => {
      if (!pending) pending = requestAnimationFrame(paint);
    };

    const sync = () => {
      root.dataset.motion = preference.matches ? "off" : "on";
      paint();
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const canvas = water.current;
    const fruit = coconut.current;
    const glass = bottle.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !fruit || !glass || !context) return;

    let painted = false;
    const render = (elapsed: number, tilt: number) => {
      if (!selected || elapsed <= 0) {
        if (painted) {
          context.resetTransform();
          context.clearRect(0, 0, canvas.width, canvas.height);
          painted = false;
        }
        return;
      }
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      drawPour(canvas, context, bounds, fruit, glass, tilt, elapsed);
      painted = true;
    };
    paintWater.current = render;
    render(waterFrame.current.elapsed, waterFrame.current.tilt);
    return () => {
      if (painted) {
        context.resetTransform();
        context.clearRect(0, 0, canvas.width, canvas.height);
      }
      paintWater.current = () => {};
    };
  }, [selected]);

  const replay = () => {
    setSelected(false);
    section.current?.scrollIntoView({ behavior: "instant" });
  };

  return (
    <section id="story" className="ghee-palm-sequence" ref={section} aria-label="A coconut falls, pours water into a bottle, and the bottle is sealed">
      <div className="ghee-hero" ref={stage} data-coconut-selected={selected}>
        <div className="ghee-palm-art">
          <div className="ghee-palm-scene">
            <div className="ghee-flying-crow">
              <span className="ghee-crow-wing ghee-crow-wing--far" />
              <span className="ghee-crow-wing ghee-crow-wing--near" />
            </div>
          </div>
          <div className="ghee-coconut-landing" aria-hidden="true">
            <div className="ghee-lift-backdrop" />
          </div>
          <div className="ghee-packaging-floor" aria-hidden="true">
            <span className="ghee-foreground-frond" />
          </div>
          <div className="ghee-coconut-shadow" />
          <div className="ghee-coconut-shell"><div className="ghee-falling-coconut" /></div>
          <div className="ghee-coconut-cap">
            <span className="ghee-cap-face" />
            <span className="ghee-cap-face ghee-cap-face--back" />
          </div>
          <button
            type="button"
            className="ghee-coconut-open"
            ref={coconut}
            aria-label="Lift coconut"
            aria-pressed={selected}
            disabled={!canSelect}
            onClick={() => setSelected((value) => !value)}
          />
          <span className="ghee-bottle-sun" aria-hidden="true" />
          <canvas className="ghee-water-canvas" ref={water} aria-hidden="true" />
          <div className="ghee-glass-bottle" ref={bottle} role="img" aria-label="Glass bottle of coconut water" aria-hidden={!selected}>
            <span className="ghee-bottle-lid" />
            <span className="ghee-bottle-label" aria-hidden="true">
              <span>Coco Drink</span>
              <small>Coconut water</small>
              <span className="ghee-label-art" />
            </span>
          </div>
          <div className="ghee-carton" aria-hidden="true">
            <span className="ghee-carton-back" />
            <span className="ghee-carton-flap" />
            <span className="ghee-carton-top" />
            <span className="ghee-carton-side" />
            <span className="ghee-carton-front">
              <strong>Coco<br />Drink</strong>
              <small>Coconut water</small>
            </span>
          </div>
          <div className="ghee-coconut-cutting-hand" />
        </div>
        <h1 className="ghee-landing-name" aria-label="Coco Drink">
          {["COCO", "DRINK"].map((word) => (
            <span className="ghee-landing-word" key={word} aria-hidden="true">
              {Array.from(word, (letter, index) => <span key={index}>{letter}</span>)}
            </span>
          ))}
        </h1>
        <span className="ghee-palm-scroll-hint" aria-hidden="true">Scroll to follow the coconut ↓</span>
        <div className="ghee-packed-recap">
          <h2>How it’s packed</h2>
          <ol>
            <li>Open the coconut.</li>
            <li>Pour the water into a glass bottle.</li>
            <li>Cap and label the bottle, then seal it in the carton.</li>
          </ol>
        </div>
        <div className="ghee-packed-message">
          <h2>Find your bottle size</h2>
          <p>Take a 250 mL bottle on the go, serve 500 mL over ice, or chill a litre to share. Compare sizes and prices in the shop below.</p>
          <button type="button" onClick={replay}>Replay from the palm</button>
        </div>
        <button className="ghee-palm-replay" type="button" onClick={replay}>
          <span aria-hidden="true">↻</span> Replay animation
        </button>
      </div>
      <div id="packaging" className="ghee-packaging-anchor" aria-hidden="true" />
    </section>
  );
}
