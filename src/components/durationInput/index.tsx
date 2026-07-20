import type React from "react";

type InputProps = {
  duration: number;
  id: string;
  width: "w-full" | "w-1/5";
  onChange: (value: number) => void;
};

export const DurationInput: React.FC<InputProps> = ({
  duration,
  id,
  width,
  onChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (value >= 0 && !isNaN(value)) {
      onChange(value);
    }
  };
  return (
    <input
      id={id}
      type="number"
      value={duration || ""}
      className={`rounded-lg bg-[#F3F3F5] border-none outline-none ${width} px-3 py-2 text-[#0A0A0A] placeholder:text-[#0A0A0A]`}
      onChange={handleChange}
    />
  );
};
