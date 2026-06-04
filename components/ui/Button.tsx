import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" && "px-3 py-1.5 text-xs",
        size === "md" && "px-4 py-2 text-sm",
        size === "lg" && "px-6 py-3 text-base",
        variant === "primary" &&
          "bg-brand text-white hover:bg-brand-dark dark:text-white",
        variant === "outline" &&
          "border border-black/10 bg-transparent text-[#1a1a1a] hover:bg-black/5 dark:border-white/10 dark:text-gray-100 dark:hover:bg-white/5",
        variant === "ghost" &&
          "bg-transparent text-[#6b6b6b] hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/5",
        variant === "danger" &&
          "bg-danger text-white hover:bg-danger/90",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
