import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  Scale,
  AlertTriangle,
  CreditCard,
  Users,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms of Service | Pilot Shala",
  description:
    "Read the terms and conditions for using Pilot Shala's DGCA exam preparation platform.",
};

export default function TermsOfServicePage() {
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
              <h1 className="text-2xl font-bold">Terms of Service</h1>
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
              <h2 className="text-xl font-semibold mb-4">Agreement to Terms</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Welcome to Pilot Shala! These Terms of Service ({`"Terms"`})
                  govern your use of our DGCA exam preparation platform and
                  related services. By accessing or using Pilot Shala, you agree
                  to be bound by these Terms.
                </p>
                <p>
                  If you do not agree to these Terms, please do not use our
                  services. We reserve the right to modify these Terms at any
                  time, and your continued use of our services constitutes
                  acceptance of any changes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Service Description
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Pilot Shala provides an online platform for DGCA (Directorate
                  General of Civil Aviation) exam preparation, including but not
                  limited to:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Real-time DGCA exam simulation</li>
                  <li>Chapter-wise multiple choice questions (MCQs)</li>
                  <li>Performance analytics and progress tracking</li>
                  <li>Study materials and resources</li>
                  <li>Mock tests and practice exams</li>
                  <li>Educational content and blog articles</li>
                </ul>
                <p>
                  Our services are designed to help aspiring pilots prepare for
                  their CPL (Commercial Pilot License) and ATPL (Airline
                  Transport Pilot License) examinations.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* User Accounts */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                User Accounts and Registration
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="font-medium">Account Creation</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    You must provide accurate and complete information during
                    registration
                  </li>
                  <li>
                    You are responsible for maintaining the confidentiality of
                    your account credentials
                  </li>
                  <li>
                    You must notify us immediately of any unauthorized use of
                    your account
                  </li>
                </ul>

                <h3 className="font-medium mt-6">Account Responsibilities</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    You are solely responsible for all activities that occur
                    under your account
                  </li>
                  <li>
                    You must keep your account information current and accurate
                  </li>
                  <li>
                    You may not share your account with others or allow others
                    to use your account
                  </li>
                  <li>
                    You may not create multiple accounts for the same individual
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Acceptable Use */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-blue-600" />
                Acceptable Use Policy
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  You agree to use our services only for lawful purposes and in
                  accordance with these Terms. You agree NOT to:
                </p>

                <h3 className="font-medium">Prohibited Activities</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe on intellectual property rights of others</li>
                  <li>
                    Share, distribute, or reproduce our content without
                    permission
                  </li>
                  <li>
                    Attempt to gain unauthorized access to our systems or other
                    users&apos; accounts
                  </li>
                  <li>
                    Use automated tools to access or interact with our services
                  </li>
                  <li>Upload malicious code, viruses, or harmful content</li>
                  <li>
                    Engage in any activity that disrupts or interferes with our
                    services
                  </li>
                  <li>Impersonate others or provide false information</li>
                  <li>
                    Use our services for commercial purposes without
                    authorization
                  </li>
                </ul>

                <h3 className="font-medium mt-6">Academic Integrity</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    You must not share exam questions or answers with others
                  </li>
                  <li>
                    You must not attempt to cheat or use unauthorized assistance
                    during practice exams
                  </li>
                  <li>
                    You must not reverse engineer or attempt to extract our
                    question database
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Intellectual Property Rights
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="font-medium">Our Content</h3>
                <p>
                  All content on Pilot Shala, including but not limited to text,
                  graphics, logos, images, software, and exam questions, is the
                  property of Pilot Shala or its licensors and is protected by
                  copyright, trademark, and other intellectual property laws.
                </p>

                <h3 className="font-medium mt-4">License to Use</h3>
                <p>
                  We grant you a limited, non-exclusive, non-transferable
                  license to access and use our services for your personal,
                  non-commercial use in accordance with these Terms.
                </p>

                <h3 className="font-medium mt-4">User Content</h3>
                <p>
                  By submitting content to our platform (such as comments or
                  feedback), you grant us a worldwide, royalty-free license to
                  use, modify, and display such content in connection with our
                  services.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-600" />
                Payment Terms and Subscriptions
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="font-medium">Subscription Plans</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    We offer various subscription plans with different features
                    and durations
                  </li>
                  <li>
                    Subscription fees are charged in advance and are
                    non-refundable except as required by law
                  </li>
                  <li>
                    Prices are subject to change with 30 days&apos; notice
                  </li>
                  <li>
                    Subscriptions do not renew automatically and must be manually renewed when they expire
                  </li>
                </ul>

                <h3 className="font-medium mt-6">Payment Processing</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Payments are processed by secure third-party payment
                    processors
                  </li>
                  <li>
                    You authorize us to charge your payment method for
                    applicable fees
                  </li>
                  <li>
                    You are responsible for keeping your payment information
                    current
                  </li>
                  <li>
                    Failed payments may result in suspension of your account
                  </li>
                </ul>

                <h3 className="font-medium mt-6">Refund Policy</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Refunds are generally not provided except as required by
                    applicable law
                  </li>
                  <li>
                    We may provide refunds at our sole discretion for technical
                    issues or service failures
                  </li>
                  <li>
                    Refund requests must be submitted within 7 days of purchase
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Privacy and Data Protection
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Your privacy is important to us. Our collection and use of
                  your personal information is governed by our Privacy Policy,
                  which is incorporated into these Terms by reference.
                </p>
                <p>
                  By using our services, you consent to the collection, use, and
                  disclosure of your information as described in our Privacy
                  Policy.
                </p>
                <p>
                  <Link
                    href="/privacy"
                    className="text-blue-600 hover:underline"
                  >
                    View our Privacy Policy →
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimers */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Disclaimers and Limitations
              </h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="font-medium">Service Availability</h3>
                <p>
                  We strive to maintain high availability of our services but
                  cannot guarantee uninterrupted access. We may suspend or
                  discontinue services for maintenance, updates, or other
                  reasons.
                </p>

                <h3 className="font-medium mt-4">Educational Purpose</h3>
                <p>
                  Our services are for educational and preparation purposes
                  only. We do not guarantee exam success or specific outcomes.
                  Actual DGCA exams may differ from our practice materials.
                </p>

                <h3 className="font-medium mt-4">Third-Party Content</h3>
                <p>
                  We may include links to third-party websites or services. We
                  are not responsible for the content, privacy practices, or
                  availability of such third-party services.
                </p>

                <h3 className="font-medium mt-4">Limitation of Liability</h3>
                <p>
                  To the maximum extent permitted by law, Pilot Shala shall not
                  be liable for any indirect, incidental, special, or
                  consequential damages arising from your use of our services.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">Termination</h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="font-medium">Termination by You</h3>
                <p>
                  You may terminate your account at any time by contacting our
                  support team or using the account deletion feature in your
                  profile settings.
                </p>

                <h3 className="font-medium mt-4">Termination by Us</h3>
                <p>
                  We may suspend or terminate your account immediately if you
                  violate these Terms or engage in prohibited activities. We may
                  also terminate accounts for prolonged inactivity.
                </p>

                <h3 className="font-medium mt-4">Effect of Termination</h3>
                <p>
                  Upon termination, your right to use our services ceases
                  immediately. We may delete your account data, though some
                  information may be retained as required by law or for
                  legitimate business purposes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Governing Law and Disputes
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  These Terms are governed by the laws of India. Any disputes
                  arising from these Terms or your use of our services shall be
                  subject to the exclusive jurisdiction of the courts in New
                  Delhi, India.
                </p>
                <p>
                  We encourage you to contact us first to resolve any disputes
                  informally. If informal resolution is not possible, disputes
                  may be resolved through binding arbitration in accordance with
                  the Arbitration and Conciliation Act, 2015.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">Changes to Terms</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We reserve the right to modify these Terms at any time. We
                  will notify users of material changes by posting the updated
                  Terms on our website and updating the {`"Last Updated"`} date.
                </p>
                <p>
                  Your continued use of our services after changes to these
                  Terms constitutes acceptance of the updated Terms. If you do
                  not agree to the changes, you must stop using our services.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Contact Information
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  If you have any questions about these Terms of Service, please
                  contact us:
                </p>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p>
                    <strong>Email:</strong> support@pilotshala.com
                  </p>
                </div>

                <p>We will respond to your inquiries within 5 business days.</p>
              </div>
            </CardContent>
          </Card>

          {/* Acknowledgment */}
          <Card className="mb-8">
            <CardContent className="p-8 bg-blue-50 border-blue-200">
              <h2 className="text-xl font-semibold mb-4 text-blue-800">
                Acknowledgment
              </h2>
              <p className="text-blue-700">
                By using Pilot Shala, you acknowledge that you have read,
                understood, and agree to be bound by these Terms of Service and
                our Privacy Policy. These Terms constitute the entire agreement
                between you and Pilot Shala regarding your use of our services.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
