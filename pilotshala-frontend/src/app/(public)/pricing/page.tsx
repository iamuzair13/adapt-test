"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import Image from "next/image";
import { getActivePlansApi } from "@/apis/plan";
import { useQuery } from "@tanstack/react-query";
import { PlanCard } from "@/components/dashboard/plan-card";
import PlanCardSkeleton from "@/components/dashboard/plan-card-skeleton";
import { Plan } from "@/utils/types";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";
import { FloatingCTA } from "@/components/floating-cta";
import { QrCode, AlertTriangle, CheckCircle } from "lucide-react";

export default function PricingPage() {
  const plans = useQuery({
    queryKey: ["plans"],
    queryFn: getActivePlansApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const { token, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (token) router.push("/dashboard/subscription");
  }, [token, user.verified, router]);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full px-4 py-12 md:py-16 pt-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Pricing
              </h1>

            </div>
            <div className="flex items-center flex-wrap gap-4 justify-between w-full md:w-[80%] mx-auto">

              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black rounded-full" />
                <span className=" text-sm sm:text-base">Real Exam Experience Mode</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black rounded-full" />
                <span className=" text-sm sm:text-base">CPL Focused</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black rounded-full" />
                <span className=" text-sm sm:text-base">Latest DGCA Pattern MCQs</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#f7e300] flex-shrink-0 bg-black rounded-full" />
                <span className=" text-sm sm:text-base">24/7 Support</span>
              </div>


            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 md:py-16 md:pb-24">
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
        <div className="flex items-center justify-center w-full  gap-2 mt-8">
          <Image src="https://lh3.googleusercontent.com/a/ACg8ocL8Zm1f-JF2CUpJ2WlyuHomACEhTctGsQMB9m7GpQPEk_ba6UWi=s96-c" alt="Pricing Background" width={50} height={50} className="rounded-full border-2 border-gray-700"/>
          <p>Their <strong>mock exam feature truly helped me reduce my stress</strong>- Sukhbir Singh (Student Pilot)</p>
        </div>
      </section>

      <section className="hidden w-full px-4 py-12 md:py-20 bg-gray-50 text-center">
        <div className="container mx-auto">
          <h2 className="text-xl text-center w-full font-semibold mb-4 gap-2">
            Billing Contact Details
          </h2>
          <div className="text-gray-700">
            <p className="font-medium">Jatin Mutneja</p>
            <p className="font-mono">+91 76588 99909</p>
            <p>Pyramid Urban Home, Sector 70A, Gurgaon, 122001</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-gray-50 hidden">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Have questions about our pricing? Find answers to common
                questions below.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-3xl gap-6 mt-12">
            {[
              {
                question: "Can I switch plans later?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you'll be charged the prorated difference. If you downgrade, the new rate will apply at the start of your next billing cycle.",
              },
              {
                question: "Is there a discount for annual billing?",
                answer:
                  "Yes, we offer a 20% discount when you choose annual billing for any of our plans.",
              },
              {
                question: "Do you offer special pricing for flight schools?",
                answer:
                  "Yes, we offer special pricing for flight schools and training organizations. Please contact our sales team for more information.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.",
              },
              {
                question: "Can I cancel my subscription anytime?",
                answer:
                  "Yes, you can cancel your subscription at any time. If you cancel, you'll still have access to your plan until the end of your current billing period.",
              },
              {
                question: "Do you offer refunds?",
                answer:
                  "We offer a 30-day money-back guarantee for all new subscriptions. If you're not satisfied with our service, contact us within 30 days of your purchase for a full refund.",
              },
            ].map((faq, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-xl">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-[#EFF6FF]">
        <h1 className="text-center text-xl md:text-2xl font-bold mb-4">This is a backup method. For faster access, please use the default payment gateway</h1>
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-xl bg-[#EFF6FF]">
            <div className="flex flex-col lg:flex-row min-h-[500px]">
              {/* Left: Instructions */}
              <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-center bg-blue-600 text-blue-100 rounded-l-xl shadow-lg shadow-blue-200/50">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <QrCode className="w-6 h-6 mr-3" />
                  Manual QR Code Payment
                </h2>
                <p className="text-blue-100 mb-6">
                  For issues with the default payment gateway.
                </p>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">3 Simple Steps</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start">
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg mr-4">1</div>
                        <div>
                          <p className="font-semibold">Login or Sign Up</p>
                          <p className="text-blue-100">Create or log in to your account before paying.</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg mr-4">2</div>
                        <div>
                          <p className="font-semibold">Scan & Pay</p>
                          <p className="text-blue-100">Use any UPI app to scan the QR and pay for your chosen plan.</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg mr-4">3</div>
                        <div>
                          <p className="font-semibold">Share Proof</p>
                          <p className="text-blue-100">WhatsApp payment screenshot & your login email to <br /><span className="font-mono text-blue-100 font-bold">76588-99909</span>.</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="p-4 w-full mt-6">
                  <div className="flex items-center mb-2"> <AlertTriangle className="w-6 h-6 mr-3" /> <h1 className="text-xl font-bold">Important Notes</h1></div>
                  <ul className="list-disc mt-2 flex flex-col gap-2 text-md text-blue-100 px-4 list-outside">
                    <li>Use the default gateway for instant activation.</li>
                    <li>Manual activation: 2-4 hrs (10 AM-10 PM), 6-8 hrs otherwise.</li>
                    <li>You will be notified upon activation.</li>
                    <li>For support, email <strong>support@pilotshala.com</strong>. The number is for payments only.</li>
                  </ul>
                </div>
              </div>
              {/* Right: QR Code */}
              <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center items-center space-y-6 rounded-r-xl mt-8 lg:mt-0 bg-blue-700 text-blue-100 shadow-lg shadow-blue-200/50">
                <div className="flex-1 flex items-center justify-center">
                  <Image
                    src="/payment-qr.jpg"
                    alt="QR Code for Manual Payment"
                    width={300}
                    height={300}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FloatingCTA />
    </div>
  );
}
