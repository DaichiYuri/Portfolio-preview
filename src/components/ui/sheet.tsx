"use client";
import { Dialog as D } from "radix-ui";
import { cn } from "@/lib/utils";

// shadcn/ui Sheet: a Dialog that slides in from the side (mobile navigation).
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;
export const SheetTitle = D.Title;

export function SheetContent({ className, children, ...props }: React.ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Overlay className="dialog-overlay" />
      <D.Content className={cn("sheet-content", className)} data-phase="morning" {...props}>
        {children}
        <D.Close className="dialog-close btn btn-ghost btn-icon" aria-label="Close menu">✕</D.Close>
      </D.Content>
    </D.Portal>
  );
}
