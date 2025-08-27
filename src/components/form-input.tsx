import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

interface FormInputProps extends React.ComponentProps<"input"> {
  label: string;
  placeholder: string;
  error?: boolean;
  errorMessage?: string;
  validated?: boolean;
  helperText?: string;
  labelStyle?: "disabled" | "default" | "inline";
  icon?: React.ReactNode;
  showIcon?: boolean;
  iconPosition?: "left" | "right";
  variant?: "default" | "filled";
  enableFocus?: boolean;
}

function FormInput({
  label,
  placeholder,
  error,
  errorMessage,
  validated,
  helperText,
  labelStyle = "default",
  icon,
  showIcon = false,
  iconPosition = "left",
  variant = "default",
  enableFocus = false,
  ...props
}: FormInputProps) {
  const inputClasses = cn(
    "text-base font-medium text-form-input-text peer",
    "placeholder:text-form-placeholder placeholder:font-normal",
    variant === "filled" &&
      "bg-form-input-text/5 focus-visible:bg-form-focus-border/10",
    variant === "default" &&
      "focus-visible:border-form-focus-border focus-visible:ring-2 focus-visible:ring-form-focus-border/20",
    variant === "filled" &&
      "focus-visible:bg-form-focus-border/10 focus-visible:ring-2 focus-visible:ring-form-focus-border/20",
    showIcon && iconPosition === "left" && "!ps-9",
    showIcon && iconPosition === "right" && "!pe-9",
    labelStyle === "default" && "pt-6 h-14",
    labelStyle === "inline" && "mt-1",
    variant === "default" && !!error && "border border-form-error-border",
    variant === "default" &&
      !!validated &&
      "border border-form-validated-border",
    props.disabled &&
      "bg-form-disabled-bg text-form-input-text border border-form-border",
    variant === "filled" &&
      !!error &&
      "bg-form-error-border/5 border border-form-error-border",
    variant === "filled" &&
      !!validated &&
      "bg-form-validated-border/5 border border-form-validated-border",
    variant === "filled" &&
      !!error &&
      !!validated &&
      "bg-form-error-border/5 border border-form-error-border",
    !enableFocus &&
      "focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-none focus-visible:bg-form-input-text/5"
  );

  const labelClasses = cn(
    "text-xs text-form-input-text mb-2 !ps-2",
    "peer-focus:text-form-focus-border",
    showIcon && "!ps-1",
    error && "text-form-error-border",
    validated && "text-form-validated-border",
    props.disabled && "text-form-disabled-text pointer-events-none"
  );

  return (
    <div className="relative w-full">
      {showIcon && (
        <div
          className={cn(
            "absolute flex items-center",
            iconPosition === "left" && "px-3",
            iconPosition === "right" && "px-3 right-0",
            labelStyle === "disabled" && "cursor-not-allowed top-2.5",
            labelStyle === "default" && "top-5",
            labelStyle === "inline" && "top-9.5"
          )}
        >
          {icon || <Info className="text-form-input-text size-4" />}
        </div>
      )}
      {labelStyle === "inline" && <span className={labelClasses}>{label}</span>}
      <Input className={inputClasses} placeholder={placeholder} {...props} />
      {labelStyle === "default" && (
        <span
          className={cn(
            "absolute left-3 top-1 text-xs text-form-input-text font pointer-events-none",
            enableFocus && "peer-focus:text-form-focus-border",
            showIcon && iconPosition === "left" && "!ps-6",
            error && "text-form-error-border",
            validated && "text-form-validated-border",
            props.disabled && "text-form-disabled-text pointer-events-none"
          )}
        >
          {label}
        </span>
      )}
      {(errorMessage || helperText) && (
        <div className="flex flex-col gap-1 mt-1">
          {errorMessage && (
            <p className="text-xs text-form-error-border pl-2">
              {errorMessage}
            </p>
          )}
          {helperText && (
            <p className="text-xs text-form-validated-border pl-2">
              {helperText}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default FormInput;
