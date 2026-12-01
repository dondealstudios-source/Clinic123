"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = ComponentPropsWithoutRef<"button"> & { pendingText?: string };

export function SubmitButton({ children, className, disabled, pendingText = "Saving…", ...props }: Props) {
  const { pending } = useFormStatus();

  return (
    <button {...props} type="submit" disabled={disabled || pending} aria-busy={pending} className={cn(className, "disabled:opacity-60")}>
      <span aria-live="polite" className={pending ? "inline-flex items-center gap-2" : "contents"}>
        {pending ? <><Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden />{pendingText}</> : children}
      </span>
    </button>
  );
}
