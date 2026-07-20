import React from "react";

type StatisticsItemProps = {
  children: number;
  textInfo: string;
};

export const StatisticsItem: React.FC<StatisticsItemProps> = ({
  children,
  textInfo,
}) => {
  return (
    <li className="flex flex-col items-center gap-1 w-full h-23.5 p-4 bg-white border border-black/10 rounded-xl">
      <span className="text-[30px] leading-9 text-[#0A0A0A] font-medium">
        {children}
      </span>
      <p className="text-sm leading-5 text-[#4A5565]">{textInfo}</p>
    </li>
  );
};
