import * as React from "react";
import { cn } from "@/lib/cn";
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, type, ...props }, ref) => <input type={type} className={cn("focus-ring flex h-12 w-full rounded-lg border bg-white px-4 text-sm text-vet-deepTeal placeholder:text-vet-muted", className)} ref={ref} {...props} />); Input.displayName = "Input";
