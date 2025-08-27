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
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { LaptopMinimalCheck } from "lucide-react";

export function CheckboxDialog() {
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
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Checkbox id="share-with-team" />
                <Label htmlFor="share-with-team">
                  Share this blog post with the team
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="share-with-public" />
                <Label htmlFor="share-with-public">
                  Share this blog post with the public
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="share-with-linkedin" />
                <Label htmlFor="share-with-linkedin">
                  Share this blog post with the LinkedIn
                </Label>
              </div>
            </div>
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
