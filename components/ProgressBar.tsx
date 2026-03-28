"use client";

import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setWidth(pct);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="progress-bar-root print-hidden"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "4px",
        width: `${width}%`,
        background: "linear-gradient(to right, #8A6B1E, #D4A843, #B8922A)",
        zIndex: 10000,
        transition: "width 0.1s ease-out",
        boxShadow: "0 1px 4px rgba(184, 146, 42, 0.4)",
      }}
      aria-hidden="true"
    />
  );
}
