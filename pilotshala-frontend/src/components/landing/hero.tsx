/* eslint-disable @next/next/no-img-element */
"use client";
import React, { Key, useEffect, useState } from "react";
import {  CheckCircle, Play } from "lucide-react";
import { useAuth } from "@/context/auth";
import Link from "next/link";
import { Button } from "../ui/button";
import Image from "next/image";
import {
  HERO_BUTTON_1_LOGGED_IN,
  HERO_FEATURES,
  HERO_MAIN_HEADING_EMPHASIS,
} from "@/content/landing-page/1-hero-section";

const Hero = () => {
  const { token } = useAuth();
  const [isVibrating, setIsVibrating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVibrating(true);
      // Reset the state after animation completes to allow re-triggering
      setTimeout(() => setIsVibrating(false), 500);
    }, 5000); // Vibrate every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full    overflow-hidden bg-[#155DFC] m-0 p-0 ">
    

      {/* Content */}
      <div className="relative h-full flex flex-col lg:flex-row px-4 sm:px-6 lg:px-16 z-10 pt-8 ">
        
        <div className="w-full flex flex-col justify-start lg:justify-center py-6 sm:py-8 lg:py-0 flex-1">
          <div className="flex flex-col items-center lg:items-start gap-4 sm:gap-6 lg:gap-8 h-full">
            {/* Text and CTA - Centered on mobile, left-aligned on desktop */}
            <div className="text-center lg:text-left text-white space-y-4 px-2 sm:px-0 w-full flex flex-col justify-center ">
              <div className="space-y-3">
                <h1 className="text-2xl flex-1 sm:text-3xl md:text-4xl lg:text-6xl font-bold leading-tight">
                  Build Your <span className="text-[#f7e300]">Confidence</span> <br />  for DGCA Exams with <br />
                  <span className="text-[#f7e300]">
                    {HERO_MAIN_HEADING_EMPHASIS}
                  </span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/90 mx-auto lg:mx-0 font-md ">
                  Get Ready for the real CPL exam with India&apos;s most trusted CPL study platform
                </p>
              </div>

              {/* CTA Button */}
              <div className="pt-4 sm:pt-4 flex flex-col md:flex-row gap-4">
                {token ? (
                  <Link href="/dashboard/practice">
                    <Button 
                      size="lg" 
                      className={`bg-[#f7e300] hover:bg-[#f7e300] text-black font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-xl flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl ${
                        isVibrating ? 'animate-shake-x' : ''
                      }`}
                    >
                      {HERO_BUTTON_1_LOGGED_IN}
                      <div className="bg-black text-white rounded-full p-2">
                        <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </Button>
                  </Link>
                ) : (
                  <Link href="/register">
                    <Button 
                      size="lg" 
                      className={`bg-[#f7e300] hover:bg-[#f7e300] text-black font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-xl flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl ${
                        isVibrating ? 'animate-shake-x' : ''
                      }`}
                    >
                      TRY FOR FREE
                      <div className="bg-black text-white rounded-full p-2">
                        <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </Button>
                  </Link>
                )}
                <Link href="https://forms.gle/wpibuD9QqENeZdQ68" target="_blank">
                  <Button 
                    size="lg" 
                    className={`bg-transparent border border-amber-400 text-[#f7e300] font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-xl flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl ${
                      isVibrating ? 'animate-shake-x' : ''
                    }`}
                  >
                    Enroll for Ground Classes
                  </Button>
                </Link>
              </div>

              {/* Services Section */}
              <div className="pt-6 sm:pt-4">
                <div className="inline-block border border-blue-400 rounded-lg px-3 py-2 mb-4">
                  <span className="text-blue-200 text-xs sm:text-sm font-medium">OUR SERVICES</span>
                </div>
                <div className="space-y-2 sm:space-y-3 sm:grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-3xl">
                  {HERO_FEATURES.map((feature, index:Key) => (
                    <div key={index} className="flex items-center gap-2 justify-center lg:justify-start">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] shrink-0 bg-black rounded-full" />
                      <span className="text-white/90 text-sm sm:text-base">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Background Image */}
        <div className="hidden lg:block  w-1/2  absolute -right-16 top-4 md:-bottom-4">
          <Image
            src="/hero-bg.png"
            alt="Confident pilot student"
            className="h-full w-full object-cover"
            width={1000}
            height={1000}
          />
        </div>

        {/* Mobile Image - Positioned at bottom on mobile */}
        <div className="lg:hidden flex justify-center items-center w-full -mb-2">
          <div className="flex justify-center items-center">
            <Image
              src="/hero-bg.png"
              alt="Confident pilot student"
              className="w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-xl ml-12"
              width={1000}
              height={1000}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
