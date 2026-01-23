'use client'
import React, { useState,useEffect } from "react";
import FeatureCard from "../feature-card";
import {  Play } from "lucide-react";
import Image from "next/image";
import {
  DIFFERENT_BOTTOM_LINE,
  DIFFERENT_FEATURE_1_DESCRIPTION,
  DIFFERENT_FEATURE_1_TITLE,
  DIFFERENT_FEATURE_2_DESCRIPTION,
  DIFFERENT_FEATURE_2_TITLE,
  DIFFERENT_FEATURE_3_DESCRIPTION,
  DIFFERENT_FEATURE_3_TITLE,
  DIFFERENT_MAIN_HEADING,
} from "@/content/landing-page/2-what-makes-us-different";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuth } from "@/context/auth";
const WhatMakesDifferent = () => {
  const { token } = useAuth();
  const [isVibrating, setIsVibrating] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setIsVibrating(true);
      setTimeout(() => setIsVibrating(false), 500);
    }, 5000); 
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="w-full px-4 py-12 md:py-16 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 dark:bg-blue-900 px-3 py-1 text-sm text-blue-800 dark:text-blue-200">
              {DIFFERENT_MAIN_HEADING}
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          <FeatureCard
            title={DIFFERENT_FEATURE_1_TITLE}
            description={DIFFERENT_FEATURE_1_DESCRIPTION}
            icon={<Image src="/clipboard.png" alt="Clipboard" width={200} height={200} className="scale-180"/>}
          />
          <FeatureCard
            title={DIFFERENT_FEATURE_2_TITLE}
            description={DIFFERENT_FEATURE_2_DESCRIPTION}
            icon={<Image src="/bookstack.png" alt="Bookstack" width={200} height={200} className="scale-180"/>}
          />
          <FeatureCard
            title={DIFFERENT_FEATURE_3_TITLE}
            description={DIFFERENT_FEATURE_3_DESCRIPTION}
            icon={<Image src="/Progress.png" alt="Progress" width={200} height={200} className="scale-180"/>}
          />
        </div>
        <div className="text-center mt-10">
          <p className="text-gray-500 dark:text-gray-400 italic">{DIFFERENT_BOTTOM_LINE}</p>
        </div>
        <div className="pt-4 sm:pt-6 flex justify-center items-center">
                {token ? (
                  <Link href="/dashboard/practice">
                    <Button 
                      size="lg" 
                      className={`bg-[#f7e300] hover:bg-[#f7e300] text-black font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-full flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl ${
                        isVibrating ? 'animate-shake-x' : ''
                      }`}
                    >
                      Start Practicing
                      <div className="bg-black text-white rounded-full p-2">
                        <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </Button>
                  </Link>
                ) : (
                  <Link href="/register">
                    <Button 
                      size="lg" 
                      className={`bg-[#f7e300] hover:bg-[#f7e300] text-black font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-full flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl ${
                        isVibrating ? 'animate-shake-x' : ''
                      }`}
                    >
                      TRY FREE MOCK TEST
                      <div className="bg-black text-white rounded-full p-2">
                        <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </Button>
                  </Link>
                )}
              </div>
      </div>
    </section>
  );
};

export default WhatMakesDifferent;
