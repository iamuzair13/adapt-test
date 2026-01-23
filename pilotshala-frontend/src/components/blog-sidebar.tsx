/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CalendarDays,
  TrendingUp,
  Search,
  BookOpen,
  Users,
  Award,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getPublicBlogsApi } from "@/apis/blog";
import dayjs from "dayjs";

const categories = [
  { name: "Licensing", count: 8, icon: Award },
  { name: "Exam Tips", count: 12, icon: BookOpen },
  { name: "Career", count: 6, icon: TrendingUp },
  { name: "Meteorology", count: 4, icon: CalendarDays },
  { name: "Regulations", count: 5, icon: Users },
];

const popularTags = [
  "DGCA",
  "CPL",
  "ATPL",
  "Exam Preparation",
  "Flight Training",
  "Aviation Career",
  "Pilot License",
  "Weather",
  "Navigation",
  "Regulations",
];

export function BlogSidebar() {
  const blogs = useQuery({
    queryKey: ["blogs-public"],
    queryFn: getPublicBlogsApi,
  });

  const recentPosts =
    blogs.data
      ?.sort(
        (a: any, b: any) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, 3) || [];

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card className="hidden">
        <CardHeader>
          <CardTitle className="text-lg">Search Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Search..." className="pl-10" />
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card className="hidden">
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Link
                  key={category.name}
                  href={`/blog/category/${category.name.toLowerCase()}`}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center">
                    <IconComponent className="h-4 w-4 text-blue-600 mr-2" />
                    <span className="text-sm">{category.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentPosts.map((post: any, index: any) => (
              <div
                key={index}
                className="border-b border-gray-100 last:border-0 pb-4 last:pb-0"
              >
                <Link
                  href={`/blog/${post._id}`}
                  className="block hover:text-blue-600 transition-colors"
                >
                  <h4 className="text-sm font-medium leading-tight mb-1">
                    {post.title}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {dayjs(post.publishedAt).format("MMM DD, YYYY")}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Popular Tags */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Popular Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <Link key={tag} href={`/blog?tag=${tag.toLowerCase()}`}>
                <Badge
                  variant="outline"
                  className="text-xs hover:bg-blue-50 hover:border-blue-200 transition-colors"
                >
                  {tag}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-blue-50 border-blue-200 hidden">
        <CardHeader>
          <CardTitle className="text-lg text-blue-800">Stay Updated</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-blue-700 mb-4">
            Get the latest aviation insights and exam tips delivered to your
            inbox.
          </p>
          <div className="space-y-2">
            <Input placeholder="Your email address" />
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
