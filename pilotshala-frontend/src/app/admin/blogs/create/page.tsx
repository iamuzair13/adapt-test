import { BlogEditor } from "@/components/admin/blog-editor";
import { AdminHeading } from "@/components/admin/admin-heading";

export default function CreateBlogPage() {
  return (
    <div className="space-y-6">
      <AdminHeading title="Create Blog Post" />

      <BlogEditor />
    </div>
  );
}
