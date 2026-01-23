"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { PermissionButton } from "@/components/ui/permission-button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { addPlanApi } from "@/apis/plan";
import { toastError } from "@/utils/toast";
import { PlusIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const intervals = ["weekly", "monthly", "quarterly", "half-yearly", "yearly"];
const currencies = ["inr"];

interface AddPlanProps {
  onSuccess: () => void;
}

export const AddPlan: React.FC<AddPlanProps> = ({ onSuccess }) => {
  const [show, setShow] = React.useState(false);

  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState<number>();
  const [interval, setInterval] = React.useState("monthly");
  const [currency, setCurrency] = React.useState("inr");

  const addPlan = useMutation({
    mutationFn: addPlanApi,
    onSuccess: () => {
      toast.success("Plan added successfully");
      onSuccess();

      // hide the dialog
      setShow(false);
      setTitle("");
      setDescription("");
      setPrice(undefined);
      setInterval("monthly");
    },
    onError: toastError,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // check if question is filled
    if (title.trim() === "") {
      toast.error("Please fill the question");
      return;
    }

    if (!price || price <= 0) {
      toast.error("Please fill the price");
      return;
    }

    // check if subject is selected
    if (interval.trim() === "") {
      toast.error("Please select a subject");
      return;
    }
    addPlan.mutate({
      formData: {
        title,
        description,
        interval,
        price,
        currency,
      },
    });
  };

  return (
    <Dialog open={show} onOpenChange={(v) => !v && setShow(false)}>
      <PermissionButton
        permission="create"
        section="general"
        disabled={process.env.NEXT_PUBLIC_NODE_ENV !== "development"}
        onClick={() => setShow(true)}
        variant="default"
      >
        <PlusIcon />
        Add Plan
      </PermissionButton>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Plan</DialogTitle>
          <DialogDescription>
            Add a new subscription plan for your users.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="question" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="price" className="text-right">
              Price
            </Label>
            <Input
              id="price"
              type="number"
              value={price}
              onChange={(e) => setPrice(+e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="currency" className="text-right">
              Currency
            </Label>
            <Select
              value={currency}
              onValueChange={setCurrency}
              defaultValue=""
            >
              <SelectTrigger className="col-span-3 w-full">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent align="end" className="w-full">
                {currencies?.map((interval, index) => (
                  <SelectItem key={index} value={interval as string}>
                    {interval.toUpperCase() as string}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="interval" className="text-right">
              Billing Interval
            </Label>
            <Select
              value={interval}
              onValueChange={setInterval}
              defaultValue=""
            >
              <SelectTrigger className="col-span-3 w-full capitalize">
                <SelectValue placeholder="Select interval" />
              </SelectTrigger>
              <SelectContent align="end" className="w-full">
                {intervals?.map((interval, index) => (
                  <SelectItem
                    key={index}
                    value={interval}
                    className="capitalize"
                  >
                    {interval.replace("-", " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>

        <DialogFooter>
          <Button disabled={addPlan.isPending} onClick={handleSubmit}>
            Add Plan
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
