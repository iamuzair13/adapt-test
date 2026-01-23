/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import {
  CalendarDays,
  Clock,
  User,
  Eye,
  Share2,
  BookmarkPlus,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { BlogSidebar } from "@/components/blog-sidebar";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getPublicBlogApi } from "@/apis/blog";
import dayjs from "dayjs";

// Utility function to process blog content and preserve whitespace
const processBlogContent = (content: string): string => {
  if (!content) return '';
  
  // Return content as-is to preserve exact formatting from database
  return content;
};

// Mock blog data - in a real app, this would come from a database or CMS

const relatedPosts = [
  {
    title: "Top 10 Tips for DGCA Exam Preparation",
    slug: "top-10-tips-dgca-exam-preparation",
    featuredImage: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Career Opportunities After CPL",
    slug: "career-opportunities-after-cpl",
    featuredImage: "/placeholder.svg?height=200&width=300",
  },
];

export default function BlogPostPage() {
  const slug = useParams().slug;

  const blogPost = useQuery({
    queryKey: ["blogPost", slug],
    queryFn: () => getPublicBlogApi(slug as string),
  });

  const getReadTime = (content: string) => {
    const wpm = 200;
    const words = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
    const minutes = Math.ceil(words / wpm);
    return minutes;
  };

  if (blogPost.error) {
    return (
      <div className="w-full h-screen flex items-center justify-center flex-col gap-2 p-4">
        <h2 className="text-lg font-medium">Blog post not found</h2>
        <p className="text-gray-500">
          The blog post you are looking for does not exist.
        </p>
        <Link href="/blog">
          <Button variant="outline" className="mt-4">
            Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Breadcrumb */}
      <section className="w-full px-4 py-4 border-b bg-gray-50">
        <div className="container mx-auto">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-blue-600">
              Blog
            </Link>
            <span>/</span>
            <span className="text-gray-900">
              {blogPost?.data?.category?.name}
            </span>
          </div>
        </div>
      </section>

      {/* Article Header */}
      <section className="w-full px-4 py-8 md:py-12">
        <div className="container mx-auto">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-8">
              <Badge variant="secondary" className="mb-4">
                {blogPost?.data?.category?.name || "General"}
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {blogPost?.data?.title}
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed">
                {blogPost?.data?.excerpt}
              </p>

              {/* Article Meta */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 pt-4">
                <div className="flex items-center">
                  <User className="mr-2 h-4 w-4" />
                  {blogPost?.data?.author?.name}
                </div>
                <div className="flex items-center">
                  <CalendarDays className="mr-2 h-4 w-4" />
                  {dayjs(blogPost?.data?.publishedAt).format("MMM DD, YYYY")}
                </div>
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4" />
                  {getReadTime(blogPost?.data?.content || "0")} min read
                </div>
                <div className="flex items-center">
                  <Eye className="mr-2 h-4 w-4" />
                  {blogPost?.data?.views.toLocaleString()} views
                </div>
              </div>

              {/* Action Buttons */}
              <div className="hidden -flex items-center justify-center gap-2 pt-4">
                <Button variant="outline" size="sm">
                  <BookmarkPlus className="mr-2 h-4 w-4" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative h-[300px] md:h-[500px] w-full mb-8">
              <Image
                src={blogPost?.data?.featuredImage || "/placeholder.svg"}
                alt={blogPost?.data?.title}
                className="object-contain w-full h-full border rounded-xl"
                width={1000}
                height={1000}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full px-4 py-8 md:py-12">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Article Content */}
            <div className="lg:col-span-3">
              <article className="w-full prose prose-lg max-w-none bg-white rounded-lg shadow-sm p-8">
                <div
                  className="blog-editor whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: processBlogContent(blogPost?.data?.content || '') }}
                />

                {/* Tags */}
                <div className="mt-12 pt-8 border-t">
                  <h3 className="text-lg font-semibold mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {blogPost?.data?.tags.map((tag: string) => (
                      <Link key={tag} href={`/blog/tag/${tag.toLowerCase()}`}>
                        <Badge
                          variant="outline"
                          className="hover:bg-blue-50 hover:border-blue-200 transition-colors"
                        >
                          {tag}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Author Bio */}
                <Card className="hidden mt-8">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="relative h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={
                            blogPost?.data?.author.avatar || "/placeholder.svg"
                          }
                          alt={blogPost?.data?.author.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold mb-2">
                          About {blogPost?.data?.author.name}
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {blogPost?.data?.author.bio}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-12 pt-8 border-t">
                  <Link href="/blog">
                    <Button variant="outline">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Blog
                    </Button>
                  </Link>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <BookmarkPlus className="mr-2 h-4 w-4" />
                      Save Article
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="hidden w-full px-4 py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl mb-8 text-center">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((post, index) => (
                <Card
                  key={index}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-[200px]">
                    <Image
                      src={post.featuredImage || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover"
                      width={1000}
                      height={1000}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {post.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link href={`/blog/${post.slug}`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 p-0"
                      >
                        Read More <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
