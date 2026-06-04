import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      className={cn(
        "rounded-card border-[0.5px] border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#1a1a1a]",
        onClick && "cursor-pointer transition-colors hover:bg-[#FAECE7]/50 dark:hover:bg-brand-light/10",
        className
      )}
    >
      {children}
    </div>
  );
}
