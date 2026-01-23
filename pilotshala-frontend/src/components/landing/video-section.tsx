"use client";
import React, { useRef, useEffect, useState } from "react";

const VIDEO_SRC = "/videos/animated.mp4";

const VideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isInView) {
      video.play();
    } else {
      video.pause();
    }
  }, [isInView]);
  return (
    <section className="w-full px-4 py-12 md:py-16 ">
      <div className="container mx-auto">
        <div className="w-full flex justify-center">
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            controls
            className="rounded-xl shadow-lg w-full aspect-video max-w-5xl"
            preload="none"
            muted
          />
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
