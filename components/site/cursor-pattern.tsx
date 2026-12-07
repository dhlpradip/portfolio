"use client";

import { useEffect, useRef } from "react";

export function CursorPattern() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layer.current;
    if (!element) return;
    const enabled = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let timeout = 0;
    let x = 0;
    let y = 0;

    function hide() {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      frame = 0;
      element!.removeAttribute("data-visible");
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType === "touch") {
        hide();
        return;
      }
      x = Math.round(event.clientX);
      y = Math.round(event.clientY);
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        element!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        // Anchor the dots to the page while the reveal follows the pointer.
        element!.style.backgroundPosition = `${-x % 16}px ${-y % 16}px`;
        element!.setAttribute("data-visible", "");
        clearTimeout(timeout);
        timeout = window.setTimeout(hide, 350);
      });
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={layer} className="cursor-pattern" aria-hidden="true" />;
}
