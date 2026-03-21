import { type LucideIcon } from "lucide-react";

import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { Button } from "@/shared/ui/Button/Button";
import { Card } from "@/shared/ui/Card/Card";
import { CenteredLayout } from "@/shared/ui/CenteredLayout/CenteredLayout";

interface StatusPageAction {
  label: string;
  to?: string;
  onClick?: () => void;
}

interface StatusPageProps {
  className?: string;
  code?: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  action?: StatusPageAction;
}

export const StatusPage = ({
  className,
  code,
  title,
  description,
  Icon,
  action,
}: StatusPageProps) => {
  return (
    <CenteredLayout className={className}>
      <Card className="w-full max-w-md p-6 sm:p-8">
        <div className="bg-muted mb-5 flex h-14 w-14 items-center justify-center rounded-2xl">
          <Icon className="text-muted-foreground size-7" />
        </div>

        <div className="space-y-2">
          {code && <p className="text-muted-foreground text-sm font-medium">{code}</p>}

          <h1 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>

          <p className="text-muted-foreground text-sm leading-6 sm:text-base">
            {description}
          </p>
        </div>

        {action && (
          <div className="mt-6">
            {action.to ? (
              <AppLink
                to={action.to}
                variant="button"
                size="lg"
                className="w-full"
              >
                {action.label}
              </AppLink>
            ) : (
              <Button
                size="lg"
                className="w-full"
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            )}
          </div>
        )}
      </Card>
    </CenteredLayout>
  );
};
