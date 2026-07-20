import type React from "react";

interface FilterButtonProps {
  children: React.ReactNode;
  active: boolean;
  handleClick: () => void;
}

export const FilterButton: React.FC<FilterButtonProps> = ({
  children,
  active,
  handleClick,
}) => {
  return (
    <button
      className={`px-3 py-1.25 rounded-lg border-none text-sm ${
        active ? "bg-[#0A0A0A] text-white" : "bg-white text-[#0A0A0A]"
      }
      `}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};
