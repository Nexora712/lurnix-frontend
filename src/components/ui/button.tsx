import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

const buttonVariants = cva(
  // Base styles with your design system
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4AA] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary: Teal background with black text for maximum contrast
        primary: "bg-[#00D4AA] text-black hover:bg-[#00B89A] hover:-translate-y-0.5 shadow-lg hover:shadow-xl hover:shadow-[#00D4AA]/30",
        
        // Secondary: Transparent with teal border
        secondary: "border border-[#404040] bg-transparent text-[#F5F5F5] hover:bg-[#1A1A1A] hover:border-[#00D4AA]",
        
        // Accent: Orange for special actions
        accent: "bg-[#FF6B35] text-white hover:bg-[#E55A2B] hover:-translate-y-0.5 shadow-lg hover:shadow-xl hover:shadow-[#FF6B35]/30",
        
        // Ghost: Subtle hover effect
        ghost: "text-[#B8B8B8] hover:bg-[#1A1A1A] hover:text-[#F5F5F5]",
        
        // Link: Text-only with underline
        link: "text-[#00D4AA] underline-offset-4 hover:underline font-normal",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        default: "h-11 px-6 py-2",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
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
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
