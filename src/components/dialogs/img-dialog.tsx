import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ImgDialog() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
          <div className="flex flex-col gap-4 items-center justify-center">
            <img
              src="https://ui.shadcn.com/placeholder.svg"
              alt=""
              className="w-full h-[200px] object-cover"
            />
            <DialogTitle>Enter the code</DialogTitle>
            <DialogDescription className="text-center">
              We have sent a code to your email. Please enter the code to
              continue.
            </DialogDescription>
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
