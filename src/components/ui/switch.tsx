"use client";
import { Switch as S } from "radix-ui";
import { cn } from "@/lib/utils";

export function Switch({ className, ...props }: React.ComponentProps<typeof S.Root>) {
  return (
    <S.Root className={cn("switch", className)} {...props}>
      <S.Thumb className="switch-thumb" />
    </S.Root>
  );
}
