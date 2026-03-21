import { forwardRef } from "react";
import { cn } from "@/shared/lib/utils.ts";

interface HouseProps {
  address?: string;
  floors?: string;
  status?: string;
  flatsPerFloor?: string;
  number?: number;
  className?: string;
  isDeleted?: boolean;
  isActive?: boolean;
}

const House = forwardRef<HTMLDivElement, HouseProps>((props, ref) => {
  const {
    address,
    floors,
    status,
    flatsPerFloor,
    number,
    className,
    isDeleted = false,
    isActive = true,
  } = props;

  const isInactive = isDeleted || !isActive;

  return (
    <div
      ref={ref}
      className={cn(
        "bg-card text-card-foreground w-full rounded-xl border p-4 shadow-sm transition",
        isInactive && "opacity-70 grayscale",
        className,
      )}
    >
      <h3 className="text-foreground mb-3 text-lg font-semibold">Дом {number ?? "—"}</h3>

      <p className="text-muted-foreground my-1.5 flex items-start justify-between gap-3 text-sm">
        <span className="text-foreground/80 font-medium">Адрес:</span>
        <span className="min-w-0 text-right break-words">{address ?? "—"}</span>
      </p>

      <p className="text-muted-foreground my-1.5 flex items-start justify-between gap-3 text-sm">
        <span className="text-foreground/80 font-medium">Этажей:</span>
        <span className="min-w-0 text-right break-words">{floors ?? "—"}</span>
      </p>

      <p className="text-muted-foreground my-1.5 flex items-start justify-between gap-3 text-sm">
        <span className="text-foreground/80 font-medium">Статус:</span>
        <span className="min-w-0 text-right break-words">{status ?? "—"}</span>
      </p>

      <p className="text-muted-foreground my-1.5 flex items-start justify-between gap-3 text-sm">
        <span className="text-foreground/80 font-medium">Квартир на этаже:</span>
        <span className="min-w-0 text-right break-words">{flatsPerFloor ?? "—"}</span>
      </p>

      <p className="text-muted-foreground my-1.5 flex items-start justify-between gap-3 text-sm">
        <span className="text-foreground/80 font-medium">Состояние:</span>
        <span
          className={cn(
            "min-w-0 text-right font-medium break-words",
            isInactive ? "text-red-500" : "text-green-600",
          )}
        >
          {isInactive ? "Удалён / неактивен" : "Активен"}
        </span>
      </p>
    </div>
  );
});

export default House;
