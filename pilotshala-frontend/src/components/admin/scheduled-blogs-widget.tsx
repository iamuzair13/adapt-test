import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Calendar } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getBlogsApi } from "@/apis/blog";
import { formatScheduledTime } from "@/utils/scheduled-blogs";
import Link from "next/link";

interface Blog {
  _id: string;
  title: string;
  scheduledAt: string;
  isPublished: boolean;
}

export const ScheduledBlogsWidget = () => {
  const blogs = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogsApi,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const scheduledBlogs = blogs?.data?.filter((blog: Blog) => 
    blog.scheduledAt && !blog.isPublished
  ) || [];

  if (scheduledBlogs.length === 0) {
    return null; // Don't show widget if no scheduled blogs
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Scheduled Blogs
        </CardTitle>
        <CardDescription>
          {scheduledBlogs.length} blog{scheduledBlogs.length !== 1 ? 's' : ''} scheduled for publishing
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {scheduledBlogs.slice(0, 3).map((blog: Blog) => (
            <div key={blog._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">{blog.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {formatScheduledTime(blog.scheduledAt)}
                  </span>
                </div>
              </div>
              <Badge variant="secondary" className="ml-2">
                Scheduled
              </Badge>
            </div>
          ))}
        </div>
        
        {scheduledBlogs.length > 3 && (
          <div className="text-center">
            <span className="text-sm text-muted-foreground">
              +{scheduledBlogs.length - 3} more scheduled
            </span>
          </div>
        )}
        
        <div className="pt-2 border-t">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href="/admin/blogs">
              View All Blogs
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}; 