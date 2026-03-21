import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { Link, type LinkProps } from "react-router-dom";
import { cn } from "@/shared/lib/utils";

const appLinkVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "text-sm font-medium text-primary underline-offset-4 hover:text-primary-hover hover:underline",

        muted:
          "text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",

        ghost:
          "text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground",

        button:
          "text-sm font-medium bg-primary text-primary-foreground hover:bg-primary-hover",

        "button-outline":
          "text-sm font-medium border border-border bg-background hover:bg-accent hover:text-accent-foreground",
      },

      size: {
        default: "",
        xs: "h-6 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3",
        md: "h-9 px-4",
        lg: "h-10 px-6",
        icon: "size-9 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type AppLinkProps = LinkProps &
  VariantProps<typeof appLinkVariants> & {
    className?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    children?: React.ReactNode;
  };

function AppLink(props: AppLinkProps) {
  const {
    to,
    className,
    children,
    variant = "default",
    size = "md",
    leftIcon,
    rightIcon,
    ...otherProps
  } = props;

  const isTextLink = variant === "default" || variant === "muted";
  const hasOnlyTextContent = leftIcon || rightIcon;

  return (
    <Link
      to={to}
      data-slot="link"
      data-variant={variant ?? undefined}
      data-size={size ?? undefined}
      className={cn(
        appLinkVariants({
          variant,
          size: isTextLink ? undefined : size,
        }),
        isTextLink && "h-auto px-0",
        className,
      )}
      {...otherProps}
    >
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      {hasOnlyTextContent ? <span className="inline-flex">{children}</span> : children}
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </Link>
  );
}

export { AppLink };
