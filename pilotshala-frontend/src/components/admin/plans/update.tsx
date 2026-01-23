"use client";
import React from "react";
import { Button } from "@/components/ui/button";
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
import { useMutation, UseQueryResult } from "@tanstack/react-query";
import { toast } from "sonner";
import { updatePlanApi } from "@/apis/plan";
import { toastError } from "@/utils/toast";
import { Plan } from "@/utils/types";
import { Textarea } from "@/components/ui/textarea";

const intervals = ["weekly", "monthly", "quarterly", "half-yearly", "yearly"];
const currencies = ["inr"];

interface UpdatePlanProps {
  open: boolean;
  onClose: () => void;
  plan?: Plan;
  plans?: UseQueryResult<Plan[]>;
}

export const UpdatePlan: React.FC<UpdatePlanProps> = ({
  plan,
  open,
  onClose,
  plans,
}) => {
  console.log(plan);
  const [title, setTitle] = React.useState(plan?.title || "");
  const [description, setDescription] = React.useState(plan?.description || "");
  const [price, setPrice] = React.useState<number>(plan?.price || 0);
  const [interval, setInterval] = React.useState(plan?.interval || "monthly");
  const [currency, setCurrency] = React.useState("inr");

  const update = useMutation({
    mutationFn: updatePlanApi,
    onSuccess: () => {
      toast.success("Plan updated successfully");
      plans?.refetch();
      onClose();
    },
    onError: toastError,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title.trim() === "") {
      toast.error("Please fill the title");
      return;
    }

    update.mutate({
      id: plan?._id,
      formData: {
        title,
        description,
        isActive: plan?.isActive,
      },
    });
  };

  React.useEffect(() => {
    setTitle(plan?.title || "");
    setDescription(plan?.description || "");
    setPrice(plan?.price || 0);
  }, [plan]);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Update Plan</DialogTitle>
          <DialogDescription>
            Update the details of the plan. Make sure to fill all the required
            fields.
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
              disabled={true}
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
              disabled={true}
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
              disabled={true}
              value={interval}
              onValueChange={setInterval}
              defaultValue=""
            >
              <SelectTrigger className="col-span-3 w-full">
                <SelectValue placeholder="Select interval" />
              </SelectTrigger>
              <SelectContent align="end" className="w-full">
                {intervals?.map((interval, index) => (
                  <SelectItem key={index} value={interval as string}>
                    {interval as string}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>

        <DialogFooter>
          <Button disabled={update.isPending} onClick={handleSubmit}>
            Update Plan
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
