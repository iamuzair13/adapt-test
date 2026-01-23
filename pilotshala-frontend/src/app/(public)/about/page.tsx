"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaTelegram } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { openChatWidgetEvent } from "@/utils/events";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full px-4 py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                About <span className="text-blue-600">PilotShala</span>
              </h1>
              <p className="mx-auto max-w-4xl text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our realistic mock tests, chapter-by-chapter multiple-choice questions, and expert support 24 hours a day, seven days a week help students feel more confident and less stressed about their CPL exams. We turn pilot dreams into successful careers in the aviation industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="w-full px-4 py-12 md:py-16 mb-12">
        <div className="container mx-auto">
          <div className="flex flex-col justify-center space-y-4 w-full max-w-4xl mx-auto">
            {/* <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800 mb-4">
                Our Story
              </div> */}
            <h2 className="text-2xl text-center font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Our Story
            </h2>
            <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            The founders of Pilot Shala had a simple but powerful dream: to be there for every CPL candidate who wants to fly and every parent who believes in that dream.
            </p>
            <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Pilot Shala was made to make studying for the DGCA Commercial Pilot License exams easier, more effective, and less stressful. It was made by experienced pilots who know how stressful the exams can be, as well as developers who care about student success.
            </p>
            <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We know how hard it is to become a commercial pilot, you have to study for long hours and worry that you will fail. But every student can do their best if they have the right help, tools, and direction.
            </p>
            <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              TSo, to make sure that no student has to go through their pilot training journey alone, we created a platform that totally acts like a co-pilot by offering realistic DGCA mock tests, chapter-by-chapter MCQs, detailed performance analytics, and expert support 24 hours a day, 7 days a week.
            </p>
            <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Pilot Shala is more than just an online learning platform for students who study late at night and parents who quietly believe in them. It&apos;s a promise to help you pass your DGCA exams with confidence, lower your stress about the CPL exams, and help you remember what you&apos;ve learned.
            </p>
            <p className="text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            One practice test, one chapter, and one success at a time, we&apos;re helping aspiring pilots take off.
            </p>
          </div>
        </div>

        <h3 className="mt-20 mb-2 text-center text-muted-foreground font-medium">
          Follow Us on Social Media
        </h3>
        <div className="flex items-center gap-4 justify-center">
          <Link
            href="https://www.instagram.com/pilotshala/"
            target="_blank"
            className="text-blue-600 hover:text-blue-800 border size-10 rounded-full inline-flex items-center justify-center text-2xl"
          >
            <FaInstagram />
          </Link>
          <Link
            href="https://www.facebook.com/pilotshala"
            target="_blank"
            className="text-blue-600 hover:text-blue-800 border size-10 rounded-full inline-flex items-center justify-center text-2xl"
          >
            <FaFacebook />
          </Link>
          <Link
            href="https://t.me/pilotshala"
            target="_blank"
            className="text-blue-600 hover:text-blue-800 border size-10 rounded-full inline-flex items-center justify-center text-2xl"
          >
            <FaTelegram />
          </Link>
          <Link
            href="mailto:support@pilotshala.com"
            target="_blank"
            className="text-blue-600 hover:text-blue-800 border size-10 rounded-full inline-flex items-center justify-center text-2xl"
          >
            <IoMail />
          </Link>
        </div>
      </section>

      {/* Team Section */}
      <section className="hidden w-full px-4 py-12 md:py-24 lg:py-32">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800 mb-4">
                Our Team
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Meet the Experts Behind PilotShala
              </h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our team combines decades of aviation experience with expertise
                in education and technology.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
            {[
              {
                name: "Captain James Wilson",
                role: "Founder & CEO",
                bio: "Former Boeing 777 Captain with 15,000+ flight hours and 10 years of experience as a flight instructor.",
              },
              {
                name: "Dr. Emily Chen",
                role: "Chief Education Officer",
                bio: "Ph.D. in Education with specialization in aviation training methodologies and adult learning.",
              },
              {
                name: "Michael Rodriguez",
                role: "Chief Technology Officer",
                bio: "Software engineer with 15+ years of experience building educational technology platforms.",
              },
              {
                name: "Sarah Johnson",
                role: "Head of Content",
                bio: "Former FAA examiner with expertise in developing comprehensive aviation curriculum.",
              },
              {
                name: "David Thompson",
                role: "Head of Customer Success",
                bio: "Certified flight instructor with a passion for helping pilots achieve their career goals.",
              },
              {
                name: "Lisa Patel",
                role: "Data Science Lead",
                bio: "Specializes in learning analytics and adaptive educational systems for optimized learning.",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-2"
              >
                <div className="relative h-40 w-40 overflow-hidden rounded-full">
                  <Image
                    src={`/placeholder.svg?height=160&width=160`}
                    alt={member.name}
                    width={160}
                    height={160}
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-blue-600 text-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Join the PilotShala Community
              </h2>
              <p className="mx-auto max-w-[700px] text-blue-100 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Become part of a community of pilots dedicated to excellence and
                continuous improvement.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50"
                >
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <Button
                onClick={openChatWidgetEvent}
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-blue-700"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
