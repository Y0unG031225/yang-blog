"use client";

import { useEffect, useState } from "react";

export function ScrollToArticles() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setHidden(window.scrollY > 40);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      className={`scroll-cue${hidden ? " is-hidden" : ""}`}
      type="button"
      aria-label="滚动到文章列表"
      tabIndex={hidden ? -1 : undefined}
      onClick={() =>
        document
          .getElementById("articles")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    >
      <span />
    </button>
  );
}
