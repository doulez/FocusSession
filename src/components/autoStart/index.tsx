import React from "react";

type AutoStartProps = {
  isActive: boolean;
  onChange: () => void;
  children: string;
};

export const AutoStart: React.FC<AutoStartProps> = ({
  isActive,
  onChange,
  children,
}) => {
  return (
    <div className="flex justify-between items-center mt-6 bg-white border border-black/10 h-15.5 px-3 py-5.75 rounded-xl">
      <p className="text-sm font-medium leading-5 text-[#0A0A0A]">{children}</p>
      <label className="flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={isActive}
          onChange={onChange}
          className="hidden"
        />
        <div
          className={`
            w-12 h-6 rounded-full transition-colors duration-300 
            ${isActive ? "bg-black" : "bg-gray-300"}
        `}
        >
          <div
            className={`
            w-5 h-5 rounded-full bg-white transition-transform duration-300 mt-0.5 
            ${isActive ? "translate-x-6" : "translate-x-0.5"}
        `}
          />
        </div>
      </label>
    </div>
  );
};
