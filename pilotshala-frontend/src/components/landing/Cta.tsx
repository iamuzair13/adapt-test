"use client";
import React from "react";
import { Play } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { useAuth } from "@/context/auth";
import Image from "next/image";

const Cta = () => {
    const { token } = useAuth();

    return (
        <section className="w-full px-4 py-16 bg-background">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center space-y-8">
                    {/* Main Headline */}
                    <div className="space-y-2">
                        <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                            Next exam attempt is near!
                        </h2>
                        <h3 className="text-3xl md:text-3xl lg:text-6xl font-bold text-foreground leading-tight">
                            <span className="text-red-500 dark:text-red-400">Don&apos;t delay</span> your preparation
                        </h3>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mt-16">
                        {/* Try for Free Button */}
                        <Link href={token ? "/dashboard/practice" : "/register"}>
                            <Button
                                variant="outline"
                                size="lg"
                                className="bg-background hover:bg-muted text-foreground border-2 border-foreground rounded-xl px-8 py-6 text-lg scale-90 flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                Try for Free
                                <div className="bg-foreground text-background rounded-full p-2">
                                    <Play className="h-5 w-5" />
                                </div>
                            </Button>
                        </Link>
                        {/* Social Proof */}
                        <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
                            Trusted by 1000+ future pilots
                        </p>
                        {/* Start Now Button */}
                        <div className="relative">
                           <Link href={token ? "/dashboard/practice" : "/register"}> <Image src='/Plane.png' alt="Plane" height={600} width={200} className="absolute -top-24 z-10 scale-200 left-12 hidden md:block"/></Link>



                            <Link href={token ? "/dashboard/practice" : "/register"}>
                                <Button
                                    size="lg"
                                    className="bg-yellow-400 scale-150 hover:bg-yellow-500 text-black rounded-xl px-8 py-6 text-lg font-bold flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                                >
                                    Start Now
                                    <div className="bg-black text-white rounded-full p-2">
                                        <Play className="h-5 w-5" />
                                    </div>
                                </Button>
                            </Link>
                        </div>
                    </div>



                    {/* Testimonial */}
                    <div className="flex items-center justify-center w-full  gap-2 mt-8">
                        <Image src="https://ik.imagekit.io/pilotshala/WhatsApp_Image_2025-08-27_at_18.12.02_8014fec9_kFb81Pwiyk.jpg" width={50} height={50} className="rounded-full border-2 border-gray-700 dark:border-gray-300" alt="Testimonial publisher"/>
                        <p className="italic text-foreground">Pilotshala <strong>helped me clear my exam in 1st attempt</strong> - Shruti (CPL Student)</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Cta;