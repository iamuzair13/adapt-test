/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import {
  TESTIMONIALS_SECTION_LABEL,
  TESTIMONIALS_SECTION_HEADING,
} from "@/content/landing-page/6-testimonials";
import { useQuery } from "@tanstack/react-query";
import { getTestimonialsApi } from "@/apis/testimonials";
import Image from "next/image";
const Testimonials = () => {
  const testimonials = useQuery({
    queryKey: ["testimonials"],
    queryFn: getTestimonialsApi,
  });
  return (
    <section className="w-full py-12 md:py-16 bg-background overflow-x-hidden">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            {TESTIMONIALS_SECTION_HEADING}
          </h2>
          <div className="inline-block italic text-foreground">
            {TESTIMONIALS_SECTION_LABEL}
          </div>

        </div>
        <div>
          <p className="mt-2 text-yellow-500 text-sm md:text-lg  scale-200 flex-shrink-0">
            {"★".repeat(5)}
          </p>
        </div>
      </div>
      <div className="mt-12 flex flex-row items-center justify-center w-full select-none">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4 px-4 w-full">
          <div className="pt-8 md:pt-0">
            <h2 className="uppercase text-center font-semibold text-lg tracking-wider mb-5 text-foreground">
              Students
            </h2>
            <Slider
              testimonials={
                testimonials?.data?.filter((a: any) => a.type === "student") ||
                []
              }
            />
          </div>
          <div className="pt-8 md:pt-0">
            <h2 className="uppercase text-center font-semibold text-lg tracking-wider mb-5 text-foreground">
              PILOTS
            </h2>
            <Slider
              testimonials={
                testimonials?.data?.filter((a: any) => a.type === "pilot") || []
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Slider = ({ testimonials }: { testimonials: any[] }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="w-full overflow-hidden">
      <Carousel
        setApi={setApi}
        className="h-full w-full"
        opts={{
          loop: true,
          align: "center",
        }}
        plugins={[
          Autoplay({
            delay: 7000,
            stopOnInteraction: false,
          }),
        ]}
      >
        <CarouselContent className="w-full ml-0" ref={containerRef}>
          {testimonials.map((testimonial, index) => (
            <CarouselItem
              style={{
                height: containerRef.current?.clientHeight
                  ? `${containerRef.current.clientHeight}px`
                  : "auto",
              }}
              key={testimonial.id}
              className="py-12 md:py-16 basis-full min-w-0 px-0"
            >
              <div
                className={cn(
                  "bg-blue-600 rounded-xl flex flex-col items-center relative px-0 py-12 md:py-16 h-80 md:h-96",
                  index === current - 1
                    ? "scale-100"
                    : "scale-90 transition-all duration-300 ease-in-out"
                )}
              >
                <div className="flex flex-col items-center text-center h-full">
                  <Image
                    src={`${testimonial.avatar}`}
                    alt={`${testimonial.name}'s avatar`}
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover absolute top-0 left-1/2 border-4 border-blue-600 ring-0 ring-white -translate-x-1/2 -translate-y-1/2 mb-24 md:mb-32 z-10"
                    width={1000}
                    height={1000}
                  />
                  <div className="mt-4 flex-shrink-0">
                    <h3 className="text-lg md:text-xl font-semibold text-white">
                      {testimonial.name}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-300">{testimonial.title}</p>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center min-h-0">
                    <div
                      className="mt-2 text-gray-100 max-w-sm md:max-w-md mx-auto text-sm md:text-base px-2 overflow-y-auto scrollbar-hide"
                      dangerouslySetInnerHTML={{
                        __html: testimonial.quote,
                      }}
                    ></div>
                    <p className="mt-2 text-yellow-500 text-sm md:text-base scale-200 flex-shrink-0">
                      {"★".repeat(testimonial.rating)}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default Testimonials;
