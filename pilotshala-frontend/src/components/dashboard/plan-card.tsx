"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  cancelSubscriptionApi,
  confirmRazorpayApi,
  createSessionApi
} from "@/apis/plan";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
} from "@/components/ui/dialog";
import { useAuth } from "@/context/auth";
import { cn } from "@/lib/utils";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import { CheckCircleIcon, Clock12Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import dayjs from "dayjs";

const getMonthlyAmount = (price: number, interval: string) => {
  if (!interval || !price) {
    return `₹0/month`;
  }

  if (interval === "monthly") {
    return `₹${price}/month`;
  } else if (interval === "quarterly") {
    return `₹${(price / 3).toFixed(0)}/month`;
  } else if (interval === "half-yearly") {
    return `₹${(price / 6).toFixed(0)}/month`;
  } else if (interval === "yearly") {
    return `₹${(price / 12).toFixed(0)}/month`;
  }
  return `₹${price}/month`;
};

interface Plan {
  _id: string;
  title: string;
  price: number;
  interval: string;
  description?: string;
}

interface PlanCardProps {
  plan: Plan;
}
export const PlanCard: React.FC<PlanCardProps> = ({ plan }) => {
  const { user, refreshUser, token } = useAuth();
  const router = useRouter();

  const [changeModal, setChangeModal] = React.useState(false);
  const [cancelModal, setCancelModal] = React.useState(false);
  const [successModal, setSuccessModal] = React.useState(false);
  const [paymentTypeModal, setPaymentTypeModal] = React.useState(false);
  const [selectedPaymentType, setSelectedPaymentType] = React.useState<'one-time' | 'recurring'>('one-time');


  const confirmRazorpay = useMutation({
    mutationFn: confirmRazorpayApi,
    onSuccess: () => {
      refreshUser();
      setSuccessModal(true);
    },
    onError: toastError,
  });

  const razorpayCheckout = (sessionData: any) => {
    console.log('Razorpay checkout data:', sessionData); // Debug log

    // Determine if it's a subscription or order
    const isSubscription = sessionData.is_subscription || sessionData.plan_id !== undefined;

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      name: "PilotShala",
      description: isSubscription ? "Subscription" : "One-time Payment",

      // ✅ Conditionally set the appropriate fields
      ...(isSubscription
        ? {
          // For recurring subscriptions
          subscription_id: sessionData.id,
        }
        : {
          // For one-time orders
          order_id: sessionData.id,
          amount: sessionData.amount,
          currency: sessionData.currency || 'INR',
        }
      ),

      handler: function (response: any) {
        console.log('Payment success response:', response);
        console.log('Payment type was:', isSubscription ? 'subscription' : 'order');

        confirmRazorpay.mutate({
          formData: response,
        });
      },

      modal: {
        ondismiss: function () {
          console.log('Payment cancelled by user');
          // Optional: Show cancellation message
          toast.info('Payment cancelled');
        }
      },

      prefill: {
        name: user?.name || "",
        email: user?.email || "",
      },
      config: {
        display: {
          blocks: {
            banks: {
              name: "Pay using Bank",
              instruments: [
                {
                  method: "card",
                },
                {
                  method: "netbanking",
                },
                {
                  method: "wallet",
                },
                {
                  method: "emi",
                },
                {
                  method: "upi",
                },
              ],
            },
          },
          sequence: ["block.banks"],
          preferences: {
            show_default_blocks: false,
            hide: [
              {
                method: "automatic",
              },
            ],
          },
        },
      },
      theme: {
        color: "#3399cc",
      },
    };

    console.log('Final Razorpay options:', options);
    console.log('Payment type:', isSubscription ? 'Subscription' : 'Order');

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const checkout = useMutation({
    mutationFn: createSessionApi,
    onSuccess: (data) => {
      console.log('Session created:', data);
      console.log('Payment type:', data.payment_type);
      console.log('Is subscription:', data.is_subscription);

      // Check if subscription was already activated
      if (data.subscription?.status === 'active') {
        console.error('SUBSCRIPTION ACTIVATED WITHOUT PAYMENT!');
        toast.error('Error: Subscription activated without payment. Please contact support.');
        return;
      }

      // ✅ Pass the entire session data object
      razorpayCheckout(data);
    },
    onError: (error) => {
      console.error('Checkout error:', error);
      toastError(error);
    },
  });

  const cancel = useMutation({

    mutationFn: cancelSubscriptionApi,
    onSuccess: () => {
      toast.success("Subscription cancelled successfully");
      setCancelModal(false);
      window.location.reload();
    },
    onError: toastError,
  });

  const isSubscribed =
    user?.subscription?.plan === plan._id &&
    user?.subscription?.status === "active";
  const isExpired =
    user?.subscription?.plan === plan._id &&
    user?.subscription?.status === "expired";
  const expiry = user?.subscription?.expire;

  const daysLeft = expiry ? dayjs(expiry).diff(dayjs(), "days") : 0;

  const intervalMapping = {
    monthly: "1 Month",
    quarterly: "3 Months",
    "half-yearly": "6 Months",
    yearly: "12 Months",
  };

  const hasActivePlan = user?.subscription?.plan === plan._id && user?.subscription?.status === "active";



  const features = plan.description
    ? plan.description.split("\n").filter((f: string) => f && f.trim() !== "")
    : [];

  const handlePaymentTypeSelection = (paymentType: 'one-time' | 'recurring') => {
    setSelectedPaymentType(paymentType);
    setPaymentTypeModal(false);

    // Proceed with checkout based on payment type
    checkout.mutate({
      id: plan._id,
      gateway: "razorpay",
      paymentType: paymentType,
    });
  };

  const handleSubscribeClick = () => {
    if (!token) {
      router.push(
        "/login?redirect=/dashboard/subscription&plan=" + plan._id
      );
      return;
    }

    if (hasActivePlan || user?.subscription?.free === true) {
      setChangeModal(true);
    } else {
      setPaymentTypeModal(true);
    }
  };

  return (
    <div className="flex flex-col">
      <div
        className={cn(
          `relative flex flex-col p-4 border rounded-xl bg-card`,
          isSubscribed &&
          "border-sky-200 dark:border-sky-700 ring-2 ring-offset-3 ring-blue-700 dark:ring-blue-500 bg-gradient-to-br from-sky-200 to-rose-50 dark:from-sky-900/50 dark:to-rose-950/50"
        )}
      >
        {changeModal && (
          <Dialog
            open={changeModal}
            onOpenChange={(v) => !v && setChangeModal(false)}
          >
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold">Change Subscription</h2>
                  <p className="text-sm text-muted-foreground mb-8">
                    You are already subscribed to a plan. If you want to continue,
                    the subscription will be <b>Immediatly cancelled</b> and you
                    will be redirected to checkout to pay for the new plan. Please
                    confirm if you want to proceed.
                  </p>
                </div>
              </DialogHeader>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setChangeModal(false);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setChangeModal(false);
                    checkout.mutate({
                      id: plan._id,
                      gateway: "razorpay",
                      paymentType: "recurring", // Default to recurring for plan changes
                    });
                  }}
                >
                  Yes, Proceed
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {cancelModal && (
          <Dialog
            open={cancelModal}
            onOpenChange={(v) => !v && setCancelModal(false)}
          >
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold">Cancel Subscription</h2>
                  <p className="text-sm text-muted-foreground mb-8">
                    Note: You are about to cancel your subscription. If you confirm now, your access to <strong>Pilot Shala will be removed immediately.</strong>  After cancellation, you will no longer be able to use any of our features. Please confirm if you wish to proceed.
                  </p>
                </div>
              </DialogHeader>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setCancelModal(false);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  disabled={cancel.isPending}
                  variant="destructive"
                  onClick={() => {
                    cancel.mutate();
                  }}
                >
                  Yes, Cancel
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
        {successModal && (
          <Dialog
            open={successModal}
            onOpenChange={(v) => !v && setSuccessModal(false)}
          >
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold">Congratulations</h2>
                  <p className="text-sm text-muted-foreground mb-8">
                    Now you can access all the features of the website.
                  </p>
                </div>
              </DialogHeader>

              <DialogFooter>
                <Button
                  className="w-full"
                  onClick={() => {
                    setSuccessModal(false);
                  }}
                >
                  Go to Dashboard
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
        {paymentTypeModal && (
          <Dialog
            open={paymentTypeModal}
            onOpenChange={(v) => !v && setPaymentTypeModal(false)}
          >
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold">Choose Payment Type</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Select how you would like to pay for the {plan.title} plan:
                  </p>
                </div>
              </DialogHeader>

              <div className="flex flex-col gap-4 mb-6">
                <div
                  className={cn(
                    "p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-500",
                    selectedPaymentType === 'one-time' ? "border-blue-500 bg-blue-50 dark:bg-blue-950/50" : "border-gray-200 dark:border-gray-700"
                  )}
                  onClick={() => setSelectedPaymentType('one-time')}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                      selectedPaymentType === 'one-time' ? "border-blue-500 bg-blue-500" : "border-gray-300 dark:border-gray-600"
                    )}>
                      {selectedPaymentType === 'one-time' && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground">One-Time Payment</h3>
                      <p className="text-sm text-muted-foreground">
                        Pay once and access the plan for the full duration. No automatic renewals.
                      </p>
                      <p className="text-sm font-medium text-green-600 dark:text-green-400 mt-1">
                        Total: ₹{plan.price} for {intervalMapping[plan.interval as keyof typeof intervalMapping]}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    "p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-500",
                    selectedPaymentType === 'recurring' ? "border-blue-500 bg-blue-50 dark:bg-blue-950/50" : "border-gray-200 dark:border-gray-700"
                  )}
                  onClick={() => setSelectedPaymentType('recurring')}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                      selectedPaymentType === 'recurring' ? "border-blue-500 bg-blue-500" : "border-gray-300 dark:border-gray-600"
                    )}>
                      {selectedPaymentType === 'recurring' && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground">Recurring Payment</h3>
                      <p className="text-sm text-muted-foreground">
                        Automatic renewal every {intervalMapping[plan.interval as keyof typeof intervalMapping].toLowerCase()}. Cancel anytime.
                      </p>
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">
                        {getMonthlyAmount(plan.price, plan.interval)} (recurring)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setPaymentTypeModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => selectedPaymentType && handlePaymentTypeSelection(selectedPaymentType)}
                  disabled={!selectedPaymentType}
                  className="min-w-[120px]"
                >
                  Continue to Checkout
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
        {/*
      {renewModal && (
        <Dialog
          open={renewModal}
          onOpenChange={(v) => !v && setRenewModal(false)}
        >
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <div className="flex flex-col gap-4">
                <h2 className="text-xl font-bold">Renew Subscription</h2>
                <p className="text-sm text-muted-foreground mb-8">
                  You are about to renew your subscription for the {plan.title} plan. 
                  {user?.razorpay?.subscriptionId 
                    ? " This will cancel your current subscription and create a new one." 
                    : " This will create a new paid subscription to replace your current access."} 
                  Please confirm if you want to proceed.
                </p>
              </div>
            </DialogHeader>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setRenewModal(false);
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setRenewModal(false);
                  // Use the renewal endpoint for both cases since both are renewals
                  renew.mutate({
                    planId: plan._id,
                  });
                }}
                disabled={renew.isPending}
              >
                {renew.isPending ? "Processing..." : "Yes, Renew"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
*/}
        <div className="flex flex-row items-start w-full justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">{plan.title}</h2>
            <p className="text-sm font-mono font-medium text-foreground">
              {getMonthlyAmount(plan.price, plan.interval)}
            </p>
            {plan.title === "Standard" && (
              <span className="absolute top-0 left-1/2 -translate-1/2 bg-yellow-400 dark:bg-yellow-500 text-black dark:text-black text-xs font-bold px-4 py-1 rounded-full z-10">
                Recommended
              </span>
            )}
          </div>
          <div className="flex flex-col items-end">
            <div className="text-3xl font-semibold font-mono text-foreground">₹{plan.price}</div>

            <div className="text-sm uppercase text-red-600 dark:text-red-400 font-semibold -translate-y-1">
              {plan.interval ? intervalMapping[plan.interval as keyof typeof intervalMapping] || plan.interval : "Unknown"}
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground hidden">{plan.description}</p>

        <ul className="my-8 flex flex-col gap-1 flex-1">
          {features.map((feature: string, index: number) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-foreground"
            >
              <span className="font-medium font-mono">{index + 1}.</span>{" "}
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex gap-4 mt-4 w-full">
          {isSubscribed ? (
            <div className="flex flex-col flex-2 justify-center">
              <div className="flex flex-row gap-1 items-center uppercase">
                <CheckCircleIcon className="size-4" />
                <p className="text-sm font-semibold">Subscribed</p>
              </div>

              {user?.subscription?.expire ? (
                <>
                  <div className="flex flex-row gap-1 items-center">
                    <p
                      className={cn("text-[11px] font-medium text-muted-foreground")}
                    >
                      {daysLeft > 0
                        ? `Expiring in ${daysLeft} days`
                        : "Expiring today"}
                    </p>

                  </div>
                </>
              ) : null}
            </div>
          ) : isExpired ? (
            <div className="flex flex-col gap-2 w-full">
              <div className="flex flex-row gap-1 items-center uppercase">
                <Clock12Icon className="size-4" />
                <p className="text-sm font-semibold">Expired</p>
              </div>
              <Button
                onClick={() => {
                  if (!token) {
                    router.push(
                      "/login?redirect=/dashboard/subscription&plan=" + plan._id
                    );
                    return;
                  }
                  setPaymentTypeModal(true);
                }}
                className="flex-1"
                size="lg"
                disabled={checkout.isPending}
              >
                {checkout.isPending ? "Processing..." : "Reactivate"}
              </Button>
            </div>
          ) : (
            <Button
              onClick={handleSubscribeClick}
              className={cn("flex-1")}
              size="lg"
              disabled={checkout.isPending}
            >
              {checkout.isPending
                ? "Processing..."
                : (hasActivePlan || user?.subscription?.free === true) && !isSubscribed
                  ? "Upgrade Now"
                  : "Subscribe Now"}
            </Button>
          )}
          {isSubscribed && (
            <div className="flex flex-col gap-2">
              <Button
                onClick={() => setCancelModal(true)}
                variant="destructive"
                size="lg"
              >
                Cancel
              </Button>
              {/*
          <Button variant="default" size="sm" className="w-full" onClick={() => {
            setRenewModal(true);
          }}>
                Renew
              </Button> */}

            </div>
          )}
        </div>
      </div>

      {/* No Hidden Fees Bottom Line */}
      <div className="text-center mt-3">
        <p className="text-sm font-medium flex items-center justify-center gap-1 text-gray-500 dark:text-gray-400">
          No hidden fees
        </p>
      </div>
    </div>
  );
};
