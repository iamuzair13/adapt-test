"use client";
/* eslint-disable @next/next/no-img-element */
import { ArrowRightIcon, CheckCircle } from "lucide-react";
import React from "react";
import { useAuth } from "@/context/auth";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  PRACTICE_BUTTON_TEXT,
  PRACTICE_IMAGE_ALT,
  PRACTICE_IMAGE_SRC,
  PRACTICE_LIST,
  PRACTICE_MAIN_HEADING,
  PRACTICE_SUB_HEADING,
} from "@/content/landing-page/3-practice-like-pro";
import Image from "next/image";
const PracticeLikePro = () => {
  const { token } = useAuth();
  return (
    <section className="w-full px-4 py-12 md:py-16  bg-blue-50">
      <div className="container mx-auto">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800 w-fit">
              {PRACTICE_MAIN_HEADING}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {PRACTICE_SUB_HEADING}
            </h2>
            <ul className="space-y-2">
              {PRACTICE_LIST.map((item, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="mr-2 h-5 w-5 text-blue-600 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link
                className="w-full"
                href={token ? "/dashboard/practice" : "/pricing"}
              >
                <Button className="bg-blue-600 hover:bg-blue-700">
                  {PRACTICE_BUTTON_TEXT}{" "}
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative aspect-[1.4] w-full overflow-hidden rounded-xl shadow-xl">
            <Image
              src={PRACTICE_IMAGE_SRC}
              alt={PRACTICE_IMAGE_ALT}
              className="object-cover w-full h-full"
              width={1000}
              height={1000}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeLikePro;
