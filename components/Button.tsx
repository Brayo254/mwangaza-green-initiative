"use client";

import { motion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold rounded-lg transition-all duration-200 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-opacity-90 active:scale-[0.98]",
    secondary:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white active:scale-[0.98]",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
      <FiArrowRight className="w-5 h-5" />
    </motion.button>
  );
}