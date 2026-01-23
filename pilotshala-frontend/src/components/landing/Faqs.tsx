"use client";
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
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {  Search,Mail,  } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
const Faqs = () => {
    const FAQs =  {
        General: [
          {
            question: "What is Pilot Shala?",
            answer:
              "Pilot Shala is an online platform for training pilots that helps people who want to become pilots study for their DGCA CPL exams by giving them realistic practice tests, chapter-by-chapter multiple choice questions, and detailed reports on their performance.",
          },
          {
            question: "Who can use Pilot Shala?",
            answer:
              "Pilot Shala is a great place for students to study for the Commercial Pilot License (CPL) exams that follow DGCA rules and for anyone else who wants to learn more about flying.",
          },
          {
            question: "Are the mock tests aligned with the DGCA CPL exam pattern?",
            answer:
              "Yes, all of the practice tests are made to be very much like the real DGCA CPL exam in terms of format, time limit, and level of difficulty.",
          },
          {
            question: "What subjects are covered on Pilot Shala?",
            answer:
              "At the moment, Pilot Shala teaches all the important topics needed to pass the DGCA CPL exams. These include Air Navigation, Meteorology, Air Regulation, Technical General, and Technical Specific.",
          },
          {
            question: "Can I attempt the same mock test multiple times?",
            answer:
              "Yes, you can take tests more than once.  Each try helps you practice better, and over time, you'll get better at what you're doing.",
          },
          {
            question: "Does Pilot Shala support ATPL or just CPL?",
            answer:
              "Pilot Shala is currently focused on helping people prepare for the CPL exam, but soon we will also be helping people prepare for the ATPL exam.",
          },
          {
            question: "Is Pilot Shala affiliated with DGCA?",
            answer:
              "No, Pilot Shala is a separate platform for learning.  Our practice tests and study guides, on the other hand, are based on the DGCA CPL syllabus and closely match the exam format to give you the most realistic preparation experience possible.",
          },
          {
            question: "How do I get started with Pilot Shala?",
            answer:
              "Just choose a plan on our website or mobile app, sign up, and start practicing with mock tests that are like the DGCA, MCQs that are broken down by topic, and real-time analytics.",
          },
        ],
        "Account & Billing": [
          {
            question: "How do I create an account on Pilot Shala?",
            answer:
              "This website or app for your phone lets you sign up easily with either your email address or phone number. Just follow these easy steps to finish registering and start studying for the CPL exam.",
          },
          {
            question: "I forgot my password. How can I reset it?",
            answer:
              "On the page where you log in, click the 'Forgot Password' link. By email or text message, you'll get a link to reset your password. This will let you make a new password safely.",
          },
          {
            question: "What payment methods are accepted on Pilot Shala?",
            answer:
              "We take VISA, Mastercard, UPI, net banking, and wallets from all major card types. All transactions are safe and secure.",
          },
          {
            question: "How do I upgrade subscription?",
            answer:
              "Log in, then go to your dashboard or the pricing page and pick the plan that works best for you. After you finish paying, you'll have instant access to premium content.",
          },
          {
            question: "Will my subscription renew automatically?",
            answer:
              "There is no automatic renewal for subscriptions. If you want to keep using premium features after your subscription expires, you will have to manually renew it.",
          },
          {
            question: "Do you offer refunds if I cancel my subscription early?",
            answer:
              "Our policy says that we can't give refunds for subscription periods that haven't been used. Please read over the plan details before you buy.",
          },
          {
            question: "Is my payment information secure?",
            answer:
              "Of course. We only use the secure, encrypted payment gateways to make sure that all of your information is kept safe and also that all the transactions are safe as well.",
          },
        ],
        "Features & Content": [
          {
            question: "What type of content does Pilot Shala provide?",
            answer:
              "Pilot Shala has all the MCQs organized by chapter, full-length practice tests, and performance analytics that are all carefully made to match the exact format of the DGCA CPL exam.",
          },
          {
            question: "Are the mock tests based on actual DGCA exam formats?",
            answer:
              "Yes, our practice tests are carefully made to be very similar to the length, level of difficulty, and format of real CPL exams. This surely gives you a very realistic exam experience that helps you prepare well.",
          },
          {
            question: "Which subjects are covered on Pilot Shala?",
            answer:
              "Pilot Shala teaches all the important topics for the DGCA CPL, such as air navigation, meteorology, air regulations, technical general topics, and technical specific topics.",
          },
          {
            question: "Is the question bank updated regularly?",
            answer:
              "Of course.  Our team of experts is always going over the question bank and adding to it so that it fits with the latest DGCA syllabus and exam trends.",
          },
          {
            question: "Will I get detailed solutions for each question?",
            answer:
              "Yes, most questions have answers or references that explain them to help you learn faster and get the right answers.",
          },
          {
            question: "Can I track my progress and performance?",
            answer:
              "Of course. Pilot Shala gives you the real-time analytics, such as your strengths and weaknesses by topic, an analysis of your time, and also a way to track your progress over multiple attempts.",
          },
          {
            question: "Are the questions shuffled in each attempt?",
            answer:
              "Yes, questions and answers are mixed up at random on each try to make it feel like a real test.",
          },
          {
            question: "Is there a time limit for each mock test?",
            answer:
              "Yes. All tests have time limits to match the format like those set by the DGCA: 90 minutes and 180 minutes.",
          },
        ],
        "Technical Support": [
          {
            question: "I'm facing issues logging into my account. What should I do?",
            answer:
              "First, make sure that the password and email address you're using are correct. If the issue still happens, try the 'Forgot Password' option or get quick help from our support team, who are available 24/7.",
          },
          {
            question: "My test isn't loading or the screen is stuck. How do I fix this?",
            answer:
              "This could happen, if you refresh the page, it would be better if you clear all your browser's cache, or use a different browser. We suggest that you use the most recent version of Google Chrome for the best experience.",
          },
          {
            question: "My answers didn't get submitted after the test. What should I do?",
            answer:
              "Call our support team right away, as they are available 24*7 for you, if you lost your connection or had a problem. Depending on the circumstances, we might be able to get back your attempt or give you a second chance.",
          },
          {
            question: "Can I access Pilot Shala from my phone or tablet?",
            answer:
              "Yes!  You can study for your DGCA CPL exams whenever and wherever you want because Pilot Shala is mobile-friendly and works well on phones, tablets, and computers.",
          },
          {
            question: "I'm not receiving OTPs or verification emails. Why?",
            answer:
              "Check the folders for spam or ads. Wait a few minutes or try sending it again if it's still not there. You can also get in touch with support if the problem keeps happening.",
          },
          {
            question: "Why is the timer not working properly during the test?",
            answer:
              "Some people may not be able to connect to the internet properly. Before you start a timed test, make sure your connection is stable.",
          },
          {
            question: "My progress is not saving. What should I do?",
            answer:
              "Before taking a test, make sure you're logged in.  To see if the problem goes away, log out and then back in or try on a different device.",
          },
          {
            question: "How do I report a bug or error in the platform?",
            answer:
              "If you see any bugs, wrong questions, or errors on the platform, please use the 'Report Issue' button (if it's there) or email us at support@pilotshala.com with a screenshot, Question ID, or short description.",
          },
          {
            question: "Is my data safe on Pilot Shala?",
            answer:
              "Yes, your personal information, test records, and payment information are safe with us because we use secure encryption and other well-known technologies.",
          },
          {
            question: "How quickly does your support team respond?",
            answer:
              "Our customer service team is available 24 hours a day, seven days a week, and usually gets back to you within a few hours, so you'll never be stuck while you're getting ready.",
          },
        ],
      };
  return (
    <div className="flex flex-col">
    {/* Hero Section */}
    <section className="w-full px-4 py-12 md:py-4 bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/30 dark:to-background">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground">
              Have doubts? We&apos;ve got you covered.
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-500 dark:text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are the most common questions DGCA aspirants ask before joining Pilotshala
            </p>
          </div>
          <div className="hidden w-full max-w-sm space-y-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
              <Input
                type="search"
                placeholder="Search for answers..."
                className="w-full bg-background pl-8 shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* FAQ Tabs Section */}
    <section className="w-full px-4 py-4 md:py-16">
      <div className="container mx-auto">
        <Tabs defaultValue="General" className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto h-11.5">
            {Object.keys(FAQs).map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="text-sm md:text-base h-10"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.keys(FAQs).map((category) => (
            <TabsContent key={category} value={category} className="pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>{category} Questions</CardTitle>
                  <CardDescription>
                    Frequently asked questions about {category} topics.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {FAQs[category as keyof typeof FAQs].map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left font-medium">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-500 dark:text-gray-400">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      <div className="flex items-center justify-center mt-8 gap-2">
        <p className="text-foreground">Still have questions?</p>
        <div className="flex items-center ">
          <Mail className="w-12 bg-blue-600 dark:bg-blue-500 -mr-3 z-10 border-2 border-white dark:border-gray-800 text-white h-12 p-2 rounded-full" />
          <Link href="mailto:support@pilotshala.com">
            <Button variant='default'>Contact Us</Button>
          </Link>
        </div>
        
      </div>
    </section>

    
  </div>
  )
}

export default Faqs