"use client";
import { useAuth } from "@/context/auth";
import { ArrowRightIcon, CheckCircle } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import {
  CTA_HEADING,
  CTA_DESC,
  CTA_SUBHEADING,
  CTA_LIST_1,
  CTA_LIST_2,
  CTA_LIST_3,
  CTA_LIST_4,
  CTA_LIST_5,
  CTA_BUTTON,
  CTA_BOTTOM_LINE_1,
  CTA_BOTTOM_LINE_2,
} from "@/content/landing-page/8-cta-section";

const CTASection = () => {
  const { token } = useAuth();
  return (
    <section
      className={`w-full px-4 py-12 md:py-16 bg-gradient-to-bl from-blue-900 to-blue-500 text-white`}
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:items-center justify-center text-center lg:text-left">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {CTA_HEADING}
            </h2>
            <p className="mx-auto text-blue-100 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {CTA_DESC}
            </p>
          </div>
          <div className="space-y-4 w-full max-w-sm mx-auto flex flex-col lg:items-start">
            <h3 className="text-3xl font-bold mt-6">{CTA_SUBHEADING}</h3>
            <ul className="space-y-2 text-left">
              <li className="flex items-start">
                <CheckCircle className="mr-4 size-4 mt-1 text-white flex-shrink-0" />
                <span>{CTA_LIST_1}</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-4 size-4 mt-1 text-white flex-shrink-0" />
                <span>{CTA_LIST_2}</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-4 size-4 mt-1 text-white flex-shrink-0" />
                <span>{CTA_LIST_3}</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-4 size-4 mt-1 text-white flex-shrink-0" />
                <span>{CTA_LIST_4}</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-4 size-4 mt-1 text-white flex-shrink-0" />
                <span>{CTA_LIST_5}</span>
              </li>
            </ul>
            <Link
              className="w-full"
              href={token ? "/dashboard/exams" : "/pricing"}
            >
              <Button className="bg-white hover:bg-gray-100 text-blue-600 w-full">
                {CTA_BUTTON} <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <p className="text-blue-100 italic">{CTA_BOTTOM_LINE_1}</p>
            <p className="text-blue-100">{CTA_BOTTOM_LINE_2}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
