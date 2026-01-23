/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  createTestimonialApi,
  deleteTestimonialApi,
  getTestimonialsApi,
  updateTestimonialApi,
} from "@/apis/testimonials";
import { AdminHeading } from "@/components/admin/admin-heading";
import { SelectImage } from "@/components/admin/blogs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PermissionButton } from "@/components/ui/permission-button";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toastError } from "@/utils/toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";

const Testimonials = () => {
  const [addModal, setAddModal] = React.useState(false);
  const [imageModal, setImageModal] = React.useState(false);
  const [editModal, setEditModal] = React.useState<any>(false);
  const [deleteModal, setDeleteModal] = React.useState<any>(false);
  const [selected, setSelected] = React.useState<any>(null);

  const [formData, setFormData] = React.useState({
    name: "",
    title: "",
    quote: "",
    rating: 5,
    avatar: "",
    type: "student", // or "pilot"
  });

  const testimonials = useQuery({
    queryKey: ["testimonials"],
    queryFn: getTestimonialsApi,
  });

  const add = useMutation({
    mutationFn: createTestimonialApi,
    onSuccess: () => {
      toast.success("Testimonial created successfully");

      testimonials.refetch();
      setAddModal(false);
      setFormData({
        name: "",
        title: "",
        quote: "",
        rating: 5,
        avatar: "",
        type: "student", // or "pilot"
      });
    },
    onError: toastError,
  });

  const edit = useMutation({
    mutationFn: updateTestimonialApi, // Assuming this is the same API for editing
    onSuccess: () => {
      toast.success("Testimonial updated successfully");
      testimonials.refetch();
      setEditModal(false);
      setFormData({
        name: "",
        title: "",
        quote: "",
        rating: 5,
        avatar: "",
        type: "student", // or "pilot"
      });
    },
    onError: toastError,
  });

  const remove = useMutation({
    mutationFn: deleteTestimonialApi,
    onSuccess: () => {
      toast.success("Testimonial deleted successfully");
      testimonials.refetch();
      setDeleteModal(false);
      setSelected(null);
    },
    onError: toastError,
  });

  const handleAddOrEdit = () => {
    if (addModal) {
      add.mutate({ formData });
    } else if (editModal) {
      edit.mutate({ id: selected._id, formData });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Testimonials"
        desc="Manage testimonials from pilots and students who have used Pilot Shala."
      />

      {/* Add / Edit modal */}
      <Dialog
        open={addModal || editModal}
        onOpenChange={(v) => {
          if (!v) {
            setAddModal(false);
            setEditModal(false);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Testimonial</DialogTitle>
            <DialogDescription>
              Add a new testimonial from a pilot or student.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label>Title</Label>
              <Input
                placeholder="e.g. Student Pilot, Commercial Pilot"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label>Quote</Label>
              <Textarea
                placeholder="Enter the testimonial quote"
                value={formData.quote}
                onChange={(e) =>
                  setFormData({ ...formData, quote: e.target.value })
                }
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label>
                Avatar{" "}
                <span
                  className="ml-2 font-semibold text-xs text-blue-600 cursor-pointer"
                  onClick={() => setImageModal(true)}
                >
                  Select Image
                </span>
              </Label>
              {formData.avatar && (
                <div className="relative flex">
                  <Image
                    src={formData.avatar}
                    alt="Avatar"
                    className="w-24 h-24 object-cover mt-2"
                    width={1000}
                    height={1000}
                  />
                </div>
              )}

              <SelectImage
                open={imageModal}
                onClose={() => setImageModal(false)}
                onSelect={(image) => {
                  setFormData({ ...formData, avatar: image.url });
                  setImageModal(false);
                }}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <Label>Rating</Label>
                <Select
                  value={formData.rating.toString()}
                  onValueChange={(value) =>
                    setFormData({ ...formData, rating: parseInt(value) })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Rating" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <SelectItem
                        key={rating}
                        value={rating.toString()}
                        onClick={() =>
                          setFormData({ ...formData, rating: rating })
                        }
                      >
                        {rating} Star{rating > 1 ? "s" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <Label>Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      type: value as "student" | "pilot",
                    })
                  }
                >
                  <SelectTrigger className="capitalize w-full">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {["student", "pilot"].map((type) => (
                      <SelectItem
                        className="capitalize"
                        key={type}
                        value={type.toString()}
                        onClick={() => setFormData({ ...formData, type })}
                      >
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setEditModal(false);
                setAddModal(false);
                setFormData({
                  name: "",
                  title: "",
                  quote: "",
                  avatar: "",
                  rating: 5,
                  type: "student",
                });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAddOrEdit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete modal */}
      <Dialog open={deleteModal} onOpenChange={setDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Testimonial</DialogTitle>
            <DialogDescription>
              Delete the testimonial from{" "}
              <span className="font-semibold">{selected?.name}</span>.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteModal(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => remove.mutate({ id: selected._id })}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-row items-center justify-between">
            <h2 className="text-lg font-semibold">Testimonials</h2>
            <PermissionButton 
              permission="create" 
              section="general"
              onClick={() => setAddModal(true)}
            >
              Add Testimonial
            </PermissionButton>
          </div>

          <div>
            {testimonials.isLoading ? (
              <div className="animate-pulse flex flex-col gap-4 py-12">
                <p>Loading...</p>
              </div>
            ) : testimonials.isError ? (
              <p className="text-red-500">Error loading testimonials</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {testimonials.data.map((testimonial: any) => (
                  <Card key={testimonial._id}>
                    <CardContent className="flex flex-col flex-1">
                      <Badge
                        className="mb-2 capitalize rounded-sm"
                        variant="default"
                      >
                        {testimonial.type}
                      </Badge>
                      <div className="flex flex-row gap-3 items-center">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                          width={1000}
                          height={1000}
                        />
                        <div className="flex flex-col flex-1">
                          <h3 className="text-base font-semibold">
                            {testimonial.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {testimonial.title}
                          </p>
                        </div>
                      </div>
                      <div>
                        <p className="mt-3 text-yellow-500">
                          {"★".repeat(testimonial.rating)}
                        </p>
                      </div>
                      <div className="mt-1 text-sm flex-1">
                        {testimonial.quote}
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <PermissionButton
                          permission="delete"
                          section="general"
                          onClick={() => {
                            setSelected(testimonial);
                            setDeleteModal(true);
                          }}
                          size="sm"
                          variant="destructive"
                        >
                          Remove
                        </PermissionButton>
                        <PermissionButton
                          permission="edit"
                          section="general"
                          onClick={() => {
                            setFormData({
                              name: testimonial.name,
                              title: testimonial.title,
                              quote: testimonial.quote,
                              rating: testimonial.rating,
                              avatar: testimonial.avatar,
                              type: testimonial.type || "student",
                            });
                            setSelected(testimonial);
                            setEditModal(true);
                          }}
                          size="sm"
                          variant="outline"
                        >
                          Edit
                        </PermissionButton>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Testimonials;
