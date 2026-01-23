/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PermissionDropdownItem } from "@/components/ui/permission-dropdown-item";
import { PermissionButton } from "@/components/ui/permission-button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, MoreHorizontal, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { AdminHeading } from "@/components/admin/admin-heading";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getBlogsApi, updateBlogApi } from "@/apis/blog";
import { DeleteBlog } from "@/components/admin/blogs";
import { useState } from "react";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { toastError } from "@/utils/toast";
import { toast } from "sonner";

export default function BlogsPage() {
  const router = useRouter();

  const blogs = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogsApi,
    refetchOnWindowFocus: false,
  });

  // const feature = useMutation({
  //   mutationFn: featureBlogApi,
  //   onSuccess: blogs.refetch,
  //   onError: toastError,
  // });

  const saveBlog = useMutation({
    mutationFn: updateBlogApi,
    onSuccess: () => {
      blogs.refetch();
      toast.success("Blog updated successfully");
    },
    onError: toastError,
  });

  const [deleteId, setDeleteId] = useState<string>();

  // Separate published and draft blogs
  const publishedBlogs = blogs?.data?.filter((blog: any) => blog.isPublished) || [];
  const draftBlogs = blogs?.data?.filter((blog: any) => !blog.isPublished && !blog.scheduledAt) || [];
  const scheduledBlogs = blogs?.data?.filter((blog: any) => !blog.isPublished && blog.scheduledAt) || [];

  const BlogTable = ({ blogs, title, description, isLoading, isError }: { blogs: any[], title: string, description: string, isLoading?: boolean, isError?: boolean }) => (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-stretch">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          {title === "Published Blogs" && (
            <PermissionButton asChild permission="create" section="blogs">
              <Link href="/admin/blogs/create">
                <Plus className="mr-2 h-4 w-4" />
                Create New Post
              </Link>
            </PermissionButton>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="hidden items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search blogs..."
              className="pl-8"
            />
          </div>
          <Button variant="outline">Filter</Button>
        </div>
        {blogs.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Views</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blogs.map((blog: any) => (
                <TableRow key={blog._id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />

                      <span>
                        <span className="text-rose-600 text-sm">
                          {blog.isFeatured ? "Featured: " : ""}
                        </span>
                        {blog.title}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={blog.isPublished ? "default" : blog.scheduledAt ? "secondary" : "outline"}>
                      {blog.isPublished ? "Published" : blog.scheduledAt ? "Scheduled" : "Draft"}
                    </Badge>
                    {blog.scheduledAt && (
                      <div className="text-xs text-muted-foreground mt-1">
                        {dayjs(blog.scheduledAt).format("MMM DD, hh:mm A")}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{blog.author?.name}</TableCell>
                  <TableCell>{blog.category?.name}</TableCell>
                  <TableCell>
                    {blog.scheduledAt 
                      ? dayjs(blog.scheduledAt).format("DD-MM-YYYY, hh:mm A")
                      : dayjs(blog.publishedAt).format("DD-MM-YYYY, hh:mm A")
                    }
                  </TableCell>
                  <TableCell>{blog.views.toLocaleString()}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        {/* <Button variant="ghost" className="h-8 w-8 p-0"> */}
                        <div>
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </div>
                        {/* </Button> */}
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <PermissionDropdownItem
                          permission="modify"
                          section="blogs"
                          onClick={() =>
                            saveBlog.mutate({
                              id: blog._id,
                              formData: {
                                isFeatured: !blog.isFeatured,
                              },
                            })
                          }
                        >
                          Mark as {blog.isFeatured ? "Unf" : "F"}eatured
                        </PermissionDropdownItem>
                        {!blog.scheduledAt && (
                          <PermissionDropdownItem
                            permission="modify"
                            section="blogs"
                            onClick={() =>
                              saveBlog.mutate({
                                id: blog._id,
                                formData: {
                                  isPublished: !blog.isPublished,
                                },
                              })
                            }
                          >
                            {blog.isPublished ? "Unp" : "P"}ublish Article
                          </PermissionDropdownItem>
                        )}
                        {blog.scheduledAt && (
                          <PermissionDropdownItem
                            permission="modify"
                            section="blogs"
                            onClick={() =>
                              saveBlog.mutate({
                                id: blog._id,
                                formData: {
                                  scheduledAt: null,
                                },
                              
                              })
                            }
                          >
                            Cancel Schedule
                          </PermissionDropdownItem>
                        )}
                        <PermissionDropdownItem
                          permission="edit"
                          section="blogs"
                          onClick={() =>
                            router.push(`/admin/blogs/${blog._id}`)
                          }
                        >
                          Edit
                        </PermissionDropdownItem>
                        <DropdownMenuSeparator />
                        <PermissionDropdownItem
                          permission="delete"
                          section="blogs"
                          onClick={() => setDeleteId(blog._id)}
                        >
                          Delete
                        </PermissionDropdownItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            {isLoading
              ? "Loading blogs..."
              : isError
              ? "Error loading blogs"
              : `No ${title.toLowerCase()} found.`}
          </div>
        )}
      </CardContent>
      <CardFooter className="hidden justify-between">
        <div className="text-sm text-muted-foreground">
          Showing <strong>5</strong> of <strong>5</strong> blogs
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );

  return (
    <div className="space-y-6">
      <AdminHeading
        title="Blogs"
        desc="Manage your blog posts, and create new content."
      />

      <DeleteBlog
        id={deleteId}
        onClose={() => setDeleteId(undefined)}
        onDelete={() => {
          setDeleteId(undefined);
          blogs.refetch();
        }}
      />

      {/* Published Blogs Section */}
      <BlogTable 
        blogs={publishedBlogs} 
        title="Published Blogs" 
        description="Manage your published blog posts and track their performance."
        isLoading={blogs.isLoading}
        isError={blogs.isError}
      />

      {/* Scheduled Blogs Section */}
      <BlogTable 
        blogs={scheduledBlogs} 
        title="Scheduled Blogs" 
        description="Blog posts scheduled for future publishing."
        isLoading={blogs.isLoading}
        isError={blogs.isError}
      />

      {/* Draft Blogs Section */}
      <BlogTable 
        blogs={draftBlogs} 
        title="Draft Blogs" 
        description="Manage your draft blog posts that are not yet published."
        isLoading={blogs.isLoading}
        isError={blogs.isError}
      />
    </div>
  );
}
