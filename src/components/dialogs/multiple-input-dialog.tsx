import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LaptopMinimalCheck } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

export function MultipleInputDialog() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <LaptopMinimalCheck />
          </DialogHeader>
          <DialogTitle>Blog Published</DialogTitle>
          <DialogDescription>
            This blog post has been published. Team members will be able to edit
            this post and republish changes.
          </DialogDescription>
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <div className="flex flex-col gap-2">
              <Input
                type="text"
                placeholder="Enter your name"
                className="w-full"
              />
              <Input
                type="text"
                placeholder="Enter your name"
                className="w-full"
              />
              <Input
                type="text"
                placeholder="Enter your name"
                className="w-full"
              />
            </div>
            <Button variant="ghost" className="text-start w-fit">
              + Add more
            </Button>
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
