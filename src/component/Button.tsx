import React from "react";
import type { ReactNode } from "react";

interface ButtonProps {
  label: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "empty";
  disabled?: boolean;
  className?: string;
  contentEditable?: boolean; // optional if you want editable text
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  contentEditable = false,
}) => {
  const baseStyles =
    "font-semibold px-4 py-2 rounded-full active:opacity-80";
  const variants = {
    colors:{
      primary: "bg-[#E4CB0A] text-black text-sm cursor-pointer hover:opacity-90",
      secondary: "bg-none text-white hover:bg-gray-900 hover:opacity-90 cursor-pointer text-sm",
      outline: "border border-gray-400 text-gray-700 hover:bg-gray-100",
      empty:""
    },
    size:{
      size: {
      small: 'py-0 px-2 text-xs',
      medium: 'py-1 px-3 text-sm',
      large: 'py-1.5 px-3 text-md'
    },
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type="button"
      contentEditable={contentEditable}
      className={`${baseStyles} ${variants.colors[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;