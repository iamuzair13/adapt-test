"use client";
import { useAuth } from "@/context/auth";
import { CalculatorIcon, X } from "lucide-react";
import React from "react";
import CX3Full from "@/components/dashboard/cx3full";

export const FloatingCTA = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const dragState = React.useRef({
    isDragging: false,
    offsetX: 0,
    offsetY: 0,
  });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragState.current.isDragging || !panelRef.current) return;
      const nextLeft = e.clientX - dragState.current.offsetX;
      const nextTop = e.clientY - dragState.current.offsetY;
      panelRef.current.style.left = `${nextLeft}px`;
      panelRef.current.style.top = `${nextTop}px`;
    };
    const handleMouseUp = () => {
      dragState.current.isDragging = false;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!dragState.current.isDragging || !panelRef.current) return;
      const touch = e.touches[0];
      if (!touch) return;
      const nextLeft = touch.clientX - dragState.current.offsetX;
      const nextTop = touch.clientY - dragState.current.offsetY;
      panelRef.current.style.left = `${nextLeft}px`;
      panelRef.current.style.top = `${nextTop}px`;
    };
    const handleTouchEnd = () => {
      dragState.current.isDragging = false;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const beginDrag = (e: React.MouseEvent) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    dragState.current.isDragging = true;
    dragState.current.offsetX = e.clientX - rect.left;
    dragState.current.offsetY = e.clientY - rect.top;
    panelRef.current.style.left = `${rect.left}px`;
    panelRef.current.style.top = `${rect.top}px`;
    panelRef.current.style.right = "auto";
    panelRef.current.style.bottom = "auto";
    panelRef.current.style.transform = "none";
  };

  const beginDragTouch = (e: React.TouchEvent) => {
    if (!panelRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    const rect = panelRef.current.getBoundingClientRect();
    dragState.current.isDragging = true;
    dragState.current.offsetX = touch.clientX - rect.left;
    dragState.current.offsetY = touch.clientY - rect.top;
    panelRef.current.style.left = `${rect.left}px`;
    panelRef.current.style.top = `${rect.top}px`;
    panelRef.current.style.right = "auto";
    panelRef.current.style.bottom = "auto";
    panelRef.current.style.transform = "none";
  };

  if (!user?.verified) {
    return null;
  }

  return (
    <div
      className="fixed bottom-[64px] right-2 z-50 flex flex-col gap-2"
      onClick={(e) => e.stopPropagation()}
    >
    
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Open CX3 Calculator"
          className="size-12 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white hover:scale-110 origin-center transition-transform duration-300 ease-in-out rounded-full shadow-lg flex items-center justify-center group relative"
        >
          {isOpen ? (<X size='20' />) : (<CalculatorIcon size="20" />
          )}
          <div className="absolute bg-gray-800 rounded-sm right-1/2 px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-x-7 transform">
            CX3 Calculator
          </div>
        </button>
      


      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"

          className="fixed z-[60]   overflow-hidden "
          style={{
            right: "32px",
            top: "60%",
            transform: "translateY(-50%)",
          }}
        >

          <div onMouseDown={beginDrag}
            onTouchStart={beginDragTouch}
            className="cursor-move ">
            <CX3Full onClose={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};
