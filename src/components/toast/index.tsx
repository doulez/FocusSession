import type React from "react";

type ToastProps = {
  message:string;
}

export const Toast:React.FC<ToastProps> = ({ message = 'Задача создана!' }) => {
  return (
    <div className="flex items-center gap-2.5 bg-white w-87.5 h-13.25 rounded-lg border border-black/10 
      px-3.5 py-4.25 shadow-lg ml-auto mt-auto">
      <i className="fa-solid fa-check text-[10px] text-white bg-black rounded-full p-1.25"></i>
      <p className="text-sm leading-5 text-[#0A0A0A] font-medium">{message}</p>
    </div>
  )
}