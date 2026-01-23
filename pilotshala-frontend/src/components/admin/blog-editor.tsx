/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ImageIcon, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { SelectImage } from "./blogs";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createBlogApi,
  getBlogCategoriesApi,
  updateBlogApi,
} from "@/apis/blog";
import { ManageCategories } from "./blogs/categories";
import { toast } from "sonner";
import { toastError } from "@/utils/toast";
import { usePathname, useRouter } from "next/navigation";
import { HTMLEditor } from "../html-editor";
import { Switch } from "@/components/ui/switch";
import dayjs from "dayjs";
import Image from "next/image";
interface BlogEditorProps {
  blog?: any;
}

export const BlogEditor: React.FC<BlogEditorProps> = ({ blog }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [title, setTitle] = useState(blog?.title || "");
  const [excerpt, setExcerpt] = useState(blog?.excerpt || "");
  const [category, setCategory] = useState<string>(
    blog?.category?._id || blog?.category || ""
  );
  const [newTag, setNewTag] = useState("");
  const [tags, setTags] = useState<string[]>(blog?.tags || []);
  const [content, setContent] = useState(blog?.content || "");
  const [featuredImage, setFeaturedImage] = useState<string>(
    blog?.featuredImage || ""
  );
  const [blogId, setBlogId] = useState<string | null>(blog?._id || null);

  const [categoryModal, setCategoryModal] = useState(false);
  const [imagesModal, setImagesModal] = useState<boolean>(false);

  const [isPublished, setIsPublished] = useState(blog?.isPublished || false);
  const [isScheduled, setIsScheduled] = useState(blog?.isScheduled || blog?.scheduledAt ? true : false);
  const [scheduledDate, setScheduledDate] = useState(
    blog?.scheduledAt ? dayjs(blog.scheduledAt).format("YYYY-MM-DD") : ""
  );
  const [scheduledTime, setScheduledTime] = useState(
    blog?.scheduledAt ? dayjs(blog.scheduledAt).format("HH:mm") : ""
  );

  const categories = useQuery({
    queryKey: ["blog-categories"],
    queryFn: getBlogCategoriesApi,
  });

  const update = useMutation({
    mutationFn: updateBlogApi,
    onSuccess: (data) => {
      toast.success("Blog post saved successfully!");
      setBlogId(data._id);
      setIsPublished(data.isPublished);
      setIsScheduled(data.isScheduled || data.scheduledAt ? true : false);
    },
    onError: toastError,
  });

  const create = useMutation({
    mutationFn: createBlogApi,
    onSuccess: (data) => {
      router.push(`/admin/blogs/${data._id}`);
      toast.success("Blog post created successfully!");
      setBlogId(data._id);
      setIsPublished(data.isPublished);
      setIsScheduled(data.isScheduled || data.scheduledAt ? true : false);
    },
    onError: toastError,
  });

  const handleSubmit = (publishType: "draft" | "publish" | "schedule" = "draft") => {
    if (
      !title.trim() ||
      !excerpt.trim() ||
      !category?.trim() ||
      !featuredImage
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Check if scheduling is enabled but date/time is missing
    if (isScheduled && (!scheduledDate || !scheduledTime)) {
      toast.error("Please select both date and time for scheduling.");
      return;
    }

    const formData: any = {
      title,
      excerpt,
      category,
      featuredImage,
      tags,
      content,
      isScheduled,
      scheduledAt: isScheduled && scheduledDate && scheduledTime 
        ? dayjs(`${scheduledDate} ${scheduledTime}`).toISOString() 
        : null,
    };

    if (publishType === "publish") {
      formData.isPublished = true;
    } else if (publishType === "schedule") {
      formData.isPublished = false;
    } else {
      formData.isPublished = false;
    }
    console.log(formData)
    if (blogId) {
      update.mutate({ id: blogId, formData });
    } else {
      create.mutate({ formData });
    }
  };

  return (
    <div className="space-y-6">
      <SelectImage
        open={imagesModal}
        onClose={() => setImagesModal(false)}
        onSelect={(image) => {
          setFeaturedImage(image.url);
          setImagesModal(false);
        }}
      />
      <ManageCategories
        categories={categories}
        open={categoryModal}
        onClose={() => setCategoryModal(false)}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="space-y-4">
            <div>
              <Label htmlFor="title" className="mb-1">
                Blog Title
              </Label>
              <Input
                className="bg-white"
                id="title"
                placeholder="Enter blog title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="excerpt" className="mb-1">
                Excerpt
              </Label>
              <Textarea
                className="bg-white"
                id="excerpt"
                placeholder="Brief summary of the blog post"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="tags" className="mb-1">
                Tags
              </Label>
              <Input
                id="tags"
                className="bg-white"
                placeholder="Type a tag and press Enter, or separate multiple tags with commas"
                value={newTag}
                onChange={(e) => {
                  setNewTag(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const trimmedTag = newTag.trim();
                    if (trimmedTag) {
                      // Handle comma-separated tags
                      const tagList = trimmedTag.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
                      let duplicateCount = 0;
                      
                      for (const tag of tagList) {
                        // Check if tag already exists (case-insensitive)
                        const tagExists = tags.some(existingTag => 
                          existingTag.toLowerCase() === tag.toLowerCase()
                        );
                        
                        if (!tagExists) {
                          setTags(prevTags => [...prevTags, tag]);
                        } else {
                          duplicateCount++;
                        }
                      }
                      
                      if (duplicateCount > 0) {
                        // Show feedback for duplicates
                        const input = e.target as HTMLInputElement;
                        input.style.borderColor = "#f59e0b";
                        setTimeout(() => {
                          input.style.borderColor = "";
                        }, 1000);
                      }
                      
                      setNewTag("");
                    }
                  }
                }}
                onBlur={() => {
                  // Add tag on blur if there's content
                  const trimmedTag = newTag.trim();
                  if (trimmedTag) {
                    // Handle comma-separated tags
                    const tagList = trimmedTag.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
                    
                    for (const tag of tagList) {
                      const tagExists = tags.some(existingTag => 
                        existingTag.toLowerCase() === tag.toLowerCase()
                      );
                      
                      if (!tagExists) {
                        setTags(prevTags => [...prevTags, tag]);
                      }
                    }
                    setNewTag("");
                  }
                }}
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag, idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs flex items-center gap-1 hover:bg-blue-200 transition-colors"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      className="ml-1 text-blue-500 hover:text-red-500 font-bold text-sm leading-none"
                      onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                      title="Remove tag"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              {tags.length > 0 && (
                <p className="text-xs text-muted-foreground mt-1">
                  {tags.length} tag{tags.length !== 1 ? 's' : ''} added
                </p>
              )}
            </div>
          </div>
        </div>
        <div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="category" className="mb-1">
                Category{" "}
                <span
                  onClick={() => setCategoryModal(true)}
                  className="cursor-pointer text-xs font-semibold ml-auto text-blue-600"
                >
                  Add New
                </span>
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full bg-white">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories?.data?.map((category: any) => (
                    <SelectItem key={category._id} value={category._id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="featured-image" className="mb-1">
                Featured Image
              </Label>
              <div className="mt-1 flex items-center">
                <div className="h-32 w-full overflow-hidden rounded-md border border-input bg-background">
                  <Image
                    src={featuredImage}
                    alt="Featured"
                    className="h-full w-full object-cover"
                    width={1000}
                    height={1000}
                  />
                </div>
              </div>
              <Button
                onClick={() => setImagesModal(true)}
                variant="outline"
                className="mt-2 w-full bg-white"
              >
                <ImageIcon className="mr-2 h-4 w-4" />
                <p>Add Image</p>
              </Button>
            </div>

            {/* Scheduling Section */}
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="schedule" className="text-sm font-medium">
                  Schedule Publishing
                </Label>
                <Switch
                  id="schedule"
                  checked={isScheduled}
                  onCheckedChange={setIsScheduled}
                />
              </div>
              
              {isScheduled && (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="scheduled-date" className="text-sm">
                      Date
                    </Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <Input
                        id="scheduled-date"
                        type="date"
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        min={dayjs().format("YYYY-MM-DD")}
                        className="bg-white"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="scheduled-time" className="text-sm">
                      Time
                    </Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <Input
                        id="scheduled-time"
                        type="time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="bg-white"
                      />
                    </div>
                  </div>
                  
                  {scheduledDate && scheduledTime && (
                    <div className="text-xs text-muted-foreground bg-blue-50 p-2 rounded">
                      Will be published on {dayjs(`${scheduledDate} ${scheduledTime}`).format("MMM DD, YYYY at hh:mm A")}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <HTMLEditor
        initialContent={
          blog?.content || "<p>Your blog content starts here...</p>"
        }
        onChange={setContent}
      />

      <div className="flex items-center justify-between">
        {isPublished && (
          <span className="text-green-600 font-semibold">Published</span>
        )}
        {blog?.scheduledAt && !isPublished && (
          <span className="text-blue-600 font-semibold">
            Scheduled for {dayjs(blog.scheduledAt).format("MMM DD, YYYY at hh:mm A")}
          </span>
        )}
        <div className="space-x-2 ml-auto">
          <Button onClick={() => handleSubmit("draft")} variant="outline">
            Save Draft
          </Button>
          {!pathname.includes("/create") && (
            <>
              <Button onClick={() => handleSubmit("publish")}>Publish Now</Button>
              {isScheduled && (
                <Button onClick={() => handleSubmit("schedule")} variant="secondary">
                  Schedule
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
