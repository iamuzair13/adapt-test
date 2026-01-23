"use client";
import React, { useState } from "react";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import { useAuth } from "@/context/auth";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  FREE_TRIAL_HEADING,
  FREE_TRIAL_HEADING_EMPHASIS,
  FREE_TRIAL_SUB_HEADING,
  FREE_TRIAL_DESCRIPTION,
  FREE_TRIAL_FEATURES,
  FREE_TRIAL_BUTTON,
  FREE_TRIAL_BOTTOM_TEXT,
  FREE_TRIAL_NOTE
} from "@/content/landing-page/free-trial-section";

const FreeTrial = () => {
    const { token } = useAuth();
    const [showNote, setShowNote] = useState(false);
    if (token) {
        return null;
    }

  // If user is already logged in, redirect to dashboard

  return (
    <section className="w-full px-4 py-16 md:py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */} 
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Star className="h-4 w-4 text-yellow-300 fill-yellow-300" />
            <span className="text-sm font-medium">Limited Time Offer</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4 mb-8">
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              {FREE_TRIAL_HEADING}{" "}
              <span className="text-yellow-300">
                {FREE_TRIAL_HEADING_EMPHASIS}
              </span>
            </h2>
            <p className="text-xl font-semibold text-blue-100">
              {FREE_TRIAL_SUB_HEADING}
            </p>
            <p className="text-lg text-blue-100/90 max-w-2xl">
              {FREE_TRIAL_DESCRIPTION}
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 w-full max-w-2xl">
            {FREE_TRIAL_FEATURES.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <CheckCircle className="mr-3 h-5 w-5 text-green-300 flex-shrink-0" />
                <span className="text-left">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="space-y-6">
            <Link href="/register">
              <Button 
                size="lg" 
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold text-lg px-12 py-2 h-auto rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mb-4"
              >
                {FREE_TRIAL_BUTTON}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <div className="space-y-2">
              <p className="text-blue-100 text-sm">
                {FREE_TRIAL_BOTTOM_TEXT}
              </p>
              <p className="text-blue-100 text-xs cursor-pointer" onClick={() => setShowNote(!showNote)}>
                {showNote ? FREE_TRIAL_NOTE : "Show Note"}
              </p>
              {showNote && (
                <p className="text-blue-100 text-xs">
                  {FREE_TRIAL_NOTE}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeTrial; 