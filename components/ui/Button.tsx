import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
}

export default function Button({
  children,
  className = "",
}: ButtonProps) {
  return (
    <button
      className={`
      rounded-xl
      bg-purple-700
      px-6
      py-3
      text-white
      font-semibold
      transition
      hover:bg-purple-800
      hover:scale-105
      duration-300
      ${className}
      `}
    >
      {children}
    </button>
  );
}