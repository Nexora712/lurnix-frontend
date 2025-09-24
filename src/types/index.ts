/**
 * Course-related types based on actual component usage
 */
export interface Course {
  id: string
  title: string
  description: string
  price: string
  originalPrice?: string
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  rating: number
  studentsCount: number
  instructor: string
  technologies: string[]
  highlights: string[]
  imageSrc?: string
  isPopular: boolean
  isBestseller: boolean
  category: 'AI/ML' | 'Data Science' | 'Business' | 'Tools'
  slug: string
  createdAt: string
  updatedAt: string
}

/**
 * Workshop-related types
 */
export interface Workshop {
  id: string
  title: string
  description: string
  price: string
  originalPrice?: string
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  date: string
  time: string
  instructor: string
  maxAttendees: number
  currentAttendees: number
  technologies: string[]
  highlights: string[]
  imageSrc?: string
  isLive: boolean
  location: 'Online' | 'Delhi' | 'Hybrid'
  type: 'bootcamp' | 'corporate' | 'certification' | 'industry'
  slug: string
}

/**
 * Pricing plan types based on PricingCard component
 */
export interface PricingPlan {
  id: string
  type: 'individual' | 'bundle' | 'enterprise' | 'workshop'
  title: string
  subtitle?: string
  price: string
  originalPrice?: string
  billingPeriod: string
  description: string
  features: string[]
  limitations?: string[]
  buttonText: string
  buttonVariant: 'primary' | 'secondary' | 'accent'
  isPopular: boolean
  isBestValue: boolean
  discount?: string
  coursesIncluded?: string[]
  workshopsIncluded?: string[]
}

/**
 * User-related types
 */
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'student' | 'instructor' | 'admin'
  enrolledCourses: string[]
  completedCourses: string[]
  registeredWorkshops: string[]
  createdAt: string
  preferences: {
    emailNotifications: boolean
    smsNotifications: boolean
    marketingEmails: boolean
  }
  progress: Record<string, CourseProgress>
}

/**
 * Course progress tracking
 */
export interface CourseProgress {
  courseId: string
  completionPercentage: number
  currentModule: number
  totalModules: number
  lastAccessedAt: string
  certificateEarned: boolean
  timeSpent: number // in minutes
}

/**
 * Testimonial types used in landing page
 */
export interface Testimonial {
  id: string
  name: string
  role: string
  company?: string
  content: string
  rating: number
  image?: string
  courseCompleted?: string
  verifiedPurchase: boolean
  featured: boolean
}

/**
 * Team member types for About page
 */
export interface TeamMember {
  id: string
  name: string
  role: string
  expertise: string
  bio: string
  image?: string
  socialLinks: {
    linkedin?: string
    twitter?: string
    github?: string
  }
  coursesTeaching: string[]
}

/**
 * Newsletter subscription
 */
export interface NewsletterSubscription {
  email: string
  subscribedAt: string
  interests: string[]
  source: 'footer' | 'popup' | 'landing'
  isActive: boolean
}

/**
 * Contact form types
 */
export interface ContactForm {
  name: string
  email: string
  company?: string
  message: string
  inquiryType: 'general' | 'enterprise' | 'partnership' | 'support'
  preferredContactTime?: string
}

/**
 * Navigation item type for Header component
 */
export interface NavigationItem {
  name: string
  href: string
  isExternal?: boolean
  subItems?: NavigationItem[]
}

/**
 * API Response types
 */
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: string
}

/**
 * Search and filter types
 */
export interface SearchFilters {
  query: string
  level: string[]
  category: string[]
  priceRange: {
    min: number
    max: number
  }
  duration: string[]
  rating: number
  sortBy: 'price' | 'rating' | 'popularity' | 'newest' | 'alphabetical'
  sortOrder: 'asc' | 'desc'
}

/**
 * Component state types with proper typing
 */
export interface ComponentState<T = Record<string, unknown>> {
  isLoading: boolean
  error: string | null
  data: T | null
}

/**
 * Form validation types
 */
export interface FormError {
  field: string
  message: string
}

export interface FormState<T = Record<string, unknown>> {
  values: T
  errors: FormError[]
  isSubmitting: boolean
  isValid: boolean
  touched: Record<string, boolean>
}

/**
 * Event types for analytics
 */
export interface AnalyticsEvent {
  name: string
  category: 'course' | 'workshop' | 'user' | 'marketing' | 'navigation'
  action: 'view' | 'click' | 'enroll' | 'complete' | 'share'
  label?: string
  value?: number
  properties?: Record<string, string | number | boolean>
  timestamp: string
  userId?: string
}

/**
 * Stats and metrics types
 */
export interface PlatformStats {
  totalStudents: number
  totalCourses: number
  totalWorkshops: number
  averageRating: number
  completionRate: number
  partnerCompanies: number
  lastUpdated: string
}

/**
 * Enrollment types
 */
export interface Enrollment {
  id: string
  userId: string
  courseId?: string
  workshopId?: string
  enrolledAt: string
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded'
  paymentAmount: number
  certificateGenerated: boolean
  completedAt?: string
}

/**
 * Certificate types
 */
export interface Certificate {
  id: string
  userId: string
  courseId?: string
  workshopId?: string
  issuedAt: string
  certificateUrl: string
  verificationCode: string
  isValid: boolean
}

/**
 * Utility types for component props
 */
export type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'link'
export type Size = 'sm' | 'default' | 'lg' | 'xl' | 'icon'
export type Level = 'Beginner' | 'Intermediate' | 'Advanced'
export type CourseType = 'course' | 'workshop'
export type PricingType = 'individual' | 'bundle' | 'enterprise' | 'workshop'

/**
 * Environment and configuration types
 */
export interface AppConfig {
  apiBaseUrl: string
  environment: 'development' | 'staging' | 'production'
  features: {
    analytics: boolean
    chatSupport: boolean
    multiLanguage: boolean
    darkMode: boolean
  }
  social: {
    linkedin: string
    twitter: string
    youtube: string
    instagram: string
  }
  contact: {
    email: string
    phone: string
    address: string
  }
}
