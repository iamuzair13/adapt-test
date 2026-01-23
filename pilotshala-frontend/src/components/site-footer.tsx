import Link from "next/link";
import { Plane } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTelegram,
  FaYoutube,
} from "react-icons/fa6";

export function SiteFooter() {
  return (
    <footer className="w-full px-4 border-t bg-background">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Plane className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl">PilotShala</span>
            </Link>
            <p className="text-sm text-gray-500">
              The leading MCQ preparation platform for pilots. Elevate your
              career with precision training.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-500 hover:text-blue-600"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  href="/faqs"
                  className="text-gray-500 hover:text-blue-600"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-gray-500 hover:text-blue-600"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/blog"
                  className="text-gray-500 hover:text-blue-600"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/terms"
                  className="text-gray-500 hover:text-blue-600"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-500 hover:text-blue-600"
                >
                  Privacy
                </Link>
              </li>
              <li className="hidden">
                <Link
                  href="https://merchant.razorpay.com/policy/QVe5gpOmuM0Ugg/refund"
                  className="text-gray-500 hover:text-blue-600"
                  target="_blank"
                >
                  Refund & Cancellation
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} PilotShala. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              href="https://www.instagram.com/pilotshala/"
              target="_blank"
              className="text-muted-foreground hover:text-black inline-flex items-center justify-center text-md"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://www.facebook.com/pilotshala"
              target="_blank"
              className="text-muted-foreground hover:text-black inline-flex items-center justify-center text-md"
            >
              <FaFacebook />
            </Link>
            <Link
              href="https://t.me/pilotshala"
              target="_blank"
              className="text-muted-foreground hover:text-black inline-flex items-center justify-center text-md"
            >
              <FaTelegram />
            </Link>
            <Link
              href="https://www.youtube.com/channel/UC9dAivvsG_PZWQHkg69TDEg"
              target="_blank"
              className="text-muted-foreground hover:text-black inline-flex items-center justify-center text-md"
            >
              <FaYoutube />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
