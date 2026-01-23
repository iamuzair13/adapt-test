/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { usePractice } from "@/context/practice";
import { useAuth } from "@/context/auth";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import React from "react";
import {  CheckCircle2 } from "lucide-react";
const topicsOrder: any = {
  Meteorology: {
    "IC Joshi": [
      "Atmosphere",
      "Pressure",
      "Temperature",
      "Density",
      "Humidity",
      "Winds",
      "Visibility & Fog",
      "Clouds",
      "Stability",
      "Optical Phenomenon",
      "Precipitation",
      "Ice Accretion",
      "Thunderstorms",
      "Airmass",
      "Jet Stream",
      "Met & Briefing",
      "Mountain Waves",
      "Tropical System",
      "Climatology of India",
      "General Circulation",
      "Met Services",
      "Station Model",
      "Additional Questions",
      "Miscellaneous",
    ],
    "PILOTSHALA PRACTICE SET": [
      "Atmosphere",
      "Pressure",
      "Temperature",
      "Density",
      "Humidity",
      "Winds",
      "Visibility & Fog",
      "Clouds",
      "Stability",
      "Optical Phenomenon",
      "Precipitation",
      "Ice Accretion",
      "Thunderstorms",
      "Airmass",
      "Jet Stream",
      "Met & Briefing",
      "Mountain Waves",
      "Tropical System",
      "Climatology of India",
      "General Circulation",
      "Met Services",
      "Station Model",
      "Additional Questions",
      "Miscellaneous",
    ],
  },
  Regulations: {
    "RK Bali": [
      "International Organisation and Convention",
      "Aircraft Nationality and Registration Mark",
      "Rules of Air",
      "Air Traffic Services",
      "Area Control Services",
      "Approach Control Services",
      "Procedure for Aerodrome Control Services",
      "Air Traffic Services Surveillance System",
      "Aeronautical Information Services",
      "Search and Rescue",
      "Visual Aids for Navigation",
      "Procedure for Air Navigation Services",
      "National Law",
      "Personal Licensing",
      "Airworthiness of Aircraft",
      "Operational Procedure",
      "Special Operational Procedure and Hazard",
      "Communication",
      "Aircraft Accident and Incident",
      "Facilitation",
      "Security",
      "Human Performance",
      "Sample Paper 1",
      "Sample Paper 2",
      "Sample Paper 3",
      "Sample Paper 4",
      "Sample Paper 5",
      "Sample Paper 6",
      "Sample Paper 7",
      "Sample Paper 8",
      "Sample Paper 9",
      "Sample Paper 10",
      "Sample Paper 11",
      "Sample Paper 12",
      "Sample Paper 13",
      "Sample Paper 14",
      "Sample Paper 15",
      "Sample Paper 16",
    ],
    "PILOTSHALA PRACTICE SET": [
      "International Organisation and Convention",
      "Aircraft Nationality and Registration Mark",
      "Rules of Air",
      "Air Traffic Services",
      "Area Control Services",
      "Approach Control Services",
      "Procedure for Aerodrome Control Services",
      "Air Traffic Services Surveillance System",
      "Aeronautical Information Services",
      "Search and Rescue",
      "Visual Aids for Navigation",
      "Procedure for Air Navigation Services",
      "National Law",
      "Personal Licensing",
      "Airworthiness of Aircraft",
      "Operational Procedure",
      "Special Operational Procedure and Hazard",
      "Communication",
      "Aircraft Accident and Incident",
      "Facilitation",
      "Security",
      "Human Performance",
      "Sample Paper 1",
      "Sample Paper 2",
      "Sample Paper 3",
      "Sample Paper 4",
      "Sample Paper 5",
      "Sample Paper 6",
      "Sample Paper 7",
      "Sample Paper 8",
      "Sample Paper 9",
      "Sample Paper 10",
      "Sample Paper 11",
      "Sample Paper 12",
      "Sample Paper 13",
      "Sample Paper 14",
      "Sample Paper 15",
      "Sample Paper 16",
    ],
    "Pilot Shala Practice set": [
      "International Organisation and Convention",
      "Aircraft Nationality and Registration Mark",
      "Rules of Air",
      "Air Traffic Services",
      "Area Control Services",
      "Approach Control Services",
      "Procedure for Aerodrome Control Services",
      "Air Traffic Services Surveillance System",
      "Aeronautical Information Services",
      "Search and Rescue",
      "Visual Aids for Navigation",
      "Procedure for Air Navigation Services",
      "National Law",
      "Personal Licensing",
      "Airworthiness of Aircraft",
      "Operational Procedure",
      "Special Operational Procedure and Hazard",
      "Communication",
      "Aircraft Accident and Incident",
      "Facilitation",
      "Security",
      "Human Performance",
      "Sample Paper 1",
      "Sample Paper 2",
      "Sample Paper 3",
      "Sample Paper 4",
      "Sample Paper 5",
      "Sample Paper 6",
      "Sample Paper 7",
      "Sample Paper 8",
      "Sample Paper 9",
      "Sample Paper 10",
      "Sample Paper 11",
      "Sample Paper 12",
      "Sample Paper 13",
      "Sample Paper 14",
      "Sample Paper 15",
      "Sample Paper 16",
    ],
  },
  Navigation: {
    Oxford: [
      "Direction, Latitude & Longitude",
      "Great Circles, Rhumb Lines and Directions",
      "Earth Magnetism",
      "Wind and Wind Components",
      "The 1 in 60 Rule",
      "Navigation using the 1 in 60 Rule",
      "Applications of the 1 in 60 Rule",
      "Topographical Maps and Map Reading",
      "Convergency and Conversion Angle",
      "Departure",
      "Scale",
      "Mercator",
      "Mercator Chart Scale",
      "Mercator Charts Plotting",
      "Revision Question 1",
    ],
    "RK Bali": [
      "Solar System",
      "Earth",
      "Projections",
      "Convergency",
      "Time",
      "Compass and Direction",
      "Distance on Earth and Surface",
      "Magnetism and Compass",
      "DR Navigation",
      "DR Element",
      "Determination of Temp",
      "Measurement of Elements",
      "In-flight Navigation",
      "Mass and Balance",
      "Performance",
      "Flight Planning",
      "Altimeter",
      "ASI",
      "VSI",
      "Gyro",
      "Radio Alt",
      "Power Plant and System Monitoring",
      "Basic of Electronic Display",
      "Basic Radio Theory",
      "ADF/NDB",
      "Track and Drift",
      "VOR",
      "VOR/RMI/ADF",
      "Holding, Radial Intercept, Bearing to Plot",
      "ILS",
      "Radar",
      "GNSS",
      "Sample Paper 1",
      "Sample Paper 2",
      "Sample Paper 3",
      "Sample Paper 4",
      "Sample Paper 5",
    ],
    "PILOTSHALA PRACTICE SET": [
      "Direction, Latitude & Longitude",
      "Great Circles, Rhumb Lines and Directions",
      "Earth Magnetism",
      "Wind and Wind Components",
      "The 1 in 60 Rule",
      "Navigation using the 1 in 60 Rule",
      "Applications of the 1 in 60 Rule",
      "Topographical Maps and Map Reading",
      "Convergency and Conversion Angle",
      "Departure",
      "Scale",
      "Mercator",
      "Mercator Chart Scale",
      "Mercator Charts Plotting",
      "Revision Question 1",
      "Solar System",
      "Earth",
      "Projections",
      "Convergency",
      "Time",
      "Compass and Direction",
      "Distance on Earth and Surface",
      "Magnetism and Compass",
      "DR Navigation",
      "DR Element",
      "Determination of Temp",
      "Measurement of Elements",
      "In-flight Navigation",
      "Mass and Balance",
      "Performance",
      "Flight Planning",
      "Altimeter",
      "ASI",
      "VSI",
      "Gyro",
      "Radio Alt",
      "Power Plant and System Monitoring",
      "Basic of Electronic Display",
      "Basic Radio Theory",
      "ADF/NDB",
      "Track and Drift",
      "VOR",
      "VOR/RMI/ADF",
      "Holding, Radial Intercept, Bearing to Plot",
      "ILS",
      "Radar",
      "GNSS",
      "Sample Paper 1",
      "Sample Paper 2",
      "Sample Paper 3",
      "Sample Paper 4",
      "Sample Paper 5",
    ],
  },
  "Radio Navigation": {
    Oxford: [
      "Radio Waves",
      "Propagation",
      "Modulation",
      "Antenna",
      "Doppler",
      "VDF",
      "ADF",
      "VOR",
      "ILS",
      "Radar",
      "Ground Radar",
      "AWR",
      "SSR",
      "TCAS",
      "DME",
      "RNAV",
      "EHSI",
      "GNSS",
      "LORAN-C",
      "Revision Questions",
    ],
    Kieth: [
      "Basics",
      "VDF",
      "ADF",
      "VOR",
      "DME",
      "ILS",
      "MLS",
      "Radar Theory",
      "Ground Radar",
      "AWR",
      "SSR",
      "EFIS",
      "FMS",
      "RNAV",
      "Doppler",
      "GNSS",
    ],
    "PILOTSHALA PRACTICE SET": [
      "Radio Waves",
      "Propagation",
      "Modulation",
      "Antenna",
      "Doppler",
      "VDF",
      "ADF",
      "VOR",
      "ILS",
      "Radar",
      "Ground Radar",
      "AWR",
      "SSR",
      "TCAS",
      "DME",
      "RNAV",
      "EHSI",
      "GNSS",
      "LORAN-C",
      "Revision Questions",
      "Basics",
      "MLS",
      "Radar Theory",
      "EFIS",
      "FMS",
    ],
  },
  Technical: {
    Oxford: [
      "POF Overview",
      "POF Atmosphere",
      "POF Basic Aerodynamic",
      "POF Sub Sonic Air Flow",
      "POF Lift",
      "POF Drag",
      "POF Stalling",
      "POF High Lift Devices",
      "POF Airframe Contamination",
      "POF Stability and Control",
      "POF Controls",
      "POF Flight Mechanics",
      "POF High Speed Flight",
      "POF Limitations",
      "POF Windhear",
      "POF Propeller",
      "POF Revision Questions",
      "Systems Fuselage, Wings and Stabilising Surfaces",
      "Systems Basic Hydraulics",
      "Systems Aircraft Brakes",
      "Systems Powered Flying Controls",
      "Systems Pressurisation Systems",
      "Systems Ice and Rain Protection",
      "Systems Oxygen Equipment",
      "Systems Emergency Equipment",
      "Systems Fuel Systems",
      "Systems Fire Detection and Protection",
      "Electric Basic Principle",
      "Electric Circuit Protection and Capacitors",
      "Electric Batteries",
      "Electric Magnetism",
      "Electric Generators and Alternators",
      "Electric DC Motors",
      "Electric Electrical Power Systems",
      "Electric Bonding and Screening",
      "Electric Specimen Questions",
      "Electric Introduction to AC",
      "Electric Alternators",
      "Electric Practical Aircraft Systems",
      "Electric Transformers",
      "Electric AC Motors",
      "Electric Basic Computers",
      "Electric Logic Gates",
      "Electric Radio Waves",
      "Electric Radio Propagation",
      "Electric Modulation",
      "Electric Antenna",
      "Electric Oscillators",
      "Engines General",
      "Engines Lubrication",
      "Engines Cooling",
      "Engines Ignition",
      "Engines Fuel",
      "Engines Mixture",
      "Engines Carburettors",
      "Engines Fuel Injection",
      "Engines Performance and Power Augmentation",
      "Engines Propellers",
      "Engines Gas Turbine Introduction",
      "Engines Inlet",
      "Engines Compressor",
      "Engines Combustion Chambers",
      "Engines Turbine Assembly",
      "Engines Exhaust Systems",
      "Engines Gas Turbine Lubrication",
      "Engines Thrust",
      "Engines Performance and Thrust Augmentation",
      "Engines Reverse Thrust",
      "Engines Gear Boxes and Accessory Drives",
      "Engines Ignition Systems",
      "Engines Auxiliary Power Unit and Engine Starting",
      "Engines Fuels",
      "Engines Fuel Systems",
      "Engines Bleed Air",
      "Engines Revision Questions",
    ],
    Kieth: [
      "Basics",
      "Aerofoil",
      "Lift and Drag",
      "High Lift Devices",
      "Stalling and Stalling Speed Calculations",
      "Flying Controls",
      "Climbing Flight",
      "Turning Flight",
      "Power Available and Power Required",
      "Stability and Manoeuvrability",
      "High Speed Flight",
      "Propellers",
      "Flight Envelopes and Aircraft Performance",
      "Structure",
      "DC Electric",
      "AC Electric",
      "Logic Circuits",
      "Radio Theory",
      "Hydraulic",
      "Landing Gear",
      "Piston",
      "Gas Turbine",
      "Fuel System",
      "Propeller",
      "Pressurisation",
      "Snow and Ice",
      "Emergency Equipment",
    ],
    "Red Bird": ["All Topics"],
    "PILOTSHALA PRACTICE SET": [
      "POF Overview",
      "POF Atmosphere",
      "POF Basic Aerodynamic",
      "POF Sub Sonic Air Flow",
      "POF Lift",
      "POF Drag",
      "POF Stalling",
      "POF High Lift Devices",
      "POF Airframe Contamination",
      "POF Stability and Control",
      "POF Controls",
      "POF Flight Mechanics",
      "POF High Speed Flight",
      "POF Limitations",
      "POF Windhear",
      "POF Propeller",
      "POF Revision Questions",
      "Systems Fuselage, Wings and Stabilising Surfaces",
      "Systems Basic Hydraulics",
      "Systems Aircraft Brakes",
      "Systems Powered Flying Controls",
      "Systems Pressurisation Systems",
      "Systems Ice and Rain Protection",
      "Systems Oxygen Equipment",
      "Systems Emergency Equipment",
      "Systems Fuel Systems",
      "Systems Fire Detection and Protection",
      "Electric Basic Principle",
      "Electric Circuit Protection and Capacitors",
      "Electric Batteries",
      "Electric Magnetism",
      "Electric Generators and Alternators",
      "Electric DC Motors",
      "Electric Electrical Power Systems",
      "Electric Bonding and Screening",
      "Electric Specimen Questions",
      "Electric Introduction to AC",
      "Electric Alternators",
      "Electric Practical Aircraft Systems",
      "Electric Transformers",
      "Electric AC Motors",
      "Electric Basic Computers",
      "Electric Logic Gates",
      "Electric Radio Waves",
      "Electric Radio Propagation",
      "Electric Modulation",
      "Electric Antenna",
      "Electric Oscillators",
      "Engines General",
      "Engines Lubrication",
      "Engines Cooling",
      "Engines Ignition",
      "Engines Fuel",
      "Engines Mixture",
      "Engines Carburettors",
      "Engines Fuel Injection",
      "Engines Performance and Power Augmentation",
      "Engines Propellers",
      "Engines Gas Turbine Introduction",
      "Engines Inlet",
      "Engines Compressor",
      "Engines Combustion Chambers",
      "Engines Turbine Assembly",
      "Engines Exhaust Systems",
      "Engines Gas Turbine Lubrication",
      "Engines Thrust",
      "Engines Performance and Thrust Augmentation",
      "Engines Reverse Thrust",
      "Engines Gear Boxes and Accessory Drives",
      "Engines Ignition Systems",
      "Engines Auxiliary Power Unit and Engine Starting",
      "Engines Fuels",
      "Engines Fuel Systems",
      "Engines Bleed Air",
      "Engines Revision Questions",
      "Basics",
      "Aerofoil",
      "Lift and Drag",
      "High Lift Devices",
      "Stalling and Stalling Speed Calculations",
      "Flying Controls",
      "Climbing Flight",
      "Turning Flight",
      "Power Available and Power Required",
      "Stability and Manoeuvrability",
      "High Speed Flight",
      "Propellers",
      "Flight Envelopes and Aircraft Performance",
      "Structure",
      "DC Electric",
      "AC Electric",
      "Logic Circuits",
      "Radio Theory",
      "Hydraulic",
      "Landing Gear",
      "Piston",
      "Gas Turbine",
      "Fuel System",
      "Propeller",
      "Pressurisation",
      "Snow and Ice",
      "Emergency Equipment",
    ],
  },
  Instruments: {
    Oxford: [
      "Pressure Heads",
      "Air Temperature Measurement",
      "Air Speed Indicator",
      "Pressure Altimeter",
      "Vertical Speed Indicator",
      "Machmeter",
      "Terrestrial <agnetism",
      "The Direct Indicating Compass",
      "Gyroscopes",
      "Directional Gyro Indicator (DGI)",
      "The Artificial Horizon",
      "The Turn and Slip Indicator",
      "The Turn Co-ordinator",
      "Aircraft Magnetism",
      "Remote Indicating Magnetic Compass",
      "Inertial Navigation System",
      "Inertial Reference System",
      "EFIS",
      "Basic Computers",
      "Revision Questions – AFCS",
      "Ground Proximity Warning System (GPWS)",
      "Airborne Collision and Avoidance System",
      "Cockpit Voice Recorder",
      "Electronic Instrumentation",
      "Automatic Flight",
      "Warnings & Recording",
      "Engine Instruments",
      "Revision Questions",
      "Revision 2",
      "Revision 3",
    ],
    Kieth: [
      "pitot static",
      "baro",
      "Radio Altimeter",
      "VSI",
      "ASI",
      "Airspeed",
      "Machmeter",
      "Gyroscope",
      "Attitude Indicator",
      "Turn and Slip Indicator",
      "INS IRS FMS",
      "EFIS",
      "Flight Director",
      "EICAS",
      "Engine Monitoring",
      "Compasses",
      "Warning and Recording",
      "TCAS",
      "CRP5",
    ],
    "PILOTSHALA PRACTICE SET": [
      "Pressure Heads",
      "Air Temperature Measurement",
      "Air Speed Indicator",
      "Pressure Altimeter",
      "Vertical Speed Indicator",
      "Machmeter",
      "Terrestrial <agnetism",
      "The Direct Indicating Compass",
      "Gyroscopes",
      "Directional Gyro Indicator (DGI)",
      "The Artificial Horizon",
      "The Turn and Slip Indicator",
      "The Turn Co-ordinator",
      "Aircraft Magnetism",
      "Remote Indicating Magnetic Compass",
      "Inertial Navigation System",
      "Inertial Reference System",
      "EFIS",
      "Basic Computers",
      "Revision Questions – AFCS",
      "Ground Proximity Warning System (GPWS)",
      "Airborne Collision and Avoidance System",
      "Cockpit Voice Recorder",
      "Electronic Instrumentation",
      "Automatic Flight",
      "Warnings & Recording",
      "Engine Instruments",
      "Revision Questions",
      "Revision 2",
      "Revision 3",
      "pitot static",
      "baro",
      "Radio Altimeter",
      "VSI",
      "ASI",
      "Airspeed",
      "Gyroscope",
      "Attitude Indicator",
      "Turn and Slip Indicator",
      "INS IRS FMS",
      "Flight Director",
      "EICAS",
      "Engine Monitoring",
      "Compasses",
      "Warning and Recording",
      "TCAS",
      "CRP5",
    ],
  },
  Performance: {
    Oxford: [
      "Take Off",
      "Climb",
      "Descent",
      "Cruise",
      "Landing",
      "Class B Aircraft Take Off",
      "Class B Aircraft Climb",
      "Class B Enroute and Descent",
      "Class B Landing",
      "Multi Engine Class B Take Off",
      "Multi Engine Class B Enroute and Descent",
      "Multi Engine Class B Landing",
      "Class A Aircraft Takeoff",
      "Class A Aircraft Additional Take Off Procedure",
      "Takeoff Climb",
      "En Route",
      "Class A Landing",
      "Revision Questions",
      "Specimen Examination",
    ],
    Kieth: [
      "Atmosphere",
      "Airfield",
      "Lift and Drag",
      "Flaps",
      "Climb and Descending",
      "Power Required",
      "Curves",
      "Speeds",
      "Takeoff",
      "Enroute",
      "Landing",
    ],
    "PILOTSHALA PRACTICE SET": [
      "Take Off",
      "Climb",
      "Descent",
      "Cruise",
      "Landing",
      "Class B Aircraft Take Off",
      "Class B Aircraft Climb",
      "Class B Enroute and Descent",
      "Class B Landing",
      "Multi Engine Class B Take Off",
      "Multi Engine Class B Enroute and Descent",
      "Multi Engine Class B Landing",
      "Class A Aircraft Takeoff",
      "Class A Aircraft Additional Take Off Procedure",
      "Takeoff Climb",
      "En Route",
      "Class A Landing",
      "Revision Questions",
      "Specimen Examination",
      "Atmosphere",
      "Airfield",
      "Lift and Drag",
      "Flaps",
      "Climb and Descending",
      "Power Required",
      "Curves",
      "Speeds",
      "Takeoff",
      "Enroute",
    ],
  },
  "Color Blind Test": {
    "Shall We Start?": [
      "Start Test",
    ],
  },
};

