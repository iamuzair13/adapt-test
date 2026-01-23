"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect} from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth";
import {  CheckCircle, Play } from "lucide-react";
import { Button } from "../ui/button";
import {
  TRACK_LABEL,
  TRACK_HEADING,
  TRACK_FEATURE_1,
  TRACK_FEATURE_2,
  TRACK_FEATURE_3,
  TRACK_FEATURE_4,
  TRACK_IMAGE,
  TRACK_IMAGE_ALT,
  TRACK_BOTTOM_LINE,
  TRACK_BUTTON,
} from "@/content/landing-page/5-track-your-growth";
import Image from "next/image";
const TrackYourGrowth = () => {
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
    <section className="w-full px-4 py-12 md:py-16 bg-blue-50 dark:bg-blue-950/30">
      <div className="container mx-auto">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="relative h-[350px] w-full overflow-hidden rounded-xl shadow-xl border border-gray-300 dark:border-gray-700 sm:h-[450px] lg:order-last">
            <Image
              src={TRACK_IMAGE}
              alt={TRACK_IMAGE_ALT}
              className="object-cover "
              width={1000}
              height={1000}
            />
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="inline-block rounded-lg bg-blue-100 dark:bg-blue-900 px-3 py-1 text-sm text-blue-800 dark:text-blue-200 w-fit">
              {TRACK_LABEL}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-foreground">
              {TRACK_HEADING}
            </h2>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle className="mr-2 h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span className="text-foreground">{TRACK_FEATURE_1}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-2 h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span className="text-foreground">{TRACK_FEATURE_2}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-2 h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span className="text-foreground">{TRACK_FEATURE_3}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="mr-2 h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span className="text-foreground">{TRACK_FEATURE_4}</span>
              </li>
            </ul>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link
                className="w-full"
                href={token ? "/dashboard/exam" : "/pricing"}
              >
                 <div className="pt-4 sm:pt-6">
                {token ? (
                  <Link href="/dashboard/practice">
                    <Button 
                      size="lg" 
                      className={`bg-[#f7e300] hover:bg-[#f7e300] text-black font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-xl flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl ${
                        isVibrating ? 'animate-shake-x' : ''
                      }`}
                    >
                      {TRACK_BUTTON}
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
                      {TRACK_BUTTON}
                      <div className="bg-black text-white rounded-full p-2">
                        <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </Button>
                  </Link>
                )}
              </div>

              </Link>
            </div>
            <p className="text-gray-500 dark:text-gray-400 italic">{TRACK_BOTTOM_LINE}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrackYourGrowth;
