import * as React from "react";
import { cn } from "@/lib/cn";
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => <textarea className={cn("focus-ring min-h-28 w-full resize-y rounded-lg border bg-white px-4 py-3 text-sm text-vet-deepTeal placeholder:text-vet-muted", className)} ref={ref} {...props} />); Textarea.displayName = "Textarea";
