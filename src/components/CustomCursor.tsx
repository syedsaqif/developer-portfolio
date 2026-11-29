"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;

    const setHover = (hovering: boolean) => {
      if (ringRef.current) {
        ringRef.current.dataset.hover = hovering ? "true" : "false";
      }
    };

    const setVisibleState = (show: boolean) => {
      visible = show;
      if (ringRef.current) {
        ringRef.current.dataset.visible = show ? "true" : "false";
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisibleState(true);
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, [data-magnetic]"
      );
      setHover(Boolean(interactive));
    };

    const onMouseDown = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = "true";
    };
    const onMouseUp = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = "false";
    };

    const onMouseLeave = () => setVisibleState(false);
    const onMouseEnter = () => setVisibleState(true);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.65;
      ringY += (mouseY - ringY) * 0.65;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      data-hover="false"
      data-visible="false"
      data-pressed="false"
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none w-8 h-8 rounded-full border border-[var(--accent)]/40 opacity-0 will-change-transform transition-[width,height,border-color,background-color,opacity] duration-75 ease-out data-[visible=true]:opacity-100 data-[hover=true]:w-11 data-[hover=true]:h-11 data-[hover=true]:border-[var(--accent)] data-[hover=true]:bg-[var(--accent-dim)] data-[pressed=true]:w-6 data-[pressed=true]:h-6"
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    />
  );
}