const Practice = () => {
  const subject = decodeURIComponent(useParams().subject as string);
  const book = decodeURIComponent(useParams().book as string);
  const path = usePathname();
  const router = useRouter();

  const { getTopics, isTopicCompleted, toggleTopicCompletion,  getTopicScore } = usePractice();
  const { hasActiveSubscription, user } = useAuth();
  const topics = getTopics(subject, book);
  
  const [togglingTopic, setTogglingTopic] = React.useState<string | null>(null);

  // Normalize book name for matching - remove all spaces and convert to lowercase
  const normalizeBookName = (bookName: string) => 
    bookName.toLowerCase().replace(/\s+/g, '').trim();
  
  // Find matching book in topicsOrder
  const findMatchingBook = (subjectKey: string, bookName: string) => {
    const subjectBooks = topicsOrder[subjectKey];
    if (!subjectBooks) return null;
    
    // Try exact match first
    if (subjectBooks[bookName]) return subjectBooks[bookName];
    
    const normalizedBook = normalizeBookName(bookName);
    
    // Try normalized match (removes all spaces for comparison)
    for (const [key, value] of Object.entries(subjectBooks)) {
      if (normalizeBookName(key) === normalizedBook) {
        return value;
      }
    }
    
    // Try partial match (check if normalized strings contain each other)
    for (const [key, value] of Object.entries(subjectBooks)) {
      const normalizedKey = normalizeBookName(key);
      if (normalizedKey.includes(normalizedBook) || normalizedBook.includes(normalizedKey)) {
        return value;
      }
    }
    
    return null;
  };
  
  const order = findMatchingBook(subject as any, book) || [];
  
  
  
  const hasPremiumAccess = hasActiveSubscription || user?.isAdmin || user?.isManager || user?.isTeam;
  
  // Check if subject is Meteorology or Color Blind Test (exceptions for free users)
  const isMeteorology = subject === "Meteorology";
  const isColorBlindTest = subject === "Color Blind Test";
  
  const normalizeTopic = (value: string) =>
    value
      ?.toLowerCase()
      .trim()
      .replace(/\s*\/\s*/g, "/")
      .replace(/\s*&\s*/g, "&")
      .replace(/\s+/g, " ")
      .replace(/[^\w\s\/&]/g, ""); // Remove special characters for better matching

  // Create a more flexible matching system
  const findBestMatch = (topic: string, orderList: string[]) => {
    const normalized = normalizeTopic(topic);
    
    // Exact match
    const exactMatch = orderList.findIndex(item => normalizeTopic(item) === normalized);
    if (exactMatch !== -1) return exactMatch;
    
    // Partial match (contains)
    const partialMatch = orderList.findIndex(item => 
      normalized.includes(normalizeTopic(item)) || normalizeTopic(item).includes(normalized)
    );
    if (partialMatch !== -1) return partialMatch;
    
    // Word-based matching
    const topicWords = normalized.split(/\s+/);
    for (let i = 0; i < orderList.length; i++) {
      const orderWords = normalizeTopic(orderList[i]).split(/\s+/);
      const commonWords = topicWords.filter(word => orderWords.includes(word));
      if (commonWords.length >= Math.min(2, topicWords.length, orderWords.length)) {
        return i;
      }
    }
    
    return -1;
  };

  const originalIndex = new Map((topics || []).map((name: string, i: number) => [normalizeTopic(name), i]));
  
  const sortedTopics = (topics ? [...topics] : []).sort((a: string, b: string) => {
    const indexA = findBestMatch(a, order);
    const indexB = findBestMatch(b, order);
    
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    
    // Fallback to original order
    const na = normalizeTopic(a);
    const nb = normalizeTopic(b);
    const oa = originalIndex.get(na) as number;
    const ob = originalIndex.get(nb) as number;
    return oa - ob;
  });

  // Debug: Log the sorting to verify order
  console.log('Subject:', subject, 'Book:', book);
  console.log('Original topics:', topics);
  console.log('Sorted topics:', sortedTopics);
  console.log('Order from topicsOrder:', order);
  console.log('Available books for subject:', Object.keys(topicsOrder[subject as any] || {}));
  console.log('Book matching result:', findMatchingBook(subject as any, book));
  
  // Debug: Check topic matching
  if (topics && topics.length > 0) {
    console.log('Topic matching analysis:');
    topics.forEach((topic, index) => {
      const bestMatch = findBestMatch(topic, order);
      console.log(`${index}: "${topic}" -> bestMatch: ${bestMatch} (${bestMatch !== -1 ? order[bestMatch] : 'NO MATCH'})`);
    });
  }

  const isTopicLocked = (topic: string) => {
    console.log(topic);
    if (hasPremiumAccess) return false;
    
    // Color Blind Test: Free users can access all topics
    if (isColorBlindTest) {
      return false;
    }
    
    // Meteorology: Free users can access ALL topics (no restrictions)
    if (isMeteorology) {
      return false; // All Meteorology topics are free
    }
    
    // All other subjects: Free users cannot access any topics
    return true;
  };

  const handleTopicClick = (e: React.MouseEvent, topic: string) => {
    if (isTopicLocked(topic)) {
      e.preventDefault();
      router.push("/dashboard/subscription");
    }
  };

  const handleToggleCompletion = async (e: React.MouseEvent, topic: string, currentlyCompleted: boolean) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    
    // Save current scroll position before state update
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    
    setTogglingTopic(topic);
    try {
      await toggleTopicCompletion(subject, book, topic, !currentlyCompleted);
    } catch (error) {
      console.error('Failed to toggle completion:', error);
    } finally {
      setTogglingTopic(null);
      
      // Restore scroll position after state update
      requestAnimationFrame(() => {
        window.scrollTo({
          top: scrollPosition,
          behavior: 'instant' as ScrollBehavior
        });
      });
    }
  };
  

  
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Practice"
        desc="Practice and prepare for your exams."
      />

      <div className="flex flex-col gap-4 @container py-6 border-t">
        <div className="flex items-center gap-2 font-mono font-medium flex-wrap">
          <Link
            className="text-muted-foreground text-sm"
            href="/dashboard/practice"
          >
            Subjects
          </Link>
          <span>/</span>
          <Link
            className="text-muted-foreground text-sm"
            href={`/dashboard/practice/${subject}`}
          >
            {subject}
          </Link>
          <span>/</span>
          <Link href={`/dashboard/practice/${subject}/${book}`}>{book}</Link>
        </div>

        {topics?.length === 0 ? (
          <div className="flex items-center justify-center">
            <p></p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <h2 className="font-medium">Select Topic</h2>
            <div className="w-full grid grid-cols-1 @[400px]:grid-cols-2 @[800px]:grid-cols-3 gap-4">
              {sortedTopics
                .map((topic: string, index: number) => {
                  // Get the actual order number from topicsOrder
                  const bestMatch = findBestMatch(topic, order);
                  const orderNumber = bestMatch !== -1 ? bestMatch + 1 : index + 1;
                  const locked = isTopicLocked(topic);
                  const completed = isTopicCompleted(subject, book, topic);
                  const score = getTopicScore(subject, book, topic);
                  const isToggling = togglingTopic === topic;
                  
                  // Determine colors based on score
                  const getCardColors = () => {
                    if (locked) return "bg-gray-50 border-gray-300";
                    if (completed && score !== null) {
                      return score >= 70 
                        ? "bg-green-50 border-green-300" 
                        : "bg-red-50 border-red-300";
                    }
                    return "hover:border-gray-400";
                  };
                  
                  const getTextColors = () => {
                    if (locked) return "text-gray-800";
                    if (completed && score !== null) {
                      return score >= 70 ? "text-green-700" : "text-red-700";
                    }
                    return "";
                  };
                  
                  return (
                    <div
                      key={topic}
                      className={`p-4 border rounded-lg select-none relative ${getCardColors()}`}
                    >
                      <Link
                        href={locked ? "#" : `${path}/${topic.replaceAll("/", "%2F")}`}
                        onClick={(e) => handleTopicClick(e, topic)}
                        className="block cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className={`text-lg font-semibold text-left flex-1 ${getTextColors()}`}>
                            {orderNumber}. {topic}
                          </h3>
                          
                        </div>
                        
                      </Link>
                      
                      {!locked && (
                        <div className="mt-3 pt-3 border-t">
                          {/* Completion Status Section */}
                          <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={completed}
                                disabled={isToggling}
                                onChange={(e) => handleToggleCompletion(e as any, topic, completed)}
                                className={`w-4 h-4 rounded focus:ring-2 disabled:opacity-50 ${
                                  completed && score !== null 
                                    ? score >= 70 
                                      ? "text-green-600 focus:ring-green-500" 
                                      : "text-red-600 focus:ring-red-500"
                                    : "text-green-600 focus:ring-green-500"
                                }`}
                              />
                              <span className={`text-sm ${
                                completed && score !== null
                                  ? score >= 70 
                                    ? "text-green-700 font-medium" 
                                    : "text-red-700 font-medium"
                                : completed 
                                  ? "text-green-700 font-medium" 
                                  : "text-gray-600"
                              }`}>
                                {isToggling ? "Updating..." : completed ? "Completed" : "Mark as complete"}
                              </span>
                            </label>
                            
                            {/* Progress Bar Section */}
                            {completed && score !== null && (
                              <div className="flex-1 mx-4">
                                <div className="flex items-center justify-between mb-1">
                                  <span className={`text-xs font-semibold ${
                                    score >= 70 ? "text-green-600" : "text-red-600"
                                  }`}>
                                    {score}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                      score >= 70 
                                        ? "bg-gradient-to-r from-green-400 to-green-600" 
                                        : "bg-gradient-to-r from-red-400 to-red-600"
                                    }`}
                                    style={{ width: `${score}%` }}
                                  ></div>
                                </div>
                              </div>
                            )}
                            
                            {completed && (
                              <CheckCircle2 className={`h-5 w-5 flex-shrink-0 ${
                                score !== null 
                                  ? score >= 70 ? "text-green-600" : "text-red-600"
                                  : "text-green-600"
                              }`} />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;
