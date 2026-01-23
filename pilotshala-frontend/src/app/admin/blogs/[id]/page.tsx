"use client";
import { BlogEditor } from "@/components/admin/blog-editor";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getBlogApi } from "@/apis/blog";
import { AdminHeading } from "@/components/admin/admin-heading";

export default function EditBlogPage() {
  const blogId = useParams().id;

  const blog = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogApi(blogId as string),
    enabled: !!blogId,
    refetchOnWindowFocus: false,
  });

  return (
    <div className="space-y-6">
      <AdminHeading title="Edit Blog Post" />
      {blog.isLoading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
        </div>
      ) : blog.isError ? (
        <div className="text-red-500">Error loading blog post</div>
      ) : (
        <BlogEditor blog={blog.data} />
      )}
    </div>
  );
}
