"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface CourseCardProps {
  id?: string
  title: string
  description: string
  price: string
  originalPrice?: string
  duration: string
  level: "Beginner" | "Intermediate" | "Advanced"
  rating?: number
  studentsCount?: number
  instructor?: string
  technologies?: string[]
  highlights?: string[]
  imageSrc?: string
  isPopular?: boolean
  isBestseller?: boolean
  className?: string
  onEnroll?: () => void
}

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  description,
  price,
  originalPrice,
  duration,
  level,
  rating = 4.8,
  studentsCount,
  instructor,
  technologies = [],
  highlights = [],
  imageSrc,
  isPopular = false,
  isBestseller = false,
  className = "",
  onEnroll
}) => {
  const [isHovered, setIsHovered] = React.useState(false)

  const levelColors = {
    Beginner: "bg-[#00D4AA] text-black",
    Intermediate: "bg-[#FF6B35] text-white", 
    Advanced: "bg-[#3B82F6] text-white"
  }

  const handleEnrollClick = () => {
    if (onEnroll) {
      onEnroll()
    } else {
      // Default enrollment logic
      console.log(`Enrolling in course: ${title}`)
    }
  }

  return (
    <div 
      className={`bg-[#161616] border border-[#2A2A2A] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#00D4AA] group relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Popular/Bestseller Badge */}
      {(isPopular || isBestseller) && (
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            isBestseller 
              ? "bg-[#FF6B35] text-white" 
              : "bg-[#00D4AA] text-black"
          }`}>
            {isBestseller ? "BESTSELLER" : "POPULAR"}
          </span>
        </div>
      )}

      {/* Course Image */}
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
              <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-[#00D4AA]/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p className="text-xs text-[#8A8A8A] font-medium">AI COURSE</p>
            </div>
          </div>
        )}
        
        {/* Level Badge */}
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${levelColors[level]}`}>
            {level}
          </span>
        </div>

        {/* Hover Overlay with Quick Info */}
        <div className={`absolute inset-0 bg-[#0A0A0A]/90 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="text-center text-white p-4">
            <svg className="w-12 h-12 mx-auto mb-3 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-medium">Preview Course</p>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Rating & Students */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-[#FF6B35]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-sm font-medium text-[#F5F5F5]">{rating}</span>
          </div>
          {studentsCount && (
            <div className="text-xs text-[#8A8A8A]">
              ({studentsCount.toLocaleString()} students)
            </div>
          )}
        </div>

        {/* Course Title */}
        <h3 className="text-xl font-semibold text-[#F5F5F5] mb-3 group-hover:text-[#00D4AA] transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Course Description */}
        <p className="text-[#B8B8B8] text-sm mb-4 line-clamp-3 leading-relaxed">
          {description}
        </p>

        {/* Instructor */}
        {instructor && (
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#00D4AA] rounded-full flex items-center justify-center text-black text-xs font-bold">
              {instructor.charAt(0)}
            </div>
            <span className="text-sm text-[#B8B8B8]">by {instructor}</span>
          </div>
        )}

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

        {/* Course Highlights */}
        {highlights.length > 0 && (
          <div className="mb-4">
            <ul className="space-y-1">
              {highlights.slice(0, 3).map((highlight, index) => (
                <li key={index} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                  <svg className="w-3 h-3 text-[#00D4AA] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Course Meta Info */}
        <div className="flex items-center justify-between text-sm mb-6 pt-4 border-t border-[#2A2A2A]">
          <div className="flex items-center gap-2 text-[#B8B8B8]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{duration}</span>
          </div>
          
          <div className="flex items-center gap-2 text-[#B8B8B8]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span>Lifetime Access</span>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-[#00D4AA]">
              ₹{price}
            </span>
            {originalPrice && (
              <span className="text-lg text-[#8A8A8A] line-through">
                ₹{originalPrice}
              </span>
            )}
            {originalPrice && (
              <span className="px-2 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded">
                SAVE ₹{(parseInt(originalPrice) - parseInt(price)).toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <Button 
              className="flex-1" 
              onClick={handleEnrollClick}
            >
              Enroll Now
            </Button>
            
            {id && (
              <Button variant="secondary" size="default" asChild className="px-4">
                <Link href={`/courses/${id}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </Link>
              </Button>
            )}
          </div>

          {/* Additional Info */}
          <div className="flex items-center justify-between text-xs text-[#8A8A8A] pt-2">
            <span>💰 30-day money-back guarantee</span>
            <span>🏆 Certificate included</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
