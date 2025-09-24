"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface WorkshopCardProps {
  id: string
  title: string
  description: string
  price: string
  originalPrice?: string
  duration: string
  date: string
  time: string
  level: "Beginner" | "Intermediate" | "Advanced"
  instructor: string
  maxAttendees: number
  currentAttendees: number
  technologies?: string[]
  highlights?: string[]
  imageSrc?: string
  isLive: boolean
  location: "Online" | "Delhi" | "Hybrid"
  type: "bootcamp" | "corporate" | "certification" | "industry"
  isPopular?: boolean
  className?: string
  onRegister?: () => void
}

const WorkshopCard: React.FC<WorkshopCardProps> = ({
  id,
  title,
  description,
  price,
  originalPrice,
  duration,
  date,
  time,
  level,
  instructor,
  maxAttendees,
  currentAttendees,
  technologies = [],
  highlights = [],
  imageSrc,
  isLive,
  location,
  type,
  isPopular = false,
  className = "",
  onRegister
}) => {
  const [isHovered, setIsHovered] = React.useState(false)

  const levelColors = {
    Beginner: "bg-[#00D4AA] text-black",
    Intermediate: "bg-[#FF6B35] text-white",
    Advanced: "bg-[#3B82F6] text-white"
  }

  const typeIcons = {
    bootcamp: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    corporate: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    certification: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    industry: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  }

  const locationIcons = {
    Online: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
      </svg>
    ),
    Delhi: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    Hybrid: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }

  const spotsLeft = maxAttendees - currentAttendees
  const isAlmostFull = spotsLeft <= 5
  const isFull = spotsLeft <= 0

  const handleRegisterClick = () => {
    if (onRegister) {
      onRegister()
    } else {
      console.log(`Registering for workshop: ${title}`)
    }
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div 
      className={`bg-[#161616] border border-[#2A2A2A] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#FF6B35] group relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FF6B35] text-white">
            POPULAR
          </span>
        </div>
      )}

      {/* Live Indicator */}
      {isLive && (
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#00D4AA] text-black rounded-full text-xs font-bold">
            <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
            LIVE
          </div>
        </div>
      )}

      {/* Workshop Image */}
      <div className="relative h-48 bg-gradient-to-br from-[#222222] to-[#1A1A1A] overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-[#FF6B35]/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#FF6B35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs text-[#8A8A8A] font-medium">WORKSHOP</p>
            </div>
          </div>
        )}
        
        {/* Level Badge */}
        <div className="absolute bottom-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${levelColors[level]}`}>
            {level}
          </span>
        </div>

        {/* Type Badge */}
        <div className="absolute bottom-4 left-4">
          <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-lg text-[#F5F5F5] text-xs">
            {typeIcons[type]}
            <span className="capitalize">{type}</span>
          </div>
        </div>

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-[#0A0A0A]/90 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="text-center text-white p-4">
            <svg className="w-12 h-12 mx-auto mb-3 text-[#FF6B35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <p className="text-sm font-medium">Preview Workshop</p>
          </div>
        </div>
      </div>

      {/* Workshop Content */}
      <div className="p-6">
        {/* Date & Time */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-[#FF6B35]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-medium">{formatDate(date)}</span>
          </div>
          
          <div className="flex items-center gap-1 text-[#B8B8B8]">
            {locationIcons[location]}
            <span className="text-xs">{location}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-[#F5F5F5] mb-3 group-hover:text-[#FF6B35] transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[#B8B8B8] text-sm mb-4 line-clamp-3 leading-relaxed">
          {description}
        </p>

        {/* Instructor */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-[#FF6B35] rounded-full flex items-center justify-center text-white text-xs font-bold">
            {instructor.charAt(0)}
          </div>
          <span className="text-sm text-[#B8B8B8]">by {instructor}</span>
        </div>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.slice(0, 3).map((tech, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-[#0A0A0A] border border-[#2A2A2A] rounded-md text-xs text-[#B8B8B8]"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="px-2 py-1 text-xs text-[#8A8A8A]">
                +{technologies.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <div className="mb-4">
            <ul className="space-y-1">
              {highlights.slice(0, 2).map((highlight, index) => (
                <li key={index} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                  <svg className="w-3 h-3 text-[#FF6B35] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Workshop Meta Info */}
        <div className="flex items-center justify-between text-sm mb-6 pt-4 border-t border-[#2A2A2A]">
          <div className="flex items-center gap-2 text-[#B8B8B8]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{duration}</span>
          </div>
          
          <div className="flex items-center gap-2 text-[#B8B8B8]">
            <span>{time}</span>
          </div>
        </div>

        {/* Attendance Info */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#B8B8B8]">
              {currentAttendees}/{maxAttendees} seats filled
            </span>
            <span className={`text-sm font-medium ${
              isFull ? 'text-[#FF6B35]' : isAlmostFull ? 'text-[#FF6B35]' : 'text-[#00D4AA]'
            }`}>
              {isFull ? 'Full' : `${spotsLeft} spots left`}
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-[#0A0A0A] rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                isFull ? 'bg-[#FF6B35]' : isAlmostFull ? 'bg-[#FF6B35]' : 'bg-[#00D4AA]'
              }`}
              style={{ width: `${(currentAttendees / maxAttendees) * 100}%` }}
            />
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-[#FF6B35]">
              ₹{price}
            </span>
            {originalPrice && (
              <span className="text-lg text-[#8A8A8A] line-through">
                ₹{originalPrice}
              </span>
            )}
            {originalPrice && (
              <span className="px-2 py-1 bg-[#00D4AA] text-black text-xs font-bold rounded">
                SAVE ₹{(parseInt(originalPrice) - parseInt(price)).toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <Button 
              variant="accent"
              className="flex-1" 
              onClick={handleRegisterClick}
              disabled={isFull}
            >
              {isFull ? 'Workshop Full' : 'Register Now'}
            </Button>
            
            <Button variant="secondary" size="default" asChild className="px-4">
              <Link href={`/workshops/${id}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </Link>
            </Button>
          </div>

          {/* Additional Info */}
          <div className="flex items-center justify-between text-xs text-[#8A8A8A] pt-2">
            <span>📋 Materials included</span>
            <span>🏆 Certificate provided</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkshopCard
