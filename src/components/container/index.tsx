import React from "react";
import { Navigation } from "../navigation";

interface ContainerProps {
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({ children }) => {
  return (
    <div className="relative bg-[#F9FAFB] px-27 pt-8 min-h-screen">
      <h1 className="text-base text-[#0A0A0A] text-center">Фокус-сессии</h1>
      <div className="mt-8">
        <Navigation />
      </div>
      {children}
    </div>
  );
};
