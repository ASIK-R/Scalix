import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-button hover:shadow-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 font-semibold",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-button hover:shadow-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300",
        outline:
          "border-2 border-primary/20 bg-transparent text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-sm hover:shadow-button hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-hover shadow-sm hover:shadow-card hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300",
        ghost: "hover:bg-primary/10 hover:text-primary transition-all duration-300",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary-hover transition-all duration-300",
        pink: "bg-pink-gradient text-primary-foreground hover:scale-105 hover:-translate-y-1 shadow-button hover:shadow-hover transition-all duration-300 font-semibold before:absolute before:inset-0 before:bg-white/10 before:translate-y-full hover:before:translate-y-0 before:transition-transform before:duration-300",
        success: "bg-success text-success-foreground hover:bg-success/90 shadow-button hover:shadow-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300",
        warning: "bg-warning text-warning-foreground hover:bg-warning/90 shadow-button hover:shadow-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300",
        info: "bg-info text-info-foreground hover:bg-info/90 shadow-button hover:shadow-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
