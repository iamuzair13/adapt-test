/* eslint-disable @typescript-eslint/no-explicit-any */
import { PlusIcon, SearchIcon, Settings2Icon } from "lucide-react";
import { useAdminUsers } from "./context";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React from "react";
import { AddUser } from "./add";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const UsersFilters = () => {
  const { searchQuery, setSearchQuery } = useAdminUsers();

  const [addModal, setAddModal] = React.useState(false);
  const [filterModal, setFilterModal] = React.useState(false);

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between">
      <div className="flex w-full sm:w-auto items-center gap-2">
        <div className="relative w-full sm:w-[300px]">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search users..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <FilterModal open={filterModal} onClose={() => setFilterModal(false)} />
        <Button
          onClick={() => setFilterModal(true)}
          size="icon"
          variant="outline"
        >
          <Settings2Icon />
        </Button>
      </div>
      <div className="flex gap-2">
        <AddUser open={addModal} onClose={() => setAddModal(false)} />
        <Button
          onClick={() => setAddModal(true)}
          size="sm"
          className="h-9 bg-blue-600 hover:bg-blue-700"
        >
          <PlusIcon className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>
    </div>
  );
};

interface FilterModalProps {
  open: boolean;
  onClose: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ open, onClose }) => {
  const { filters, setFilters, plansList, statusesList } = useAdminUsers();
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-bold">User Filters</DialogTitle>
          <DialogDescription>
            Filter users based on various criteria.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label className="text-base font-semibold">User Plan</Label>

            <div className="flex flex-col gap-0.5">
              {plansList.map((plan) => (
                <div key={plan.value} className="flex items-center gap-2">
                  <Checkbox
                    checked={
                      filters?.plan?.includes(plan.value) || !filters?.plan
                    }
                    onClick={() =>
                      setFilters((prev: any) => ({
                        ...prev,
                        plan: prev.plan.includes(plan.value)
                          ? prev.plan.filter((p: string) => p !== plan.value)
                          : [...prev.plan, plan.value],
                      }))
                    }
                  />
                  <p className="text-sm">{plan.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-base font-semibold">Subscription Type</Label>

            <div className="flex flex-col gap-0.5">
              {statusesList.map((status) => (
                <div key={status.value} className="flex items-center gap-2">
                  <Checkbox
                    checked={
                      filters?.status?.includes(status.value) ||
                      !filters?.status
                    }
                    onClick={() =>
                      setFilters((prev: any) => ({
                        ...prev,
                        status: prev.status.includes(status.value)
                          ? prev.status.filter(
                              (s: string) => s !== status.value
                            )
                          : [...prev.status, status.value],
                      }))
                    }
                  />
                  <p className="text-sm">{status.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
