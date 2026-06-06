import { useState, useEffect, useCallback, useLayoutEffect, useRef } from "react";
import { slides } from "./slides/index.js";

const FOOTER = "Intern Sharing for ALL  ·  @hafeezilias";

export default function App() {
  const [index, setIndex] = useState(() => {
    const h = parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(h) && h >= 1 ? h - 1 : 0;
  });
  const stageRef = useRef(null);

  const go = useCallback(
    (delta) => {
      setIndex((i) => Math.min(Math.max(i + delta, 0), slides.length - 1));
    },
    []
  );

  useEffect(() => {
    window.location.hash = String(index + 1);
  }, [index]);

  useEffect(() => {
    const onHash = () => {
      const h = parseInt(window.location.hash.replace("#", ""), 10);
      if (Number.isFinite(h) && h >= 1 && h <= slides.length) setIndex(h - 1);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(slides.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Scale the fixed-size stage to fit the viewport
  useLayoutEffect(() => {
    const fit = () => {
      const el = stageRef.current;
      if (!el) return;
      const w = el.offsetWidth || 1280;
      const h = el.offsetHeight || 720;
      const scale = Math.min(window.innerWidth / w, window.innerHeight / h);
      el.style.transform = `scale(${scale})`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const Current = slides[index].component;
  const progress = ((index + 1) / slides.length) * 100;

  return (
    <div className="deck">
      <div className="progress" style={{ width: `${progress}%` }} />

      <div className="stage" ref={stageRef}>
        <Current active footer={FOOTER} key={index} />
      </div>

      <button
        className="nav-btn prev"
        onClick={() => go(-1)}
        disabled={index === 0}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        className="nav-btn next"
        onClick={() => go(1)}
        disabled={index === slides.length - 1}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="counter">
        {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
      </div>
    </div>
  );
}
