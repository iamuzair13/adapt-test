"use client";
import {
  getActivePlansApi,
  getAllPlansApi,
  pauseSubscriptionApi,
  resumeSubscriptionApi,
} from "@/apis/plan";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { PlanCard } from "@/components/dashboard/plan-card";
import { PaymentsList } from "@/components/dashboard/payments";
import { useMutation, useQuery } from "@tanstack/react-query";
import { HERO_FEATURES } from "@/content/landing-page/1-hero-section";
import React from "react";
import { useAuth } from "@/context/auth";
import Image from "next/image";
import { CheckCircle, QrCode } from "lucide-react";
import { AlertTriangle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { toastError } from "@/utils/toast";

interface Plan {
  _id: string;
  title: string;
  price: number;
  interval: string;
  description?: string;
}

const Subscriptions = () => {
  const { user, refreshUser, hasActiveSubscription } = useAuth();
  const plans = useQuery({
    queryKey: ["plans"],
    queryFn:
      process.env.NODE_ENV === "development" && user?.isAdmin
        ? getAllPlansApi
        : getActivePlansApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const pause = useMutation({
    mutationFn: pauseSubscriptionApi,
    onSuccess: () => {
      toast.success("Auto-renewal disabled!");
      refreshUser();
    },
    onError: toastError,
  });

  const resume = useMutation({
    mutationFn: resumeSubscriptionApi,
    onSuccess: () => {
      toast.success("Auto-renewal enabled!");
      refreshUser();
    },
    onError: toastError,
  });

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Subscription"
        desc="Manage your subscription and access plans."
      />
      <div className="flex flex-wrap justify-center gap-4 text-sm">
        {HERO_FEATURES.map((feature, index) => (
          <div key={index} className="flex items-center">
            <CheckCircle className="mr-1 h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-foreground">{feature}</span>
          </div>
        ))}
      </div>
      {plans.isLoading ? (
        <div className="flex items-center justify-center w-full h-full p-8">
          <p className="text-muted-foreground">Loading...</p>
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
         
          
          {hasActiveSubscription && (
            <div className="flex flex-row items-center gap-2 w-full">
              <Switch
                onClick={() => {
                  if (user?.subscription?.auto_pay) pause.mutate();
                  else resume.mutate();
                }}
                checked={user?.subscription?.auto_pay}
                disabled={
                  (!user?.razorpay?.subscriptionId?.startsWith("sub_") ||
                  user?.subscription?.status === "active"
                    ? false
                    : true) ||
                  resume.isPending ||
                  pause.isPending
                }
              />
              <p className="text-sm font-semibold text-foreground">Auto Renewal</p>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 w-full">
            {plans.data
              .sort((a: Plan, b: Plan) => a.price - b.price)
              .map((plan: Plan) => (
                <PlanCard key={plan._id} plan={plan} />
              ))}
          </div>
        </div>
      )}
      <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-[#EFF6FF] dark:bg-blue-950/30">
        <h1 className="text-center text-xl md:text-2xl font-bold mb-4 text-foreground">
          This is a backup method. For faster access, please use the default
          payment gateway
        </h1>
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-xl bg-[#EFF6FF] dark:bg-blue-950/30">
            <div className="flex flex-col lg:flex-row min-h-[500px]">
              {/* Left: Instructions */}
              <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-center bg-blue-600 dark:bg-blue-800 text-blue-100 rounded-l-xl shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <QrCode className="w-6 h-6 mr-3" />
                  Manual QR Code Payment
                </h2>
                <p className="text-blue-100 dark:text-blue-200 mb-6">
                  For issues with the default payment gateway.
                </p>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      3 Simple Steps
                    </h3>
                    <ul className="space-y-4">
                      <li className="flex items-start">
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg mr-4">
                          1
                        </div>
                        <div>
                          <p className="font-semibold">Login or Sign Up</p>
                          <p className="text-blue-100">
                            Create or log in to your account before paying.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg mr-4">
                          2
                        </div>
                        <div>
                          <p className="font-semibold">Scan & Pay</p>
                          <p className="text-blue-100">
                            Use any UPI app to scan the QR and pay for your
                            chosen plan.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-blue-600 font-bold text-lg mr-4">
                          3
                        </div>
                        <div>
                          <p className="font-semibold">Share Proof</p>
                          <p className="text-blue-100">
                            WhatsApp payment screenshot & your login email to{" "}
                            <br />
                            <span className="font-mono text-blue-100 font-bold">
                              76588-99909
                            </span>
                            .
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="p-4 w-full mt-6">
                  <div className="flex items-center mb-2">
                    {" "}
                    <AlertTriangle className="w-6 h-6 mr-3" />{" "}
                    <h1 className="text-xl font-bold">Important Notes</h1>
                  </div>
                  <ul className="list-disc mt-2 flex flex-col gap-2 text-md text-blue-100 px-4 list-outside">
                    <li>Use the default gateway for instant activation.</li>
                    <li>
                      Manual activation: 2-4 hrs (10 AM-10 PM), 6-8 hrs
                      otherwise.
                    </li>
                    <li>You will be notified upon activation.</li>
                    <li>
                      For support, email <strong>support@pilotshala.com</strong>
                      . The number is for payments only.
                    </li>
                  </ul>
                </div>
              </div>
              {/* Right: QR Code  Payments*/}
              <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center items-center space-y-6 rounded-r-xl mt-8 lg:mt-0 bg-blue-700 dark:bg-blue-900 text-blue-100 dark:text-blue-200 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50">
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
      <PaymentsList />
    </div>
  );
};
export default Subscriptions;
