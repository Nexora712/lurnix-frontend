import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

const inputVariants = cva(
  // Base styles with premium design system
  "flex h-11 w-full rounded-lg border bg-[#161616] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 placeholder:text-[#8A8A8A] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-[#2A2A2A] focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20 focus-visible:shadow-lg focus-visible:shadow-[#00D4AA]/10",
        error: "border-[#FF6B35] focus-visible:border-[#FF6B35] focus-visible:ring-2 focus-visible:ring-[#FF6B35]/20 focus-visible:shadow-lg focus-visible:shadow-[#FF6B35]/10",
        success: "border-[#00D4AA] focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20 focus-visible:shadow-lg focus-visible:shadow-[#00D4AA]/10",
      },
      inputSize: {
        sm: "h-9 px-3 text-xs",
        default: "h-11 px-4 text-sm",
        lg: "h-12 px-5 text-base",
        xl: "h-14 px-6 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  }
)

// Separate the HTML input props from our custom variant props
interface BaseInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  success?: string
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
}

// Combine with our custom variant props
export interface InputProps extends BaseInputProps, VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", variant, inputSize, label, error, success, icon, iconPosition = "left", ...props }, ref) => {
    const hasError = error || variant === "error"
    const hasSuccess = success || variant === "success"
    const actualVariant = hasError ? "error" : hasSuccess ? "success" : variant
    
    return (
      <div className="w-full space-y-2">
        {/* Label */}
        {label && (
          <label className="text-sm font-medium text-[#F5F5F5] block">
            {label}
            {props.required && <span className="text-[#FF6B35] ml-1">*</span>}
          </label>
        )}
        
        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {icon && iconPosition === "left" && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8A8A] pointer-events-none">
              {icon}
            </div>
          )}
          
          {/* Input Field */}
          <input
            className={inputVariants({ 
              variant: actualVariant, 
              inputSize, 
              className: `${icon ? (iconPosition === "left" ? "pl-10" : "pr-10") : ""} ${className}` 
            })}
            ref={ref}
            {...props}
          />
          
          {/* Right Icon */}
          {icon && iconPosition === "right" && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8A8A] pointer-events-none">
              {icon}
            </div>
          )}
        </div>
        
        {/* Error Message */}
        {error && (
          <p className="text-xs text-[#FF6B35] flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
        
        {/* Success Message */}
        {success && (
          <p className="text-xs text-[#00D4AA] flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {success}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input, inputVariants }
