"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Props {
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  customInput?: boolean;
}

export const Combobox: React.FC<Props> = ({
  options,
  value,
  onChange,
  customInput = false,
}) => {
  const [open, setOpen] = React.useState(false);
  const [availableOptions, setAvailableOptions] = React.useState(options);
  const [customInputValue, setCustomInputValue] = React.useState("");

  const handleInputChange = (inputValue: string) => {
    if (customInput) {
      setCustomInputValue(inputValue);
      const matchesExisting = availableOptions.some(
        (option) => option.value.toLowerCase() === inputValue.toLowerCase()
      );
      if (inputValue && !matchesExisting) {
        const customOption = {
          value: inputValue,
          label: inputValue,
        };

        const customOptionExists = availableOptions.some(
          (option) => option.value === customOption.value
        );

        if (!customOptionExists)
          setAvailableOptions([...options, customOption]);
      } else setAvailableOptions(options);
    }
  };

  const handleSelectOption = (currentValue: string) => {
    if (onChange) onChange(currentValue);
    // setOpen(false);
  };

  React.useEffect(() => {
    setAvailableOptions(options);
  }, [options]);

  console.log("Open?", open);

  return (
    <Popover open={true} onOpenChange={setOpen}>
      <PopoverTrigger asChild onClick={() => setOpen(true)}>
        <div
          role="combobox"
          aria-controls="combobox-list"
          aria-expanded={open}
          className={cn(
            `flex h-[38px] bg-white w-full items-center justify-between whitespace-nowrap rounded-md border border-input px-3 py-2 text-sm shadow-xs ring-offset-background placeholder:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1`
          )}
        >
          {value
            ? availableOptions.find((option) => option.value === value)
                ?.label || value
            : "Select an option..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 z-[100000]">
        <Command className="w-full">
          <CommandInput
            placeholder={
              customInput ? "Search or enter custom value..." : "Search..."
            }
            value={customInputValue}
            onValueChange={handleInputChange}
          />
          <CommandList>
            <CommandEmpty>
              {customInputValue ? (
                <div className="py-3 px-2 text-sm">
                  Press enter to select {`"`}
                  {customInputValue}
                  {`"`}
                </div>
              ) : (
                <div className="py-3 px-2 text-sm">No options found</div>
              )}
            </CommandEmpty>
            <CommandGroup>
              {availableOptions.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={handleSelectOption}
                >
                  <Check
                    className={cn(
                      "h-4 w-4",
                      value === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
