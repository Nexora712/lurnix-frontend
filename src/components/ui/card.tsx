import * as React from "react"
import Image from "next/image"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-2xl border border-[#2A2A2A] bg-[#161616] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#404040] ${className}`}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`p-6 pb-4 ${className}`} {...props} />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className = "", ...props }, ref) => (
  <h3
    ref={ref}
    className={`font-semibold leading-none tracking-tight text-[#F5F5F5] text-lg ${className}`}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className = "", ...props }, ref) => (
  <p
    ref={ref}
    className={`text-sm text-[#B8B8B8] leading-relaxed ${className}`}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-2 ${className}`} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`flex items-center p-6 pt-2 ${className}`} {...props} />
))
CardFooter.displayName = "CardFooter"

// Course/Workshop Card with Image Placeholder
interface CourseCardProps {
  title: string
  description: string
  price: string
  duration: string
  level: "Beginner" | "Intermediate" | "Advanced"
  type: "course" | "workshop"
  imagePlaceholder?: string
  className?: string
}

const CourseCard = React.forwardRef<HTMLDivElement, CourseCardProps>(
  ({ title, description, price, duration, level, type, imagePlaceholder, className = "", ...props }, ref) => {
    const levelColors = {
      Beginner: "bg-[#00D4AA] text-black",
      Intermediate: "bg-[#FF6B35] text-white", 
      Advanced: "bg-[#3B82F6] text-white"
    }

    return (
      <Card ref={ref} className={`overflow-hidden group ${className}`} {...props}>
        {/* Image Placeholder */}
        <div className="relative h-48 bg-[#222222] overflow-hidden">
          {imagePlaceholder ? (
            <Image
              src={imagePlaceholder}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#222222] to-[#1A1A1A]">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-[#00D4AA]/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <p className="text-xs text-[#8A8A8A] font-medium">{type.toUpperCase()} IMAGE</p>
              </div>
            </div>
          )}
          
          {/* Level Badge */}
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${levelColors[level]}`}>
              {level}
            </span>
          </div>
        </div>

        <CardHeader>
          <CardTitle className="group-hover:text-[#00D4AA] transition-colors">
            {title}
          </CardTitle>
          <CardDescription className="mt-2 line-clamp-2">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#B8B8B8] flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {duration}
            </span>
            <span className="text-[#00D4AA] font-semibold text-lg">
              ₹{price}
            </span>
          </div>
        </CardContent>

        <CardFooter>
          <button className="w-full bg-[#00D4AA] text-black font-medium py-2.5 rounded-lg hover:bg-[#00B89A] transition-colors">
            {type === 'course' ? 'Enroll Now' : 'Book Workshop'}
          </button>
        </CardFooter>
      </Card>
    )
  }
)
CourseCard.displayName = "CourseCard"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, CourseCard }
