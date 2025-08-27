import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar } from "../ui/calendar";
import React from "react";

export function CalendarDialog() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  );
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[750px]">
          <div className="flex gap-2">
            <div className="flex flex-col gap-2 border-r border-gray-200 pr-4 flex-1">
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">Today</span>
              </Button>
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">Yesterday</span>
              </Button>
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">Last 7 days</span>
              </Button>
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">Last 30 days</span>
              </Button>
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">This month</span>
              </Button>
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">Last month</span>
              </Button>
              <Button variant="ghost" className="text-start w-fit">
                <span className="text-start">This year</span>
              </Button>
            </div>
            <Calendar
              mode="single"
              defaultMonth={date}
              numberOfMonths={2}
              selected={date}
              onSelect={setDate}
              className=""
            />
          </div>
          <DialogFooter className="mt-3">
            <DialogClose asChild>
              <Button variant="outline" className="flex-1">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" className="flex-1">
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
