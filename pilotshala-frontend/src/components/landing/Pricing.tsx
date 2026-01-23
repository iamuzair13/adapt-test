"use client";

import { getActivePlansApi } from "@/apis/plan";
import { useQuery } from "@tanstack/react-query";
import { PlanCard } from "@/components/dashboard/plan-card";
import PlanCardSkeleton from "@/components/dashboard/plan-card-skeleton";
import { Plan } from "@/utils/types";
import { FloatingCTA } from "@/components/floating-cta";
import {  CheckCircle } from "lucide-react";
import Image from "next/image";
const Pricing = () => {
    const plans = useQuery({
        queryKey: ["plans"],
        queryFn: getActivePlansApi,
        refetchOnWindowFocus: false,
        retry: 0,
      });
    
    
      // Removed automatic redirect to prevent conflicts with homepage navigation
      // useEffect(() => {
      //   if (token) router.push("/dashboard/subscription");
      // }, [token, user.verified, router]);
  return (
    <div className="flex flex-col ">
    <section className="w-full px-4 py-12 md:py-16 pt-24 bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/30 dark:to-background">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground">Pricing
            </h1>

          </div>
          <div className="flex items-center flex-wrap justify-between  w-full md:w-[70%] mx-auto">

            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black dark:bg-white rounded-full" />
              <span className="text-sm sm:text-base text-foreground">Real Exam Experience Mode</span>
            </div>
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black dark:bg-white rounded-full" />
              <span className="text-sm sm:text-base text-foreground">CPL Focused</span>
            </div>
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black dark:bg-white rounded-full" />
              <span className="text-sm sm:text-base text-foreground">Latest DGCA Pattern MCQs</span>
            </div>
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black dark:bg-white rounded-full" />
              <span className="text-sm sm:text-base text-foreground">24/7 Support</span>
            </div>


          </div>
        </div>
      </div>
    </section>

    <section className="w-full px-4 py-12 md:py-12 md:pb-24">
      <div className="container mx-auto">
        {plans.isLoading ? (
          <div className="flex flex-col items-center gap-4 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              {[1, 2, 3].map((plan: number) => (
                <PlanCardSkeleton key={plan} />
              ))}
            </div>
          </div>
        ) : plans.isError ? (
          <div className="flex items-center justify-center w-full h-full p-8">
            <p className="text-red-500">
              Error fetching plans: {plans.error.message}
            </p>
          </div>
        ) : plans.data?.length === 0 ? (
          <div className="flex items-center justify-center w-full h-full p-8">
            <p className="text-muted-foreground">
              No plans available. Please check back later.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              <div className="hidden sm:block lg:hidden col-span-2">
                <PlanCard
                  plan={plans.data?.find(
                    (p: Plan) => p.interval === "quarterly"
                  )}
                />
              </div>
              <PlanCard
                plan={plans.data?.find((p: Plan) => p.interval === "monthly")}
              />
              <div className="sm:hidden lg:block">
                <PlanCard
                  plan={plans.data?.find(
                    (p: Plan) => p.interval === "quarterly"
                  )}
                />
              </div>
              <PlanCard
                plan={plans.data?.find(
                  (p: Plan) => p.interval === "half-yearly"
                )}
              />
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-center w-full  gap-2 mt-12">
          <Image src="/testimonials/sukhbir.jpg" alt="Pricing Background" width={50} height={50} className="rounded-full h-16 w-16 border-2 border-gray-700 dark:border-gray-300"/>
          <p className="italic text-foreground">Their <strong>mock exam feature truly helped me reduce my stress</strong>- Sukhbir Singh (Student Pilot)</p>
        </div>
    </section>

    <FloatingCTA />
  </div>
  )
}

export default Pricing