import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Shield,
  Eye,
  Lock,
  Users,
  FileText,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy | Pilot Shala",
  description:
    "Learn how Pilot Shala protects your privacy and handles your personal information.",
};

export default function PrivacyPolicyPage() {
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
              <Shield className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl font-bold">Privacy Policy</h1>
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
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-600" />
                Introduction
              </h2>
              <p className="text-gray-700 leading-relaxed">
                At Pilot Shala, we are committed to protecting your privacy and
                ensuring the security of your personal information. This Privacy
                Policy explains how we collect, use, disclose, and safeguard
                your information when you use our DGCA exam preparation platform
                and related services.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Information We Collect
              </h2>

              <h3 className="text-lg font-medium mb-3">Personal Information</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Name, email address, and contact information</li>
                <li>Account credentials and profile information</li>
                <li>
                  Payment information (processed securely through third-party
                  providers)
                </li>
                <li>Educational background and pilot license information</li>
              </ul>

              <h3 className="text-lg font-medium mb-3">Usage Information</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Exam attempts, scores, and performance analytics</li>
                <li>Study progress and learning patterns</li>
                <li>Platform usage statistics and interaction data</li>
                <li>Device information and IP addresses</li>
              </ul>

              <h3 className="text-lg font-medium mb-3">
                Automatically Collected Information
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Cookies and similar tracking technologies</li>
                <li>Browser type, operating system, and device information</li>
                <li>Log files and server data</li>
                <li>Analytics and performance metrics</li>
              </ul>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-blue-600" />
                How We Use Your Information
              </h2>

              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-medium mb-2">Service Provision</h3>
                  <p>
                    To provide, maintain, and improve our exam preparation
                    services and platform functionality.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Personalization</h3>
                  <p>
                    To customize your learning experience, track progress, and
                    provide personalized study recommendations.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Communication</h3>
                  <p>
                    To send important updates, exam notifications, and respond
                    to your inquiries and support requests.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2">
                    Analytics and Improvement
                  </h3>
                  <p>
                    To analyze platform usage, improve our services, and develop
                    new features based on user needs.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Legal Compliance</h3>
                  <p>
                    To comply with applicable laws, regulations, and legal
                    processes.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Information Sharing */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Information Sharing and Disclosure
              </h2>

              <div className="space-y-4 text-gray-700">
                <p>
                  We do not sell, trade, or rent your personal information to
                  third parties. We may share your information only in the
                  following circumstances:
                </p>

                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Service Providers:</strong> With trusted third-party
                    service providers who assist in operating our platform
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> When required by law,
                    court order, or government regulations
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with
                    mergers, acquisitions, or asset sales
                  </li>
                  <li>
                    <strong>Consent:</strong> When you have given explicit
                    consent for specific sharing purposes
                  </li>
                  <li>
                    <strong>Safety:</strong> To protect the rights, property, or
                    safety of Pilot Shala, our users, or others
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">Data Security</h2>

              <div className="space-y-4 text-gray-700">
                <p>
                  We implement appropriate technical and organizational security
                  measures to protect your personal information:
                </p>

                <ul className="list-disc list-inside space-y-2">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Secure data centers and infrastructure</li>
                  <li>Employee training on data protection practices</li>
                </ul>

                <p className="mt-4">
                  While we strive to protect your information, no method of
                  transmission over the internet or electronic storage is 100%
                  secure. We cannot guarantee absolute security but are
                  committed to protecting your data using industry-standard
                  practices.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Your Rights and Choices
              </h2>

              <div className="space-y-4 text-gray-700">
                <p>
                  You have the following rights regarding your personal
                  information:
                </p>

                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Access:</strong> Request access to your personal
                    information we hold
                  </li>
                  <li>
                    <strong>Correction:</strong> Request correction of
                    inaccurate or incomplete information
                  </li>
                  <li>
                    <strong>Deletion:</strong> Request deletion of your personal
                    information (subject to legal requirements)
                  </li>
                  <li>
                    <strong>Portability:</strong> Request a copy of your data in
                    a portable format
                  </li>
                  <li>
                    <strong>Opt-out:</strong> Unsubscribe from marketing
                    communications
                  </li>
                  <li>
                    <strong>Restriction:</strong> Request restriction of
                    processing in certain circumstances
                  </li>
                </ul>

                <p className="mt-4">
                  To exercise these rights, please contact us at{" "}
                  <a
                    href="mailto:support@pilotshala.com"
                    className="text-blue-600 hover:underline"
                  >
                    support@pilotshala.com
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Cookies and Tracking Technologies
              </h2>

              <div className="space-y-4 text-gray-700">
                <p>
                  We use cookies and similar technologies to enhance your
                  experience on our platform:
                </p>

                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Essential Cookies:</strong> Required for basic
                    platform functionality
                  </li>
                  <li>
                    <strong>Performance Cookies:</strong> Help us analyze
                    platform usage and performance
                  </li>
                  <li>
                    <strong>Functional Cookies:</strong> Remember your
                    preferences and settings
                  </li>
                  <li>
                    <strong>Analytics Cookies:</strong> Provide insights into
                    user behavior and platform improvement
                  </li>
                </ul>

                <p className="mt-4">
                  You can control cookie settings through your browser
                  preferences. However, disabling certain cookies may affect
                  platform functionality.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card className="mb-8 hidden">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Children&apos;s Privacy
              </h2>

              <p className="text-gray-700">
                Our services are intended for users who are at least 18 years
                old or have reached the age of majority in their jurisdiction.
                We do not knowingly collect personal information from children
                under 18. If we become aware that we have collected information
                from a child under 18, we will take steps to delete such
                information promptly.
              </p>
            </CardContent>
          </Card>

          {/* International Transfers */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                International Data Transfers
              </h2>

              <p className="text-gray-700">
                Your information may be transferred to and processed in
                countries other than your country of residence. These countries
                may have different data protection laws. We ensure appropriate
                safeguards are in place to protect your information in
                accordance with this Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4">
                Changes to This Privacy Policy
              </h2>

              <p className="text-gray-700">
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or applicable laws. We will notify you
                of any material changes by posting the updated policy on our
                website and updating the {`"Last Updated"`} date. Your continued
                use of our services after such changes constitutes acceptance of
                the updated policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" />
                Contact Us
              </h2>

              <div className="space-y-4 text-gray-700">
                <p>
                  If you have any questions about this Privacy Policy or our
                  data practices, please contact us:
                </p>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p>
                    <strong>Email:</strong> support@pilotshala.com
                  </p>
                </div>

                <p>
                  We are committed to resolving any privacy concerns you may
                  have and will respond to your inquiries within 48 hours.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
