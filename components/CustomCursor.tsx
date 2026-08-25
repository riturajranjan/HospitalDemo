"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;

      const t = e.target as HTMLElement;
      const interactive = t.closest("[data-cursor]");
      if (interactive) {
        setActive(true);
        setLabel(interactive.getAttribute("data-cursor") || "");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="care-cursor"
        style={{
          width: 6,
          height: 6,
          background: "var(--botanical)",
          borderColor: "transparent",
          opacity: 0.9,
        }}
      />
      <div
        ref={ringRef}
        className="care-cursor"
        style={{
          width: active ? 40 : 28,
          height: active ? 40 : 28,
          background: active ? "rgba(169,206,192,0.25)" : "transparent",
          borderColor: active ? "rgba(24,60,52,0.4)" : "rgba(24,60,52,0.25)",
        }}
      >
        {label && active ? label : ""}
      </div>
    </>
  );
}
