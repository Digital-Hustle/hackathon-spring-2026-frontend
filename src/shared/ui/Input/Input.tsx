import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/shared/lib/utils";

const inputShellVariants = cva(
  "group flex w-full items-center gap-3 rounded-2xl border bg-transparent transition-colors",
  {
    variants: {
      size: {
        sm: "min-h-9 px-3",
        default: "min-h-11 px-4",
        lg: "min-h-12 px-4",
      },
      invalid: {
        false: "border-input bg-transparent focus-within:border-ring",
        true: "border-destructive focus-within:border-destructive",
      },
      errorFill: {
        false: "",
        true: "bg-destructive/10",
      },
    },
    defaultVariants: {
      size: "default",
      invalid: false,
      errorFill: false,
    },
  },
);

const inputElementVariants = cva(
  [
    "w-full min-w-0 bg-transparent text-m text-foreground outline-none",
    "placeholder:text-xs placeholder:text-muted-foreground",
    "disabled:cursor-not-allowed",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "selection:bg-primary selection:text-primary-foreground",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-9 text-sm",
        default: "h-11 text-sm",
        lg: "h-12 text-base md:text-sm",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

type InputProps = Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputShellVariants> & {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    inputClassName?: string;
    shellClassName?: string;
    messageClassName?: string;
  };

const Input = React.forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    className,
    shellClassName,
    inputClassName,
    messageClassName,
    label,
    error,
    hint,
    leftIcon,
    rightIcon,
    id,
    size = "default",
    disabled,
    onFocus,
    onBlur,
    ...inputProps
  } = props;

  const [isFocused, setIsFocused] = React.useState(false);

  const hasError = Boolean(error);
  const showErrorFill = hasError && !isFocused;

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const message = error ?? hint;
  const hasMessage = Boolean(message);
  const describedBy = id && hasMessage ? `${id}-message` : undefined;

  return (
    <div className={cn("w-full", className)}>
      {label ? (
        <label
          htmlFor={id}
          className="text-foreground mb-2 block text-sm font-medium"
        >
          {label}
        </label>
      ) : null}

      <div
        data-slot="input-shell"
        data-invalid={hasError ? "" : undefined}
        data-focused={isFocused ? "" : undefined}
        className={cn(
          inputShellVariants({
            size,
            invalid: hasError,
            errorFill: showErrorFill,
          }),
          shellClassName,
        )}
      >
        {leftIcon ? (
          <span className="text-muted-foreground shrink-0">{leftIcon}</span>
        ) : null}

        <input
          ref={ref}
          id={id}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          data-slot="input"
          className={cn(
            inputElementVariants({
              size,
            }),
            inputClassName,
          )}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...inputProps}
        />

        {rightIcon ? (
          <span className="text-muted-foreground shrink-0">{rightIcon}</span>
        ) : null}
      </div>

      <div
        className={cn(
          "grid transition-all duration-200 ease-out",
          hasMessage ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          {hasMessage ? (
            <p
              id={describedBy}
              aria-live={error ? "polite" : undefined}
              className={cn(
                "text-sm",
                error ? "text-destructive" : "text-muted-foreground",
                messageClassName,
              )}
            >
              {message}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
});

Input.displayName = "Input";

export { Input };
