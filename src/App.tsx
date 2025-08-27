import "./App.css";
import { BasicDialog } from "./components/dialogs/basic-dialog";
import { CheckboxDialog } from "./components/dialogs/checkbox-dialog";
import { DropdownDialog } from "./components/dialogs/dropdown-dialog";
import { AvatarDialog } from "./components/dialogs/avatar-dialog";
import { AvatarGroupDialog } from "./components/dialogs/avatar-group-dialog";
import { OTPDialog } from "./components/dialogs/otp-dialog";
import { ImgDialog } from "./components/dialogs/img-dialog";
import { PricingDialog } from "./components/dialogs/pricing-dialog";
import { SwitchDialog } from "./components/dialogs/switch-dialog";
import { InputDialog } from "./components/dialogs/input-dialog";
import { MultipleInputDialog } from "./components/dialogs/multiple-input-dialog";
import { FormDialog } from "./components/dialogs/form-dialog";
import { CalendarDialog } from "./components/dialogs/calendar-dialog";

function App() {
  return (
    <div className=" p-10">
      <div className="grid grid-cols-5 gap-4 w-full">
        <BasicDialog />
        <CheckboxDialog />
        <DropdownDialog />
        <AvatarDialog />
        <AvatarGroupDialog />
        <OTPDialog />
        <ImgDialog />
        <PricingDialog />
        <SwitchDialog />
        <InputDialog />
        <MultipleInputDialog />
        <FormDialog />
        <CalendarDialog />
      </div>
    </div>
  );
}

export default App;
