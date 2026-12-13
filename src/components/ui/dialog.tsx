"use client";
import { Dialog as D } from "radix-ui";
import { cn } from "@/lib/utils";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;

export function DialogContent({ className, children, ...props }: React.ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Overlay className="dialog-overlay" />
      <D.Content className={cn("dialog-content", className)} {...props}>
        {children}
        <D.Close className="dialog-close btn btn-ghost btn-icon" aria-label="Close">✕</D.Close>
      </D.Content>
    </D.Portal>
  );
}
