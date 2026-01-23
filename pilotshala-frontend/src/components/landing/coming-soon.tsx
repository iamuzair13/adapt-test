/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import FeatureCard from "../feature-card";
import { BarChart3, Clock, Compass, Plane } from "lucide-react";

const ComingSoon = () => {
  return (
    <section className="w-full hidden px-4 py-12 md:py-16 ">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              We&apos;re Just Getting Started
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Coming Soon
            </h2>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Pilot Shala is built by passionate aviation professionals and
              student-focused developers who truly understand what future pilots
              need.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          <FeatureCard
            title="Personalized Study Plans"
            description="Custom learning paths based on your performance and goals."
            icon={<Compass className="h-10 w-10 text-blue-600" />}
          />
          <FeatureCard
            title="Flashcards & Quick Revision"
            description="Quick review tools to reinforce key concepts and facts."
            icon={<Clock className="h-10 w-10 text-blue-600" />}
          />
          <FeatureCard
            title="Progressive Learning Paths"
            description="Structured learning journeys from basics to advanced topics."
            icon={<BarChart3 className="h-10 w-10 text-blue-600" />}
          />
          <FeatureCard
            title="Airline Preparation Tools"
            description="Specialized resources for airline-specific requirements."
            icon={<Plane className="h-10 w-10 text-blue-600" />}
          />
          <FeatureCard
            title="Doubt-Solving Sessions"
            description="Live sessions to clarify concepts and answer questions."
            icon={<MessageCircleIcon className="h-10 w-10 text-blue-600" />}
          />
          <FeatureCard
            title="Community Forums"
            description="Connect with fellow pilots and share experiences."
            icon={<UsersIcon className="h-10 w-10 text-blue-600" />}
          />
        </div>
        <div className="text-center mt-10">
          <p className="text-gray-500 italic">
            Our mission is not just to help you pass an exam — we want to help
            you become the best pilot you can be.
          </p>
        </div>
      </div>
    </section>
  );
};

function MessageCircleIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function UsersIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export default ComingSoon;
