/* eslint-disable @typescript-eslint/no-explicit-any */
import { CheckCircle, Plane } from "lucide-react";
import React from "react";
import {
  WHY_LABEL,
  WHY_HEADING,
  WHY_FEATURE_1_TITLE,
  WHY_FEATURE_1_DESC,
  WHY_FEATURE_2_TITLE,
  WHY_FEATURE_2_DESC,
  WHY_FEATURE_3_TITLE,
  WHY_FEATURE_3_DESC,
  WHY_FEATURE_4_TITLE,
  WHY_FEATURE_4_DESC,
  WHY_FEATURE_5_TITLE,
  WHY_FEATURE_5_DESC,
  WHY_FEATURE_6_TITLE,
  WHY_FEATURE_6_DESC,
} from "@/content/landing-page/7-why-pilotshala";

const WhyPilotshala = () => {
  return (
    <section className="w-full px-4 py-12 md:py-16  bg-blue-50">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              {WHY_LABEL}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {WHY_HEADING}
            </h2>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-lg bg-white shadow-sm">
            <Plane className="h-12 w-12 text-blue-600" />
            <h3 className="text-xl font-bold">{WHY_FEATURE_1_TITLE}</h3>
            <p className="text-gray-500">{WHY_FEATURE_1_DESC}</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-lg bg-white shadow-sm">
            <BookOpenIcon className="h-12 w-12 text-blue-600" />
            <h3 className="text-xl font-bold">{WHY_FEATURE_2_TITLE}</h3>
            <p className="text-gray-500">{WHY_FEATURE_2_DESC}</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-lg bg-white shadow-sm">
            <BeakerIcon className="h-12 w-12 text-blue-600" />
            <h3 className="text-xl font-bold">{WHY_FEATURE_3_TITLE}</h3>
            <p className="text-gray-500">{WHY_FEATURE_3_DESC}</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-lg bg-white shadow-sm">
            <SmartphoneIcon className="h-12 w-12 text-blue-600" />
            <h3 className="text-xl font-bold">{WHY_FEATURE_4_TITLE}</h3>
            <p className="text-gray-500">{WHY_FEATURE_4_DESC}</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-lg bg-white shadow-sm">
            <CheckCircle className="h-12 w-12 text-blue-600" />
            <h3 className="text-xl font-bold">{WHY_FEATURE_5_TITLE}</h3>
            <p className="text-gray-500">{WHY_FEATURE_5_DESC}</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-lg bg-white shadow-sm">
            <HeadphonesIcon className="h-12 w-12 text-blue-600" />
            <h3 className="text-xl font-bold">{WHY_FEATURE_6_TITLE}</h3>
            <p className="text-gray-500">{WHY_FEATURE_6_DESC}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

function BookOpenIcon(props: any) {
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
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function BeakerIcon(props: any) {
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
      <path d="M4.5 3h15" />
      <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
      <path d="M6 14h12" />
    </svg>
  );
}

function SmartphoneIcon(props: any) {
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
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

function HeadphonesIcon(props: any) {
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
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
    </svg>
  );
}

export default WhyPilotshala;
