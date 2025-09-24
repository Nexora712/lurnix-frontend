"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

interface PricingCardProps {
  type: "individual" | "bundle" | "enterprise" | "workshop"
  title: string
  subtitle?: string
  price: string
  originalPrice?: string
  billingPeriod?: string
  description: string
  features: string[]
  limitations?: string[]
  buttonText: string
  buttonVariant?: "primary" | "secondary" | "accent"
  isPopular?: boolean
  isBestValue?: boolean
  discount?: string
  className?: string
  onSelect?: () => void
}

const PricingCard: React.FC<PricingCardProps> = ({
  type,
  title,
  subtitle,
  price,
  originalPrice,
  billingPeriod = "lifetime access",
  description,
  features,
  limitations = [],
  buttonText,
  buttonVariant = "primary",
  isPopular = false,
  isBestValue = false,
  discount,
  className = "",
  onSelect
}) => {
  const handleSelect = () => {
    if (onSelect) {
      onSelect()
    } else {
      console.log(`Selected plan: ${title}`)
    }
  }

  const getCardStyle = () => {
    if (isPopular) {
      return "border-[#00D4AA] bg-gradient-to-br from-[#161616] to-[#0A0A0A] relative overflow-hidden"
    }
    if (isBestValue) {
      return "border-[#FF6B35] bg-gradient-to-br from-[#161616] to-[#0A0A0A] relative overflow-hidden"
    }
    return "border-[#2A2A2A] bg-[#161616] hover:border-[#404040]"
  }

  const getButtonVariant = () => {
    if (isPopular) return "primary"
    if (isBestValue) return "accent"
    return buttonVariant
  }

  const getPriceColor = () => {
    if (type === "enterprise") return "text-[#3B82F6]"
    if (type === "workshop") return "text-[#FF6B35]"
    return "text-[#00D4AA]"
  }

  const getTypeIcon = () => {
    switch (type) {
      case "individual":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        )
      case "bundle":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        )
      case "enterprise":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        )
      case "workshop":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div 
      className={`rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 group ${getCardStyle()} ${className}`}
    >
      {/* Popular/Best Value Badge */}
      {(isPopular || isBestValue) && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className={`px-6 py-2 rounded-full text-sm font-bold ${
            isPopular 
              ? "bg-[#00D4AA] text-black" 
              : "bg-[#FF6B35] text-white"
          }`}>
            {isPopular ? "MOST POPULAR" : "BEST VALUE"}
          </div>
        </div>
      )}

      {/* Glowing Effect for Popular/Best Value */}
      {(isPopular || isBestValue) && (
        <div className={`absolute inset-0 rounded-2xl opacity-20 blur-xl ${
          isPopular ? "bg-[#00D4AA]" : "bg-[#FF6B35]"
        }`}></div>
      )}

      {/* Card Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center ${
            isPopular ? "bg-[#00D4AA] text-black" : 
            isBestValue ? "bg-[#FF6B35] text-white" :
            "bg-[#0A0A0A] text-[#00D4AA]"
          }`}>
            {getTypeIcon()}
          </div>
          
          <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">{title}</h3>
          {subtitle && (
            <p className="text-[#B8B8B8] text-sm">{subtitle}</p>
          )}
        </div>

        {/* Pricing */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className={`text-4xl font-bold ${getPriceColor()}`}>
              {price === "Custom" ? price : `₹${price}`}
            </span>
            {originalPrice && (
              <span className="text-xl text-[#8A8A8A] line-through">
                ₹{originalPrice}
              </span>
            )}
          </div>
          
          {discount && (
            <div className="mb-3">
              <span className="px-3 py-1 bg-[#FF6B35] text-white text-sm font-bold rounded-full">
                SAVE {discount}
              </span>
            </div>
          )}
          
          <p className="text-[#8A8A8A] text-sm">
            {billingPeriod}
          </p>
        </div>

        {/* Description */}
        <p className="text-[#B8B8B8] text-center mb-8 leading-relaxed">
          {description}
        </p>

        {/* Features */}
        <div className="mb-8">
          <ul className="space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5">
                  <svg className="w-5 h-5 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-[#F5F5F5] text-sm leading-relaxed">{feature}</span>
              </li>
            ))}
            
            {limitations.map((limitation, index) => (
              <li key={`limit-${index}`} className="flex items-start gap-3 opacity-50">
                <div className="mt-0.5">
                  <svg className="w-5 h-5 text-[#8A8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <span className="text-[#8A8A8A] text-sm leading-relaxed">{limitation}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <Button 
          variant={getButtonVariant()}
          size="lg" 
          className="w-full group-hover:scale-105 transition-transform duration-200"
          onClick={handleSelect}
        >
          {buttonText}
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Button>

        {/* Additional Info */}
        <div className="mt-6 space-y-2">
          {type !== "enterprise" && (
            <div className="flex items-center justify-center gap-2 text-xs text-[#8A8A8A]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>30-day money-back guarantee</span>
            </div>
          )}
          
          {type === "bundle" && (
            <div className="flex items-center justify-center gap-2 text-xs text-[#8A8A8A]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Instant access to all courses</span>
            </div>
          )}
          
          {type === "enterprise" && (
            <div className="flex items-center justify-center gap-2 text-xs text-[#8A8A8A]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Free consultation call included</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PricingCard
