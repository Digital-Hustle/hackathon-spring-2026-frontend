import { LogOut } from "lucide-react";

import { Button } from "@/shared/ui/Button/Button";
import { useLogout } from "../model/useLogout";

interface LogoutButtonProps {
  className?: string;
}

export function LogoutButton({ className }: LogoutButtonProps) {
  const handleLogout = useLogout();

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      className={className}
      onClick={handleLogout}
    >
      <LogOut className="h-4 w-4" />
    </Button>
  );
}
