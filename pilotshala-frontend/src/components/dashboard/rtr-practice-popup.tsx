"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, BookOpen,  ExternalLink } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import Link from "next/link";
import { useRouter } from "next/navigation";
interface RTRPracticePopUpProps {
  children?: React.ReactNode;
  onStartPractice?: () => void;
}

const RTRPracticePopUp: React.FC<RTRPracticePopUpProps> = ({
  children,
  onStartPractice
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const handleStartPractice = () => {
    setIsOpen(false);
    router.push('/dashboard/practice/RTR');
  };

  const syllabusData = [
    {
      title: "1. Regulations and Procedure",
      items: [
        "International Telecommunication Convention and Radio Regulations.",
        "General and Aeronautical 'Q' Code signals and other abbreviations as contained in Annex 10 (Vol. I & II) of ICAO.",
        "General radiotelephone communication procedures, including distress, urgency, and direction-finding communications.",
        "Procedures for distress communications in maritime mobile services.",
        "Words and figure spelling used in radiotelephony.",
        "Licensing requirements for installation and operation of radio apparatus used in aircraft.",
        "Minimum radio equipment requirements to be carried on aircraft as prescribed in ICAO Annex 6 and DGCA regulations in India.",
        "FIRs in India, major radio communication and navigation facilities available, and principal frequencies used for communication and navigation within India.",
        "Meteorological codes, pre-flight briefing services, and their applications.",
        "Knowledge of Notices to Airmen (NOTAMs) issued by Civil Aviation Authorities in India, applicable to aeronautical mobile and air traffic control services."
      ]
    },
    {
      title: "2. Radio Principles and Practice",
      items: [
        "Electrical units: Volt, Ampere, Ohm, Watt; Wavelength, Frequency, and their relationships.",
        "Radio frequency propagation: Day and night frequencies, skip distance, fading, ground shadow, and their effects on communication; frequency selection for maximum efficiency in air-ground HF communications.",
        "Systems employed for air-ground communications, including intercommunications and aircraft announcement systems.",
        "Radio-navigation aids; operation of microphones and headphones; squelch, AVC, volume control, tuning of transmitters; simplex and duplex operation; advantages and disadvantages of radiotelephone communication; limitations of range due to frequency interference."
      ]
    },
    {
      title: "3. Radio Telephony",
      subsections: [
        {
          title: "i. General Operating Procedures",
          items: [
            "Transmission techniques: Letters, numbers, time.",
            "Standard words and phrases, call signs for aeronautical stations and aircraft.",
            "Establishment and continuation of communications.",
            "Transfer of communications.",
            "Issuance of clearances and read-back requirements.",
            "Test procedures."
          ]
        },
        {
          title: "ii. General Phraseology",
          items: [
            "Role of phraseology and plain language in radiotelephony communications.",
            "Level instructions, position reporting, flight plans."
          ]
        },
        {
          title: "iii. Aerodrome Control: Aircraft",
          items: [
            "Departure information and engine start procedures.",
            "Pushback, taxi instructions, take-off procedures.",
            "Aerodrome traffic circuit, final approach and landing, go-around procedures.",
            "After-landing procedures and essential aerodrome information."
          ]
        },
        {
          title: "iv. General ATS Surveillance Service Phraseology",
          items: [
            "Identification and vectoring, traffic information and avoiding action.",
            "Secondary surveillance radar, radar assistance to aircraft with radio communication failure.",
            "Alerting phraseologies."
          ]
        },
        {
          title: "v. Aerodrome Control: Vehicles",
          items: [
            "Movement instructions, crossing runways, vehicles towing aircraft."
          ]
        },
        {
          title: "vi. Approach Control",
          items: [
            "IFR departures and arrivals, VFR departures and arrivals.",
            "Vectors to final approach, surveillance radar approach, precision radar approach."
          ]
        },
        {
          title: "vii. Area Control",
          items: [
            "Area control units, position and level information.",
            "Flights joining, leaving, and crossing airways.",
            "Flights holding en route, ATS surveillance, Automatic Dependent Surveillance (ADS), oceanic control."
          ]
        },
        {
          title: "viii. Distress and Urgency Procedures",
          items: [
            "Distress messages, aircraft in distress, imposition and termination of silence.",
            "Urgency messages, emergency descent, aircraft communication failure procedures."
          ]
        },
        {
          title: "ix. Transmission of Meteorological and Other Aerodrome Information",
          items: [
            "Runway Visual Range (RVR), runway surface conditions."
          ]
        },
        {
          title: "x. Miscellaneous Flight Handling",
          items: [
            "Selective Calling (SELCAL), fuel dumping, wake turbulence, wind shear, direction finding, ACAS maneuvers."
          ]
        }
      ]
    }
  ];

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) onStartPractice?.();
      }}
    >
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" className="w-full">
            <BookOpen className="w-4 h-4 mr-2" />
            View RTR Important Information
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            Important Note for RTR Students
          </DialogTitle>
          <DialogDescription className="text-base">
            Please read this information carefully before starting your RTR practice.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Important Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="space-y-2">
                <h3 className="font-semibold text-amber-800">Important Notice</h3>
                <p className="text-sm text-amber-700">
                  Hello dear students, this is a very important note, so please read it carefully.
                </p>
                <p className="text-sm text-amber-700">
                  As you all know, the RTR (A) exam will now be conducted by the DGCA. According to the DGCA&apos;s Civil Aviation Requirements (CAR), Series G, Part V, Annexure A, the Part 1 syllabus has been defined. Based on this syllabus, the Pilot Shala team has prepared some sample questions.
                </p>
                <p className="text-sm text-amber-700">
                  These questions are indicative and are meant to give you a feel of the type of questions you might encounter in the exam under DGCA&apos;s new rules. However, we cannot guarantee that the exact same questions will appear in your exam. Our aim is to help you understand the structure, format, and pattern of questions according to DGCA&apos;s updated guidelines.
                </p>
              </div>
            </div>
          </div>

          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left font-medium outline-none cursor-pointer border-none focus:outline-none">Get your RTR Part 1 syllabus here</AccordionTrigger>
              <AccordionContent className="mt-2">
                <div className="space-y-4">
                  {syllabusData.map((section) => (
                    <div key={section.title}>
                      <h2 className="text-lg font-semibold text-blue-600">{section.title}</h2>
                      {section.items ? (
                        <ul className="list-disc list-inside">
                          {section.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      ) : (
                        section.subsections?.map((sub) => (
                          <div key={sub.title} className="mt-2">
                            <h3 className="text-base font-semibold text-blue-600">{sub.title}</h3>
                            <ul className="list-disc list-inside">
                              {sub.items.map((it) => (
                                <li key={it}>{it}</li>
                              ))}
                            </ul>
                          </div>
                        ))
                      )}
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* DGCA Reference */}
          <Link href='/CIVIL AVIATION REQUIREMENTS SERIES G PART VI.pdf' target="_blank" className="">
            <div className="flex items-start gap-3">
              <div>
                <div className="flex items-center gap-2">
                <h3 className="font-semibold text-blue-800 mb-1">DGCA Reference</h3>
                <ExternalLink className="w-5 h-5 text-blue-600  flex-shrink-0" />
                </div>
                
                <p className="text-sm text-blue-700">
                  According to DGCA&apos;s Civil Aviation Requirements (CAR), Series G, Part V, Annexure A, this syllabus contains everything you need to study for Part 1 of the RTR (A) exam.
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <Button
            onClick={handleStartPractice}
            className="flex-1"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Start RTR Practice
          </Button>
          <Button
            variant="outline"
            onClick={handleStartPractice}
            className="flex-1"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RTRPracticePopUp;