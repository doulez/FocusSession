import React from "react";

type ButtonProps = {
  style?: string;
  children: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export const Button: React.FC<ButtonProps> = ({
  style,
  children,
  onClick,
}) => {
  return (
    <button className={style} onClick={onClick}>
      {children}
    </button>
  );
};
