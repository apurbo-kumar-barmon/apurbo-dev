import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

export const CustomCursor = () => {
  const { customCursorEnabled } = useTheme();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [followerPos, setFollowerPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    if (!customCursorEnabled) return;

    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("interactive")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [customCursorEnabled]);

  useEffect(() => {
    if (!customCursorEnabled) return;
    let animId;
    const follow = () => {
      setFollowerPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(follow);
    };
    animId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animId);
  }, [pos, customCursorEnabled]);

  if (!customCursorEnabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
      {/* Small central dot */}
      <div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-cyan-400 rounded-full transition-transform duration-75 ease-out shadow-[0_0_8px_#06b6d4]"
        style={{
          transform: `translate3d(${pos.x - 5}px, ${pos.y - 5}px, 0) scale(${isClicking ? 0.6 : 1})`,
        }}
      />
      {/* Outer trailing ring */}
      <div
        className={`fixed top-0 left-0 rounded-full border border-blue-500/60 transition-all duration-300 ease-out backdrop-blur-[1px] ${
          isHovered
            ? "w-12 h-12 -mt-6 -ml-6 bg-blue-500/10 border-cyan-400 border-2 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            : "w-8 h-8 -mt-4 -ml-4 bg-transparent"
        }`}
        style={{
          transform: `translate3d(${followerPos.x}px, ${followerPos.y}px, 0) scale(${
            isClicking ? 0.8 : 1
          })`,
        }}
      />
    </div>
  );
};
