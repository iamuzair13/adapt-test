'use client'
import React from "react";
import FeatureCard from "@/components/feature-card";
import { Calculator, Timer, Plane, Gauge, MapPin, Wind, Cloud, Zap } from "lucide-react";

const Features = () => {
  return (
    <div className="w-full">
      {/* Video Hero Section */}
      <section className="relative w-[95%] mx-auto min-h-screen overflow-hidden mt-12">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-contain"
        >
          <source src="/videos/Met-Notes.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>

      {/* CX3 Calculator Features Section */}
      <section className="w-full px-4 py-12 md:py-16 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
                CX3 Flight Calculator
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Your Complete Flight Computer
              </h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl">
                Master aviation calculations with the most advanced digital flight calculator designed for pilots
              </p>
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
            <FeatureCard
              title="Flight Planning"
              description="Calculate ground speed, true airspeed, wind correction angles, and heading corrections with precision. Perfect for flight planning and navigation."
              icon={<Plane className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Timer & Stopwatch"
              description="Built-in timer and stopwatch functions to track flight time, fuel burn calculations, and time-distance problems accurately."
              icon={<Timer className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Weight & Balance"
              description="Compute center of gravity, moment calculations, and ensure your aircraft is within safe operating limits before every flight."
              icon={<Gauge className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Wind Calculations"
              description="Determine crosswind and headwind components, calculate drift angles, and adjust for wind effects on your flight path."
              icon={<Wind className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Unit Conversions"
              description="Instantly convert between nautical miles, statute miles, kilometers, knots, MPH, feet, meters, and all aviation units."
              icon={<MapPin className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Advanced Calculator"
              description="Perform complex mathematical operations including square roots, percentages, and aviation-specific calculations with ease."
              icon={<Calculator className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Altitude Calculations"
              description="Calculate density altitude, pressure altitude, and true altitude for accurate performance planning in varying conditions."
              icon={<Cloud className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="Fuel Planning"
              description="Compute fuel consumption, endurance, and range calculations to ensure safe flight operations with adequate fuel reserves."
              icon={<Zap className="h-12 w-12 text-blue-600" />}
            />
            <FeatureCard
              title="User-Friendly Interface"
              description="Intuitive design that mirrors the physical CX-3 calculator, making it easy to learn and master for exam preparation."
              icon={<Calculator className="h-12 w-12 text-blue-600" />}
            />
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-500 italic">
              Essential tool for CPL students preparing for DGCA examinations
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Features