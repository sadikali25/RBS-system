import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
  error?: string;
}

export function FormField({
  label,
  required,
  children,
  className,
  error,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="text-sm font-medium text-[#1a1a1a] dark:text-gray-100">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      {children}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}

export const inputClassName =
  "w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-[#1a1a1a] outline-none transition-colors focus:border-brand dark:border-white/10 dark:bg-[#1a1a1a] dark:text-gray-100";

export const selectClassName = inputClassName;

export const textareaClassName = cn(inputClassName, "min-h-[80px] resize-y");
