import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#FF5F00] text-white hover:bg-[#E05500] shadow-sm",
        secondary: "bg-[#FF8C00] text-white hover:bg-[#E07A00]",
        accent: "bg-[#FFC300] text-[#1a1a1a] hover:bg-[#FFD400] font-bold",
        outline: "border-2 border-[#FF5F00] text-[#FF5F00] hover:bg-[#FF5F00]/10",
        ghost: "hover:bg-[#FF5F00]/10 hover:text-[#FF5F00]",
        link: "text-[#FF5F00] underline-offset-4 hover:underline",
        destructive: "bg-red-500 text-white hover:bg-red-600",
        whatsapp: "bg-[#25D366] text-white hover:bg-[#1DA855] shadow-sm",
        dark: "bg-[#1a1a1a] text-white hover:bg-[#333]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        xl: "h-14 rounded-xl px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
