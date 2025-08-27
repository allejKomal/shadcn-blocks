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
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

export function SwitchDialog() {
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
          <div className="flex flex-col gap-6">
            <div className="flex items-start justify-start space-x-4">
              <Switch id="airplane-mode" />
              <Label htmlFor="airplane-mode">
                <div className="flex flex-col gap-1">
                  <span>Airplane Mode</span>
                  <span className="text-sm text-muted-foreground">
                    You can enable or disable notifications at any time.
                  </span>
                </div>
              </Label>
            </div>
            <div className="flex items-start justify-start space-x-4">
              <Switch id="airplane-mode" />
              <Label htmlFor="airplane-mode">
                <div className="flex flex-col gap-1">
                  <span>Airplane Mode</span>
                  <span className="text-sm text-muted-foreground">
                    You can enable or disable notifications at any time.
                  </span>
                </div>
              </Label>
            </div>
            <div className="flex items-start justify-start space-x-4">
              <Switch id="airplane-mode" />
              <Label htmlFor="airplane-mode">
                <div className="flex flex-col gap-1">
                  <span>Airplane Mode</span>
                  <span className="text-sm text-muted-foreground">
                    You can enable or disable notifications at any time.
                  </span>
                </div>
              </Label>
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
