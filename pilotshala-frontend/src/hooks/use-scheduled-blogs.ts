import { useEffect, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getBlogsApi, updateBlogApi } from "@/apis/blog";
import { getBlogsToPublish } from "@/utils/scheduled-blogs";
import { toast } from "sonner";

export const useScheduledBlogs = () => {
  const blogs = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogsApi,
    refetchInterval: 60000, // Check every minute
  });

  const updateBlog = useMutation({
    mutationFn: updateBlogApi,
    onSuccess: () => {
      blogs.refetch();
    },
    onError: (error) => {
      console.error("Failed to publish scheduled blog:", error);
    },
  });

  const checkAndPublishScheduledBlogs = useCallback(async () => {
    if (!blogs.data) return;

    const blogsToPublish = getBlogsToPublish(blogs.data);
    
    for (const blog of blogsToPublish) {
      try {
        await updateBlog.mutateAsync({
          id: blog._id,
          formData: {
            isPublished: true,
            scheduledAt: null, // Clear the scheduled time
            publishedAt: new Date().toISOString(),
          },
        });
        
        toast.success(`"${blog.title}" has been published automatically!`);
      } catch (error) {
        console.error(`Failed to publish scheduled blog "${blog.title}":`, error);
      }
    }
  }, [blogs.data, updateBlog]);

  useEffect(() => {
    // Check for scheduled blogs every minute
    const interval = setInterval(() => {
      checkAndPublishScheduledBlogs();
    }, 60000);

    // Also check immediately when component mounts
    checkAndPublishScheduledBlogs();

    return () => clearInterval(interval);
  }, [checkAndPublishScheduledBlogs]);

  return {
    blogs: blogs.data,
    isLoading: blogs.isLoading,
    isError: blogs.isError,
    checkAndPublishScheduledBlogs,
  };
}; 