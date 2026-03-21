import { Loader2Icon } from "lucide-react";

import { cn } from "@/shared/lib/utils.ts";

function Spinner(props: React.ComponentProps<"svg">) {
  const { className, ...otherProps } = props;
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...otherProps}
    />
  );
}

export { Spinner };
