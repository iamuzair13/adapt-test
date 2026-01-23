"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const GuestPopup = () => {
 
  const [isVisible, setIsVisible] = useState(true);



  const handleClose = () => {
    setIsVisible(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="relative max-w-[95vw] max-h-[95vh] w-auto h-auto">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute -top-3 -right-3 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors duration-200 sm:-top-4 sm:-right-4"
          aria-label="Close popup"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
        </button>
        
        {/* Image container */}
        <Link className="relative" href="https://forms.gle/GpEkkwbRKuU1w7kj7" target="_blank">
          <Image
            src="/classes-banner.jpeg"
            alt="PilotShala Diwali Offer"
            width={600}
            height={600}
            className="w-full h-auto max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            priority={false}
          />
        </Link>
      </div>
    </div>
  );
}; 