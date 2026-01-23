/* eslint-disable @next/next/no-img-element */
"use client";
import React, {  useState } from "react";
import {  CheckCircle, Play, ArrowRight, ChevronRight,  Mail, Compass, Cloud, Gavel, Settings, Plane, Headphones, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FaInstagram, FaYoutube, FaFacebook, FaTelegram } from "react-icons/fa6";
import { toastSuccess, toastError } from "@/utils/toast";


const GroundClassesPage = () => {
   const CLASSES_FEATURES = [
    "Exam-focused classes",
    "Concept clarity",
    "Daily doubt support",
    "Small batch",
    "Guarenteed improvement",
    "Free Full Pilotshala Access"
   ]

   // Form state
   const [formData, setFormData] = useState({
     fullName: "",
     email: "",
     mobile: "",
     education: ""
   });

   // Contact form state
   const [contactFormData, setContactFormData] = useState({
     fullName: "",
     email: "",
     phone: "",
     education: "",
     counsellingCourse: "",
     schedule: "",
     message: "",
     agreeToPrivacy: false
   });

   // Loading states
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [isContactSubmitting, setIsContactSubmitting] = useState(false);

   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const { name, value } = e.target;
     setFormData(prev => ({ ...prev, [name]: value }));
   };

   const handleContactInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
     const { name, value } = e.target;
     setContactFormData(prev => ({ ...prev, [name]: value }));
   };

   const handleContactSelectChange = (name: string, value: string) => {
     setContactFormData(prev => ({ ...prev, [name]: value }));
   };

   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     setContactFormData(prev => ({ ...prev, agreeToPrivacy: e.target.checked }));
   };

   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     setIsSubmitting(true);

     try {
       const response = await fetch("/api/google-sheets", {
         method: "POST",
         headers: {
           "Content-Type": "application/json",
         },
         body: JSON.stringify({
           formType: "demo-class-registration",
           ...formData,
           timestamp: new Date().toISOString(),
         }),
       });

       const data = await response.json();

       if (!response.ok) {
         throw new Error(data.error || "Failed to submit form");
      }

       toastSuccess("Form submitted successfully! We'll contact you soon.");
       setFormData({
         fullName: "",
         email: "",
         mobile: "",
         education: "",
       });
     } catch (error: unknown) {
       console.error("Error submitting form:", error);
       toastError(error);
     } finally {
       setIsSubmitting(false);
     }
   };

   const handleContactSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     setIsContactSubmitting(true);

     try {
       const response = await fetch("/api/google-sheets", {
         method: "POST",
         headers: {
           "Content-Type": "application/json",
         },
         body: JSON.stringify({
           formType: "contact-form",
           ...contactFormData,
           timestamp: new Date().toISOString(),
         }),
       });

       const data = await response.json();

       if (!response.ok) {
         throw new Error(data.error || "Failed to submit form");
       }

       toastSuccess("Form submitted successfully! We'll get back to you soon.");
       setContactFormData({
         fullName: "",
         email: "",
         phone: "",
         education: "",
         counsellingCourse: "",
         schedule: "",
         message: "",
         agreeToPrivacy: false,
       });
     } catch (error: unknown) {
       console.error("Error submitting contact form:", error);
       toastError(error);
     } finally {
       setIsContactSubmitting(false);
     }
   };


  return (
    <>
   <section className="bg-[#155DFC] overflow-hidden">
  <div className="max-w-7xl xl:max-w-screen-xl 2xl:max-w-screen-2xl mx-auto  px-4 sm:px-6 py-8 lg:py-12">
    <div className="grid lg:grid-cols-2 items-stretch gap-8 ">

      {/* LEFT: Content */}
      <div className="flex flex-col justify-center text-white">
        <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left space-y-5">

          <h1 className="text-2xl flex-1 sm:text-3xl md:text-4xl lg:text-6xl font-bold leading-tight
          ">
            <span className="block text-[#f7e300]">
              Clear your DGCA Exams
            </span>
            <span className="block">
              With Confidence
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-white/90 mx-auto lg:mx-0 font-md">
            India&apos;s most student-friendly DGCA coaching with proven results
          </p>

          <div className="flex justify-center lg:justify-start">
            <Link href="/dashboard/practice">
              <Button
                size="lg"
                className="bg-[#f7e300] hover:bg-[#f7e300] text-black font-bold px-8 sm:px-10 py-8 sm:py-8 text-lg sm:text-xl rounded-xl flex items-center gap-3 transition-all duration-300 mx-auto lg:mx-0 shadow-lg hover:shadow-xl"
              >
                Free Demo Classes
                <span className="bg-black text-white rounded-full p-1.5">
                  <Play className="h-4 w-4" />
                </span>
              </Button>
            </Link>
          </div>

          <div className="space-y-2 sm:space-y-3 sm:grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-3xl">
            {CLASSES_FEATURES.map((feature) => (
              <div key={feature} className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-[#f7e300] bg-black rounded-full shrink-0 mt-0.5" />
                <span className="text-white/90 text-sm sm:text-base">
                  {feature}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* RIGHT: Desktop Image (embedded, no overlap) */}
      <div className="hidden lg:flex items-stretch relative w-[calc(100%+2rem)] xl:w-[calc(100%+8rem)] 2xl:w-[calc(100%+8rem)]">
        <div className="absolute inset-y-0 inset-x-0 right-[-4rem] ">
          <img
            src="/gc-hero.jpeg"
            alt="Ground classes"
            className="h-full w-full object-cover rounded-3xl"
          />
        </div>
      </div>

      {/* MOBILE IMAGE */}
      <div className="lg:hidden mt-6">
        <img
          src="/gc-hero.jpeg"
          alt="Ground classes"
          className="w-full max-h-[500px] rounded-2xl"
        />
      </div>

    </div>
  </div>
</section>


    {/* What You Get Section */}
    <section className="w-full bg-white py-12 sm:py-16 lg:py-8 px-4 sm:px-6 lg:px-16 mb-24 lg:mb-0">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 lg:gap-12 max-h-screen">
        {/* Top Section - Image */}
        <div className="w-full">
          <div className="rounded-2xl object-top overflow-hidden max-w-7xl mx-auto lg:mx-0">
            <Image
              src="/gc-hero-2.jpeg"
              alt="Student learning online with headset and laptop"
              className="w-full h-full object-center max-h-[400px] object-cover"
              width={800}
              height={400}
            />
          </div>
        </div>

        {/* Bottom Section - Headline, Benefits, and Buttons */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12  h-[40vh] justify-between mb-12">
          {/* Left Side - Headline */}
          <div className="w-full ">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              <span className="text-orange-500">What You Get</span>{" "}
              <span className="text-black">With</span>{" "}
              <span className="">Pilot Shala</span>{" "} <br />
              <span className="text-black">Ground Classes</span>
            </h2>
            <div className="flex flex-col sm:flex-row  gap-4 mt-4 w-full">
          <Link 
            href="https://wa.me/917658899909?text=Hello%20Pilot%20Shala%20Team%2C%0AI%20would%20like%20to%20take%20the%20demo%20class%20for%20___." 
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 w-full "
          >
            <Button
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 sm:px-8 py-6 sm:py-7 text-base sm:text-lg rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full"
            >
              Get Demo Class
              <div className="bg-white/20 text-white rounded-full p-2">
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            </Button>
          </Link>
          <Link 
            href="https://wa.me/917658899909?text=Hello%20Pilot%20Shala%20Team%2C%0APlease%20send%20me%20the%20payment%20details.%20I%20would%20like%20to%20enroll%20in%20the%20ground%20classes." 
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 w-full"
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 sm:px-8 py-6 sm:py-7 text-base sm:text-lg rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full"
            >
              Enroll Directly
              <div className="bg-white/20 text-white rounded-full p-2">
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            </Button>
          </Link>
        </div>
          </div>

          {/* Right Side - Benefits List */}
          <div className="w-full lg:w-1/2 ">
            <div className="space-y-3 sm:space-y-4">
              {[
                "Exam-Oriented Notes (Easy to Revise)",
                "Daily Doubt-Solving Support",
                "Chapter-Wise Test Series",
                "Small Batch for Personal Attention",
                "Free Full Pilot Shala Access",
                "Unlimited classes until you pass"
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                  <span className="text-black text-base sm:text-lg">{benefit}</span>
                </div>
              ))}
            </div>
            
          </div>
        </div>

        {/* CTA Buttons */}
      
      </div>
    </section>

    {/* Our Proven Results Section */}
    <section className="w-full bg-[#F0F5FA] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16 mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Title and Bullet Points */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start mb-12">
          {/* Left Side - Title */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              <span className="text-black">Our Proven</span>{" "}
              <span className="text-orange-500">Results</span>
            </h2>
          </div>

          {/* Right Side - Bullet Points */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-end">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                <span className="text-black text-base sm:text-lg">
                  Students who came from zero aviation background
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                <span className="text-black text-base sm:text-lg">
                  Students who struggled for months before joining
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
           { name: "Meteorology", image: "/gc1.jpeg", marks: "92/100" },
           { name: "Air Navigation", image: "/gc2.jpeg", marks: "81/100" },
           {name: "Meteorology", image: "/gc3.jpeg", marks: "78/100" }, 
           {name: "Air Regulations", image: "/gc4.jpeg", marks: "78/100" },
           {name: "Air Regulations", image: "/gc5.jpeg", marks: "76/100" },
           {name: "RTR(A)", image: "/gc6.jpeg", marks: "72/100" }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl  shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300 relative max-h-[200px]"
            >
              <div className="relative h-[80%]  rounded-t-xl">
                <Image src={item.image} alt={item.name} width={1000} height={1000} className="w-full  h-full rounded-t-xl object-top object-cover " />
                
                {/* Yellow Ribbon with Marks - Right Half Centered */}
                <div className="absolute top-[30%] -right-12 sm:-right-8 lg:-right-12 -translate-y-1/2 w-1/2 h-full flex items-center justify-end ">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src="/gc-marks-ribbon.png"
                      alt="Marks"
                      width={1000}
                      height={1000}
                      className="max-w-full h-full object-contain  object-right scale-100 sm:scale-100 lg:scale-130"
                    />
                    <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black text-center font-bold text-xs sm:text-sm lg:text-lg whitespace-nowrap z-20">
                      {item.marks}
                    </p>
                  </div>
                </div>
              </div>
             
              {/* Name Bar - Bottom 1/3 */}
              <div className="bg-orange-500 rounded-b-xl py-2 px-4 h-[20%]">
                <p className="text-white text-center font-semibold text-base sm:text-lg">
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Demo Class Registration Section */}
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 lg:gap-8 items-stretch">
        {/* Left Side - Image */}
        <div className="w-full lg:w-1/2 flex-1 flex">
          <div className="rounded-2xl overflow-hidden w-full h-full flex-1">
            <Image
              src="/gc-form-1.jpeg"
              alt="Student attending online class"
              className="w-full h-full object-cover scale-200"
              width={600}
              height={600}
            />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex flex-col px-4 sm:px-6 lg:px-16">
          <div className="space-y-6 flex-1">
              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Only a{" "}
                <span className="text-orange-500">few seats</span>{" "}
                <span className="text-orange-500">left</span> for this batch
              </h2>

              {/* Sub-headline */}
              <p className="text-black text-base sm:text-lg">
                Confused about how to start your DGCA journey? Begin with a free demo class.
              </p>

              {/* Instruction */}
              <p className="text-black text-sm sm:text-base">
                Fill the form to get demo link on WhatsApp.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="flex flex-col gap-2">
                    <Input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="border-black/20 rounded-lg py-4 px-4"
                      required
                    />
                  </div>

                  {/* Email ID */}
                  <div className="flex flex-col gap-2">
                    <Input
                      type="email"
                      name="email"
                      placeholder="Email ID"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="border-black/20 rounded-lg py-4 px-4"
                      required
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="flex flex-col gap-2">
                    <Input
                      type="tel"
                      name="mobile"
                      placeholder="Mobile Number"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="border-black/20 rounded-lg py-4 px-4"
                      required
                    />
                  </div>

                  {/* Education Status */}
                  <div className="flex flex-col gap-2">
                    <Input
                      type="text"
                      name="education"
                      placeholder="Education Status"
                      value={formData.education}
                      onChange={handleInputChange}
                      className="border-black/20 rounded-lg py-4 px-4"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-orange-500 mx-auto hover:bg-orange-600 text-white font-bold px-8 py-6 sm:py-7 text-base sm:text-lg rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Get Demo Link"}
                  <div className="bg-white text-black  rounded-full p-2">
                    <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                </Button>
              </form>
            </div>
          </div>
      </div>
    </section>

    {/* Eligibility & Syllabus Section */}
    <section className="w-full bg-gray-100 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Section - Eligibility Requirements */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-start gap-2 sm:gap-4 mb-6 overflow-hidden">
              <div className="w-full">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="text-orange-500">Eligibility</span>{" "}
                  <span className="text-black">Requirements</span>
                </h2>
              </div>
              <div className="h-full max-w-32 lg:max-w-64 shrink-0">
                <Image 
                  src="/gc-eligibility-shape-1.png"
                  alt="Eligibility Requirements"
                  width={1000}
                  height={1000}
                  className="object-cover scale-190  lg:scale-190"
                />
              </div>
            </div>
            
            <p className="text-black text-base sm:text-lg mb-6">
              Before enrolling, make sure you meet the following requirements:
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold shrink-0 mt-1">
                  1
                </div>
                <div>
                  <p className="text-black font-semibold text-base sm:text-lg mb-1">Education:</p>
                  <p className="text-black/80 text-sm sm:text-base">Completed 10+2, with Physics and Mathematics.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold shrink-0 mt-1">
                  2
                </div>
                <div>
                  <p className="text-black font-semibold text-base sm:text-lg mb-1">Medical:</p>
                  <p className="text-black/80 text-sm sm:text-base">Valid Class II Medical Assessment.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold shrink-0 mt-1">
                  3
                </div>
                <div>
                  <p className="text-black font-semibold text-base sm:text-lg mb-1">Minimum Age:</p>
                  <p className="text-black/80 text-sm sm:text-base">Minimum of 17 years on the date of joining.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center  mt-8 gap-2">
        <p className="text-foreground">Still have questions?</p>
        <div className="flex items-center ">
          <Mail className="w-12 bg-orange-500 dark:bg-orange-600 -mr-5 z-10 border-2 border-white dark:border-gray-800 text-white h-12 p-2 rounded-full" />
          <Link href="mailto:support@pilotshala.com">
            <Button variant='default' className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-4 text-base sm:text-lg rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto">Contact Us</Button>
          </Link>
        </div>
        
      </div>
          </div>

          {/* Vertical Divider - Hidden on mobile */}
          <div className="hidden lg:block w-px bg-gray-300 border-dashed border-l-2 border-gray-400"></div>

          {/* Right Section - Syllabus Breakdown */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-start gap-2 sm:gap-4 mb-6 overflow-hidden">
              <div className="w-full">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="text-orange-500">Syllabus</span>{" "}
                  <span className="text-black">Breakdown</span>
                </h2>
              </div>
                <div className="h-full max-w-32 lg:max-w-64 shrink-0">
              <Image 
                src="/gc-eligibility-shape-2.png"
                alt="Syllabus Breakdown"
                width={1000}
                height={1000}
                className="object-cover scale-190 lg:scale-190"
              />
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {/* Meteorology - Blue */}
              <div className="relative">
                <div className="bg-white rounded-lg p-4  shadow-sm border border-gray-200 ">
                  <p className="text-black font-semibold text-base sm:text-lg text-center">Meteorology</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-blue-500 rounded-r-lg"></div>
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-blue-500 rounded-l-lg"></div>
              </div>

              {/* Air Regulations - Magenta */}
              <div className="relative">
                <div className="bg-white rounded-lg p-4  shadow-sm border border-gray-200">
                  <p className="text-black font-semibold text-base sm:text-lg text-center">Air Regulations</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-pink-500 rounded-r-lg"></div>
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-pink-500 rounded-l-lg"></div>
              </div>

              {/* Air Navigation - Green */}
              <div className="relative">
                <div className="bg-white rounded-lg p-4  shadow-sm border border-gray-200">
                  <p className="text-black font-semibold text-base sm:text-lg text-center">Air Navigation</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-green-500 rounded-r-lg"></div>
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-green-500 rounded-l-lg"></div>
              </div>

              {/* Technical General - Orange */}
              <div className="relative">
                <div className="bg-white rounded-lg p-4  shadow-sm border border-gray-200">
                  <p className="text-black font-semibold text-base sm:text-lg text-center">Technical General</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-orange-500 rounded-r-lg"></div>
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-orange-500 rounded-l-lg"></div>
              </div>

              {/* Technical Specific - Dark Orange/Brown */}
              <div className="relative">
                <div className="bg-white rounded-lg p-4  shadow-sm border border-gray-200">
                  <p className="text-black font-semibold text-base sm:text-lg text-center">Technical Specific</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-orange-700 rounded-r-lg"></div>
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-orange-700 rounded-l-lg"></div>
              </div>

              {/* RTR (A) - Red */}
              <div className="relative">
                <div className="bg-white rounded-lg p-4  shadow-sm border border-gray-200">
                  <p className="text-black font-semibold text-base sm:text-lg text-center">RTR (A)</p>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-red-500 rounded-r-lg"></div>
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-red-500 rounded-l-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* DGCA CPL Subjects Section */}
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            <span className="text-black">DGCA CPL</span>{" "}
            <span className="text-orange-500">Subjects We Cover</span>
          </h2>
          <p className="text-black text-base sm:text-lg">
            All subjects are taught with concept-based, exam-oriented methods
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 mb-8 max-w-4xl mx-auto">
          <table className="w-full">
            {/* Header */}
            <thead>
              <tr className="bg-orange-500">
                <th className="px-6 py-4 text-left text-white font-bold text-base sm:text-lg">
                  Subjects
                </th>
                <th className="px-6 py-4 text-right text-white font-bold text-base sm:text-lg">
                  Duration
                </th>
              </tr>
            </thead>
            {/* Body */}
            <tbody>
              {[
                { name: "Air Navigation", icon: Compass, duration: 60 },
                { name: "Aviation Meteorology", icon: Cloud, duration: 30 },
                { name: "Air Regulation", icon: Gavel, duration: 30 },
                { name: "Technical General", icon: Settings, duration: 60 },
                { name: "Technical Specific", icon: Plane, duration: 15 },
                { name: "Radio Telephony Restricted RTR (A)", icon: Headphones, duration: 60 },
              ].map((subject, index) => {
                const IconComponent = subject.icon;
                return (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <IconComponent className="h-5 w-5 text-orange-500 shrink-0" />
                        <span className="text-black font-medium text-sm sm:text-base">
                          {subject.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-black font-medium text-sm sm:text-base">
                        {subject.duration}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            href="https://wa.me/917658899909?text=Hello%20Pilot%20Shala%20Team%2C%0AI%20would%20like%20to%20take%20the%20demo%20class%20for%20___." 
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-orange-500 lg:min-w-[300px] hover:bg-orange-600 text-white font-bold px-6 sm:px-8 py-6 sm:py-7 text-base sm:text-lg rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto">
              Get Demo Class
              <div className="bg-white/20 text-white rounded-full p-2">
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            </Button>
          </Link>
          <Link 
            href="https://wa.me/917658899909?text=Hello%20Pilot%20Shala%20Team%2C%0APlease%20send%20me%20the%20payment%20details.%20I%20would%20like%20to%20enroll%20in%20the%20ground%20classes." 
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-blue-600 lg:min-w-[300px] hover:bg-blue-700 text-white font-bold px-6 sm:px-8 py-6 sm:py-7 text-base sm:text-lg rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto">
              Enroll Directly
              <div className="bg-white/20 text-white rounded-full p-2">
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            </Button>
          </Link>
        </div>
      </div>
    </section>

    {/* FAQs Section */}
    <section className="w-full bg-gray-100 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            <span className="text-orange-500">FAQs</span>{" "}
            <span className="text-black">About DGCA Ground Classes</span>
          </h2>
        </div>

        {/* FAQ Tabs Section */}
        <div className="mb-8">
          <Tabs defaultValue="General" className="w-full">
            <TabsList className="w-full justify-start overflow-x-auto bg-white rounded-lg p-1 h-auto mb-4">
              {["General", "Account & Billing", "Features & Content", "Technical Support"].map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="text-sm sm:text-base px-4 py-2 data-[state=active]:bg-gray-100 data-[state=active]:text-black rounded-md"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* General Tab Content */}
            <TabsContent value="General" className="pt-4">
              <Card className="bg-white shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-black">General Questions</CardTitle>
                  <CardDescription className="text-gray-500">
                    Frequently asked questions about General topics.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {[
                      {
                        question: "How long do DGCA ground classes usually take?",
                        answer: "It completely depends on the individual. On average, a student can clear all the DGCA exams within 6 months.",
                      },
                      {
                        question: "What are the usual class timings?",
                        answer: "Most batches run for 2-3 hours, either in the morning or evening. However, Pilot Shala classes are generally conducted in the evening.",
                      },
                      {
                        question: "What is the passing mark for DGCA exams?",
                        answer: "You need 70% in each subject to pass.",
                      },
                      {
                        question: "Do DGCA institutes provide study material? And if I fail, can I join again?",
                        answer: "Yes, most institutes provide complete study material including notes, question banks, practice papers, PPTs, and mock tests. And if you fail for any reason, Pilot Shala lets you rejoin the next batch for FREE, until you clear your exam.",
                      },
                      {
                        question: "Can I take DGCA classes while working a job?",
                        answer: "Yes, if you're working, you can join Pilot Shala's live classes because most of our sessions are held in the evening. And if you work night shifts, we can play the class recording for you during the day, and you can get all your doubts cleared in the doubt session.",
                      },
                      {
                        question: "Will I get class recordings?",
                        answer: "Most institutes provide class recordings, but it varies. However, Pilot Shala does not provide class recordings.",
                      },
                      {
                        question: "Is there an attempt limit for DGCA exams?",
                        answer: "No, you can attempt the subjects as many times as needed.",
                      },
                      {
                        question: "Are DGCA exams difficult?",
                        answer: "They can be difficult. If your concepts aren't clear, it may take you longer to clear the DGCA exams. But with strong concepts and regular practice, the exams become completely manageable.",
                      },
                      {
                        question: "Which are the best DGCA ground classes?",
                        answer: "Pilot Shala is considered one of the best DGCA ground class options. You get high-quality training from expert instructors who have over 5 years of teaching experience. You also receive Free 24×7 access to the practice platform, so you can study and practice anytime, anywhere, alongside the live classes. Along with ground classes, Pilot Shala also offers additional support services to help you throughout your preparation.",
                      },
                      {
                        question: "What is the fee range for DGCA ground classes?",
                        answer: "Fees range for DGCA ground classes varies from academy to academy. However, if you want to know the exact fee for Pilot Shala's ground classes, simply fill out the form and our team will share the complete details with you.",
                      },
                    ].map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                        <AccordionTrigger className="text-left font-medium text-black hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Account & Billing Tab Content */}
            <TabsContent value="Account & Billing" className="pt-4">
              <Card className="bg-white shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-black">Account & Billing Questions</CardTitle>
                  <CardDescription className="text-gray-500">
                    Frequently asked questions about Account & Billing topics.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {[
                      {
                        question: "How do I create an account on Pilot Shala?",
                        answer: "This website or app for your phone lets you sign up easily with either your email address or phone number. Just follow these easy steps to finish registering and start studying for the CPL exam.",
                      },
                      {
                        question: "I forgot my password. How can I reset it?",
                        answer: "On the page where you log in, click the 'Forgot Password' link. By email or text message, you'll get a link to reset your password. This will let you make a new password safely.",
                      },
                      {
                        question: "What payment methods are accepted on Pilot Shala?",
                        answer: "We take VISA, Mastercard, UPI, net banking, and wallets from all major card types. All transactions are safe and secure.",
                      },
                      {
                        question: "How do I upgrade subscription?",
                        answer: "Log in, then go to your dashboard or the pricing page and pick the plan that works best for you. After you finish paying, you'll have instant access to premium content.",
                      },
                      {
                        question: "Will my subscription renew automatically?",
                        answer: "There is no automatic renewal for subscriptions. If you want to keep using premium features after your subscription expires, you will have to manually renew it.",
                      },
                      {
                        question: "Do you offer refunds if I cancel my subscription early?",
                        answer: "Our policy says that we can't give refunds for subscription periods that haven't been used. Please read over the plan details before you buy.",
                      },
                      {
                        question: "Is my payment information secure?",
                        answer: "Of course. We only use the secure, encrypted payment gateways to make sure that all of your information is kept safe and also that all the transactions are safe as well.",
                      },
                    ].map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                        <AccordionTrigger className="text-left font-medium text-black hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Features & Content Tab Content */}
            <TabsContent value="Features & Content" className="pt-4">
              <Card className="bg-white shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-black">Features & Content Questions</CardTitle>
                  <CardDescription className="text-gray-500">
                    Frequently asked questions about Features & Content topics.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {[
                      {
                        question: "What type of content does Pilot Shala provide?",
                        answer: "Pilot Shala has all the MCQs organized by chapter, full-length practice tests, and performance analytics that are all carefully made to match the exact format of the DGCA CPL exam.",
                      },
                      {
                        question: "Are the mock tests based on actual DGCA exam formats?",
                        answer: "Yes, our practice tests are carefully made to be very similar to the length, level of difficulty, and format of real CPL exams. This surely gives you a very realistic exam experience that helps you prepare well.",
                      },
                      {
                        question: "Which subjects are covered on Pilot Shala?",
                        answer: "Pilot Shala teaches all the important topics for the DGCA CPL, such as air navigation, meteorology, air regulations, technical general topics, and technical specific topics.",
                      },
                      {
                        question: "Is the question bank updated regularly?",
                        answer: "Of course. Our team of experts is always going over the question bank and adding to it so that it fits with the latest DGCA syllabus and exam trends.",
                      },
                      {
                        question: "Will I get detailed solutions for each question?",
                        answer: "Yes, most questions have answers or references that explain them to help you learn faster and get the right answers.",
                      },
                      {
                        question: "Can I track my progress and performance?",
                        answer: "Of course. Pilot Shala gives you the real-time analytics, such as your strengths and weaknesses by topic, an analysis of your time, and also a way to track your progress over multiple attempts.",
                      },
                      {
                        question: "Are the questions shuffled in each attempt?",
                        answer: "Yes, questions and answers are mixed up at random on each try to make it feel like a real test.",
                      },
                      {
                        question: "Is there a time limit for each mock test?",
                        answer: "Yes. All tests have time limits to match the format like those set by the DGCA: 90 minutes and 180 minutes.",
                      },
                    ].map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                        <AccordionTrigger className="text-left font-medium text-black hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Technical Support Tab Content */}
            <TabsContent value="Technical Support" className="pt-4">
              <Card className="bg-white shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-black">Technical Support Questions</CardTitle>
                  <CardDescription className="text-gray-500">
                    Frequently asked questions about Technical Support topics.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {[
                      {
                        question: "I'm facing issues logging into my account. What should I do?",
                        answer: "First, make sure that the password and email address you're using are correct. If the issue still happens, try the 'Forgot Password' option or get quick help from our support team, who are available 24/7.",
                      },
                      {
                        question: "My test isn't loading or the screen is stuck. How do I fix this?",
                        answer: "This could happen, if you refresh the page, it would be better if you clear all your browser's cache, or use a different browser. We suggest that you use the most recent version of Google Chrome for the best experience.",
                      },
                      {
                        question: "My answers didn't get submitted after the test. What should I do?",
                        answer: "Call our support team right away, as they are available 24*7 for you, if you lost your connection or had a problem. Depending on the circumstances, we might be able to get back your attempt or give you a second chance.",
                      },
                      {
                        question: "Can I access Pilot Shala from my phone or tablet?",
                        answer: "Yes! You can study for your DGCA CPL exams whenever and wherever you want because Pilot Shala is mobile-friendly and works well on phones, tablets, and computers.",
                      },
                      {
                        question: "I'm not receiving OTPs or verification emails. Why?",
                        answer: "Check the folders for spam or ads. Wait a few minutes or try sending it again if it's still not there. You can also get in touch with support if the problem keeps happening.",
                      },
                      {
                        question: "Why is the timer not working properly during the test?",
                        answer: "Some people may not be able to connect to the internet properly. Before you start a timed test, make sure your connection is stable.",
                      },
                      {
                        question: "My progress is not saving. What should I do?",
                        answer: "Before taking a test, make sure you're logged in. To see if the problem goes away, log out and then back in or try on a different device.",
                      },
                      {
                        question: "How do I report a bug or error in the platform?",
                        answer: "If you see any bugs, wrong questions, or errors on the platform, please use the 'Report Issue' button (if it's there) or email us at support@pilotshala.com with a screenshot, Question ID, or short description.",
                      },
                      {
                        question: "Is my data safe on Pilot Shala?",
                        answer: "Yes, your personal information, test records, and payment information are safe with us because we use secure encryption and other well-known technologies.",
                      },
                      {
                        question: "How quickly does your support team respond?",
                        answer: "Our customer service team is available 24 hours a day, seven days a week, and usually gets back to you within a few hours, so you'll never be stuck while you're getting ready.",
                      },
                    ].map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                        <AccordionTrigger className="text-left font-medium text-black hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* CTA Section */}
        <div className="flex items-center justify-center mt-8 gap-2">
        <p className="text-foreground">Still have questions?</p>
        <div className="flex items-center ">
          <Mail className="w-12 bg-orange-500 dark:bg-orange-600 -mr-5 z-10 border-2 border-white dark:border-gray-800 text-white h-12 p-2 rounded-full" />
          <Link href="mailto:support@pilotshala.com">
            <Button variant='default' className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-4 text-base sm:text-lg rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto">Contact Us</Button>
          </Link>
        </div>
        
      </div>
      </div>
    </section>

    {/* Contact Us Section */}
    <section className="w-full bg-orange-500 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Column - Contact Information */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Contact us
                </h2>
                <p className="text-white text-base sm:text-lg">
                  Have questions about Pilot Shala Ground Classes? Our friendly team is here to help.
                </p>
              </div>

              <div className="space-y-4 text-white">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0" />
                  <a href="https://wa.me/917658899909" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    WhatsApp: +91-76588-99909
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0" />
                  <a href="tel:+918421969473" className="hover:underline">
                    Call: +91-84219-69473
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0" />
                  <a href="mailto:support@pilotshala.com" className="hover:underline">
                    Email: support@pilotshala.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/pilotshala/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-linear-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="Instagram"
                >
                  <FaInstagram className="h-6 w-6 text-white" />
                </a>
                <a
                  href="https://www.facebook.com/pilotshala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="Facebook"
                >
                  <FaFacebook className="h-6 w-6 text-white" />
                </a>
                <a
                  href="https://t.me/pilotshala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="Telegram"
                >
                  <FaTelegram className="h-6 w-6 text-white" />
                </a>
                <a
                  href="https://www.youtube.com/channel/UC9dAivvsG_PZWQHkg69TDEg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-red-600 flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="YouTube"
                >
                  <FaYoutube className="h-6 w-6 text-white" />
                </a>
              </div>
            </div>

            {/* Logo */}
            <div className="mt-8 lg:mt-0">
              <Link href="/" className="flex items-center gap-2">
                <Plane className="h-6 w-6 text-white" />
                <span className="text-white font-bold text-xl">PilotShala.</span>
              </Link>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="w-full lg:w-1/2">
            <p className="text-white text-base sm:text-lg mb-6">
              Join the Pilot Shala Ground Classes and get instant updates on aviation jobs, career opportunities, and industry news.
            </p>

            <Card className="bg-white shadow-lg rounded-xl p-6">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="contact-fullName" className="text-black">Full Name</Label>
                  <Input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    placeholder="Full name"
                    value={contactFormData.fullName}
                    onChange={handleContactInputChange}
                    className="w-full"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="contact-email" className="text-black">Email</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="user@gmail.com"
                    value={contactFormData.email}
                    onChange={handleContactInputChange}
                    className="w-full"
                    required
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <Label htmlFor="contact-phone" className="text-black">Phone number</Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91-"
                    value={contactFormData.phone}
                    onChange={handleContactInputChange}
                    className="w-full"
                    required
                  />
                </div>

                {/* Education */}
                <div className="space-y-2">
                  <Label htmlFor="contact-education" className="text-black">Education</Label>
                  <Select
                    value={contactFormData.education}
                    onValueChange={(value) => handleContactSelectChange("education", value)}
                    required
                  >
                    <SelectTrigger id="contact-education" className="w-full">
                      <SelectValue placeholder="Select one..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10th">10th</SelectItem>
                      <SelectItem value="12th">12th</SelectItem>
                      <SelectItem value="diploma">Diploma</SelectItem>
                      <SelectItem value="bachelor">Bachelor&apos;s Degree</SelectItem>
                      <SelectItem value="master">Master&apos;s Degree</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Counselling / Course */}
                <div className="space-y-2">
                  <Label htmlFor="contact-counselling" className="text-black">Counselling / Course</Label>
                  <Select
                    value={contactFormData.counsellingCourse}
                    onValueChange={(value) => handleContactSelectChange("counsellingCourse", value)}
                    required
                  >
                    <SelectTrigger id="contact-counselling" className="w-full">
                      <SelectValue placeholder="Select one..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="counselling">Counselling</SelectItem>
                      <SelectItem value="course">Course</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Schedule */}
                <div className="space-y-2">
                  <Label htmlFor="contact-schedule" className="text-black">Schedule</Label>
                  <Select
                    value={contactFormData.schedule}
                    onValueChange={(value) => handleContactSelectChange("schedule", value)}
                    required
                  >
                    <SelectTrigger id="contact-schedule" className="w-full">
                      <SelectValue placeholder="Select one..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning</SelectItem>
                      <SelectItem value="evening">Evening</SelectItem>
                      <SelectItem value="weekend">Weekend</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="text-black">How can we help?</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Type your message..."
                    value={contactFormData.message}
                    onChange={handleContactInputChange}
                    className="w-full min-h-24"
                    required
                  />
                </div>

                {/* Privacy Policy Checkbox */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="contact-privacy"
                    checked={contactFormData.agreeToPrivacy}
                    onChange={handleCheckboxChange}
                    className="mt-1 h-4 w-4 rounded border-gray-300"
                    required
                  />
                  <Label htmlFor="contact-privacy" className="text-sm text-gray-600 cursor-pointer">
                    You agree to our friendly{" "}
                    <Link href="/privacy" className="underline hover:text-orange-500" target="_blank">
                      privacy policy.
                    </Link>
                  </Label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isContactSubmitting}
                  className="w-full bg-black hover:bg-gray-800 text-white font-bold py-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isContactSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default GroundClassesPage;
