import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "outline";

type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary: "bg-green-700 text-white hover:bg-brand-hover",
  secondary: "bg-slate-700 text-white hover:bg-slate-600",
  danger: "bg-red-400 text-white hover:bg-red-700",
  outline: "border border-line text-foreground hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`
            m-1
            inline-flex items-center justify-center
            rounded-lg font-semibold transition
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-brand
            disabled:opacity-50
            ${variants[variant]}
            ${sizes[size]}
            ${className}
            `}
    >
        {children}
    </button>
  );
}
