import type React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../button";

type NavigationButtonProps = {
  children: React.ReactNode;
  path: string;
};

export const NavigationButton: React.FC<NavigationButtonProps> = ({
  children,
  path,
}) => {
  const navigate = useNavigate();
  const currentPath = useLocation().pathname;
  return (
    <Button
      style={`flex-1 h-full border-none bg-${path === currentPath ? "white" : "transparent"} rounded-2xl 
        outline-none flex items-center justify-center ${path !== currentPath ? "hover:bg-white/50 transition-colors" : ""}
      `}
      onClick={() => navigate(path)}
    >
      {children}
    </Button>
  );
};
