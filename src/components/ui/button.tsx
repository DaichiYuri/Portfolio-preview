import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui Button, restyled as painted seals rather than flat pills.
export const buttonVariants = cva("btn", {
  variants: {
    variant: { primary: "btn-primary", ghost: "btn-ghost", quiet: "btn-quiet" },
    size: { md: "", sm: "btn-sm", icon: "btn-icon" },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

type Props = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: Props) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
