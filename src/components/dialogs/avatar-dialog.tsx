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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@radix-ui/react-label";
import { Checkbox } from "@/components/ui/checkbox";

export function AvatarDialog() {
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
          <div className="grid gap-4">
            <DialogTitle>Blog Published</DialogTitle>
            <DialogDescription>
              This blog post has been published. Team members will be able to
              edit this post and republish changes.
            </DialogDescription>
            <div className="flex py-4 gap-3 w-full items-center">
              <Avatar className="h-12 w-12">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
                <AvatarFallback>JK</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1">
                <span className="font-medium">John Doe</span>
                <span className="text-sm text-form-input-text">
                  john.doe@example.com
                </span>
              </div>
            </div>
          </div>
          <DialogFooter className="mt-3">
            <div className="flex items-center gap-1">
              <Checkbox id="edit" />
              <Label htmlFor="edit" className="text-sm text-form-input-text">
                Dont Show again?
              </Label>
            </div>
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
