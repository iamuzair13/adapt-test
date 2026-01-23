/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import {
  CalendarDays,
  Clock,
  User,
  Search,
  ArrowRight,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "lucide-react";
import { BlogSidebar } from "@/components/blog-sidebar";
import { useQuery } from "@tanstack/react-query";
import { getPublicBlogsApi } from "@/apis/blog";
import dayjs from "dayjs";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

import { useEffect, useState } from "react";

// Mock blog data

const categories = [
  { name: "All", count: 6 },
  { name: "Licensing", count: 1 },
  { name: "Exam Tips", count: 2 },
  { name: "Career", count: 2 },
  { name: "Meteorology", count: 1 },
  { name: "Regulations", count: 1 },
];

export default function BlogPage() {
  const blogs = useQuery({
    queryKey: ["blogs-public"],
    queryFn: getPublicBlogsApi,
  });

  const featuredPosts = blogs.data?.filter((a: any) => a.isFeatured) || [];

  const getReadTime = (content: string) => {
    const wpm = 200;
    const words = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
    const minutes = Math.ceil(words / wpm);
    return minutes;
  };

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  console.log(api);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full px-4 py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">
              Aviation Knowledge Hub
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Pilot Shala <span className="text-blue-600">Blog</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Stay updated with the latest aviation tips, expert insights, and
              essential knowledge for CPL exam preparation and pilot training.
              Explore valuable articles, study guides, and exam strategies to
              support your journey to becoming a confident, successful
              commercial pilot.
            </p>
            <div className="w-full max-w-md hidden">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search articles..." className="pl-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {blogs.isPending ? (
        <div>
          <div className="flex items-center justify-center w-full h-full p-8">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      ) : blogs.isError ? (
        <div>
          <div className="flex items-center justify-center w-full h-full p-8">
            <p className="text-red-500">
              Error fetching blogs: {blogs.error.message}
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Featured Post */}
          {featuredPosts.length && (
            <section className="w-full px-4 py-12 md:py-16">
              <div className="container mx-auto">
                <div className="mb-8">
                  <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800 mb-4">
                    Featured Article
                  </div>
                  <div className="flex flex-row items-center justify-between">
                    <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">
                      Editor&apos;s Pick
                    </h2>

                    {featuredPosts.length > 1 && (
                      <div className="flex flex-row gap-3">
                        <button
                          disabled={!api || current === 1}
                          onClick={() => api?.scrollPrev()}
                          className="border rounded-full cursor-pointer size-8 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ArrowLeftIcon className="size-4" />
                        </button>
                        <button
                          disabled={!api || current === count}
                          onClick={() => api?.scrollNext()}
                          className="border rounded-full cursor-pointer size-8 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ArrowRightIcon className="size-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {featuredPosts.length ? (
                  <Carousel
                    setApi={setApi}
                    plugins={[Autoplay({ delay: 6000, stopOnFocusIn: false })]}
                  >
                    <CarouselContent>
                      {featuredPosts.map((featuredPost: any) => (
                        <CarouselItem key={featuredPost._id}>
                          <Card className="overflow-hidden p-0">
                            <div className="grid md:grid-cols-5 gap-0">
                              <div className="relative md:col-span-2 h-full md:aspect-square">
                                <Link href={`/blog/${featuredPost.slug}`}>
                                  <Image
                                    src={
                                      featuredPost.featuredImage ||
                                      "/placeholder.svg"
                                    }
                                    alt={featuredPost.title}
                                    width={1000}
                                    height={1000}
                                    className="object-cover w-full h-full cursor-pointer hover:opacity-90 transition-opacity"
                                  />
                                </Link>
                              </div>
                              <CardContent className="p-6 md:p-8 md:col-span-3 flex flex-col justify-center">
                                <div className="space-y-4">
                                  <Badge variant="secondary">
                                    {featuredPost.category.name}
                                  </Badge>
                                  <h3 className="text-2xl font-bold leading-tight">
                                    <Link
                                      href={`/blog/${featuredPost.slug}`}
                                      className="hover:text-blue-600 transition-colors"
                                    >
                                      {featuredPost.title}
                                    </Link>
                                  </h3>
                                  <p className="text-gray-500 leading-relaxed">
                                    {featuredPost?.excerpt}
                                  </p>
                                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                                    <div className="flex items-center">
                                      <User className="mr-1 h-4 w-4" />
                                      {featuredPost?.author?.name}
                                    </div>
                                    <div className="flex items-center">
                                      <CalendarDays className="mr-1 h-4 w-4" />
                                      {dayjs(featuredPost.publishedAt).format(
                                        "MMM D, YYYY"
                                      )}
                                    </div>
                                    <div className="flex items-center">
                                      <Clock className="mr-1 h-4 w-4" />
                                      {getReadTime(featuredPost.content)} min
                                      read
                                    </div>
                                  </div>
                                  <Link href={`/blog/${featuredPost.slug}`}>
                                    <Button className="bg-blue-600 hover:bg-blue-700">
                                      Read Full Article{" "}
                                      <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                  </Link>
                                </div>
                              </CardContent>
                            </div>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </Carousel>
                ) : null}
              </div>
            </section>
          )}

          {/* Main Content */}
          <section className="w-full px-4 py-12 md:py-16 bg-gray-50">
            <div className="container mx-auto">
              <div className="grid lg:grid-cols-4 gap-8">
                {/* Blog Posts */}
                <div className="lg:col-span-3">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl mb-4">
                      Latest Articles
                    </h2>
                    <div className="hidden -flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <Button
                          key={category.name}
                          variant={
                            category.name === "All" ? "default" : "outline"
                          }
                          size="sm"
                          className={
                            category.name === "All"
                              ? "bg-blue-600 hover:bg-blue-700"
                              : ""
                          }
                        >
                          {category.name} ({category.count})
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {blogs?.data?.map((post: any) => (
                      <Card
                        key={post._id}
                        className="overflow-hidden hover:shadow-lg transition-shadow"
                      >
                        <div className="relative aspect-video w-full">
                          <Link href={`/blog/${post.slug}`}>
                            <Image
                              src={post.featuredImage || "/placeholder.svg"}
                              alt={post.title}
                              className="object-cover w-full aspect-video cursor-pointer hover:opacity-90 transition-opacity"
                              width={1000}
                              height={1000}
                            />
                          </Link>
                        </div>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="secondary">
                              {post.category.name}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {post.views} views
                            </span>
                          </div>
                          <h3 className="text-xl font-bold leading-tight">
                            <Link
                              href={`/blog/${post.slug}`}
                              className="hover:text-blue-600 transition-colors"
                            >
                              {post.title}
                            </Link>
                          </h3>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <div className="flex items-center">
                                <User className="mr-1 h-3 w-3" />
                                {post.author.name}
                              </div>
                              <div className="flex items-center">
                                <Clock className="mr-1 h-3 w-3" />
                                {getReadTime(post.content)} min read
                              </div>
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-blue-600 hover:text-blue-700"
                              >
                                Read More{" "}
                                <ArrowRight className="ml-1 h-3 w-3" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="hidden -flex justify-center mt-12">
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button
                        variant="default"
                        size="sm"
                        className="bg-blue-600"
                      >
                        1
                      </Button>
                      <Button variant="outline" size="sm">
                        2
                      </Button>
                      <Button variant="outline" size="sm">
                        3
                      </Button>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <BlogSidebar />
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
