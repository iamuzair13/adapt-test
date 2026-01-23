import dayjs from "dayjs";

export interface ScheduledBlog {
  _id: string;
  title: string;
  scheduledAt: string;
  isPublished: boolean;
}

/**
 * Check if a blog should be published based on its scheduled time
 */
export const shouldPublishScheduledBlog = (blog: ScheduledBlog): boolean => {
  if (!blog.scheduledAt || blog.isPublished) {
    return false;
  }
  
  const scheduledTime = dayjs(blog.scheduledAt);
  const now = dayjs();
  
  return scheduledTime.isBefore(now);
};

/**
 * Get blogs that should be published now
 */
export const getBlogsToPublish = (blogs: ScheduledBlog[]): ScheduledBlog[] => {
  return blogs.filter(blog => shouldPublishScheduledBlog(blog));
};

/**
 * Format scheduled time for display
 */
export const formatScheduledTime = (scheduledAt: string): string => {
  return dayjs(scheduledAt).format("MMM DD, YYYY at hh:mm A");
};

/**
 * Check if a scheduled time is in the past
 */
export const isScheduledTimePast = (scheduledAt: string): boolean => {
  return dayjs(scheduledAt).isBefore(dayjs());
};

/**
 * Get the next scheduled blog time
 */
export const getNextScheduledTime = (blogs: ScheduledBlog[]): string | null => {
  const futureScheduledBlogs = blogs.filter(blog => 
    blog.scheduledAt && !blog.isPublished && !isScheduledTimePast(blog.scheduledAt)
  );
  
  if (futureScheduledBlogs.length === 0) {
    return null;
  }
  
  const sortedBlogs = futureScheduledBlogs.sort((a, b) => 
    dayjs(a.scheduledAt).diff(dayjs(b.scheduledAt))
  );
  
  return sortedBlogs[0].scheduledAt;
}; 