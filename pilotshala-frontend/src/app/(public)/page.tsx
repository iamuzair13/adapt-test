import { StatsPopup } from "@/components/stats-popup";
import Testimonials from "@/components/landing/testimonials";
import Hero from "@/components/landing/hero";
import WhatMakesDifferent from "@/components/landing/what-makes-different";
import TrackYourGrowth from "@/components/landing/track-your-growth";
import VideoSection from "@/components/landing/video-section";
import CTASection from "@/components/landing/cta-section";
import Pricing from "@/components/landing/Pricing";
import Faqs from "@/components/landing/Faqs";
import Cta from "@/components/landing/Cta";
import { GuestPopup } from "@/components/guest-popup";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <GuestPopup />
      <StatsPopup />
      <Hero />
      <WhatMakesDifferent />
      <TrackYourGrowth />
      <Testimonials />
      <Pricing />
      <Faqs/>
      <Cta/>
      <VideoSection />
      <CTASection />
    </div>
  );
}
