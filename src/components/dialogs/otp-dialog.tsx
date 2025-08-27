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
import {
  InputOTP,
  InputOTPSlot,
  InputOTPGroup,
} from "@/components/ui/input-otp";

export function OTPDialog() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader className="flex flex-col gap-2 items-center justify-center">
            <LaptopMinimalCheck />
          </DialogHeader>
          <div className="grid gap-4">
            <DialogTitle>Enter the code</DialogTitle>
            <DialogDescription>
              We have sent a code to your email. Please enter the code to
              continue.
            </DialogDescription>
            <div className="flex flex-col py-4 gap-3 w-full">
              <InputOTP
                maxLength={6}
                className="w-full  justify-center items-center"
              >
                <InputOTPGroup className="flex gap-2 mx-auto items-center">
                  <InputOTPSlot
                    className="h-12 w-12 text-xl mr-2 p-4 rounded-md border"
                    index={0}
                  />
                  <InputOTPSlot
                    className="h-12 w-12 text-xl mr-2 p-4 rounded-md border"
                    index={1}
                  />
                  <InputOTPSlot
                    className="h-12 w-12 mr-2 text-xl p-4 rounded-md border"
                    index={2}
                  />
                  <InputOTPSlot
                    className="h-12 w-12 mr-2 text-xl p-4 rounded-md border"
                    index={3}
                  />
                  <InputOTPSlot
                    className="h-12 w-12 mr-2 text-xl p-4 rounded-md border"
                    index={4}
                  />
                  <InputOTPSlot
                    className="h-12 w-12 text-xl p-4 rounded-md border"
                    index={5}
                  />
                </InputOTPGroup>
              </InputOTP>
            </div>
            <span className="text-sm text-form-input-text">
              Didn't receive the code?{" "}
              <span className="text-sm text-form-input-text underline">
                Resend code
              </span>
            </span>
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
