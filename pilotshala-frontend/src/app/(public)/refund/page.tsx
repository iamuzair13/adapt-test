"use client";
import Link from "next/link";
import { ArrowLeft, FileText, Scale, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function TermsOfServicePage() {
  const router = useRouter();

  useEffect(() => {
    router.push("https://merchant.razorpay.com/policy/QVe5gpOmuM0Ugg/refund");
  }, [router]);

  return (
    <div className="w-full h-screen flex items-center justify-center">
      Redirecting..
    </div>
  );
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Scale className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl font-bold">
                Refund and Cancellation Policy
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Last Updated */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="h-4 w-4" />
                <span>Last updated: May 29, 2025</span>
              </div>
            </CardContent>
          </Card>

          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">Subscription Plans</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We offer subscription-based services that are billed on a
                  [monthly/half yearly/yearly] basis, depending on the plan you
                  select at the time of purchase. All payments are processed
                  securely.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Razorpay policy */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Payment Processing
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  All payments are processed through Razorpay, a secure payment
                  gateway. For more details, please refer to their{" "}
                  <Link
                    href="https://merchant.razorpay.com/policy/QVe5gpOmuM0Ugg/terms"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Terms
                  </Link>
                  ,{" "}
                  <Link
                    href="https://merchant.razorpay.com/policy/QVe5gpOmuM0Ugg/privacy"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Privacy
                  </Link>
                  ,{" "}
                  <Link
                    href="https://merchant.razorpay.com/policy/QVe5gpOmuM0Ugg/refund"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Refund
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="https://merchant.razorpay.com/policy/QVe5gpOmuM0Ugg/shipping"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Shipping
                  </Link>{" "}
                  Policies .
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Cancellation Policy
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  You may cancel your subscription at any time by logging into
                  your account and navigating to the subscription or billing
                  settings.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    If you cancel your monthly subscription, your access will
                    remain active until the end of the current billing period.
                    No further charges will be made after cancellation.
                  </li>
                  <li>
                    If you cancel an annual subscription, your service will
                    continue until the end of the billing cycle, and you will
                    not be charged for the next year.
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Contact Details */}
          <Card className="mb-8 hidden">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                Billing Contact Details
              </h2>
              <div className="space-y-2 text-gray-700">
                <p>Full Name: Jatin Mutneja</p>
                <p>Phone No: +91 7658899909</p>
                <p>Addess: Pyramid Urban Home, Sector 70A, Gurgaon, 122001</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
