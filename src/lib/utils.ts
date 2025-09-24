import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge Tailwind CSS classes with conditional logic
 * Used extensively across all components for dynamic styling
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format price with Indian Rupee symbol and proper comma formatting
 * Used in CourseCard and PricingCard components
 */
export function formatPrice(price: string | number): string {
  const numPrice = typeof price === 'string' ? parseInt(price) : price
  return `₹${numPrice.toLocaleString('en-IN')}`
}

/**
 * Format large numbers with proper abbreviations (K, M, etc.)
 * Used for student counts and stats display
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
  }
  return num.toString()
}

/**
 * Calculate discount percentage between original and current price
 * Used in pricing components to show savings
 */
export function calculateDiscount(originalPrice: string | number, currentPrice: string | number): number {
  const original = typeof originalPrice === 'string' ? parseInt(originalPrice) : originalPrice
  const current = typeof currentPrice === 'string' ? parseInt(currentPrice) : currentPrice
  return Math.round(((original - current) / original) * 100)
}

/**
 * Generate initials from full name for avatar display
 * Used in testimonials and team member components
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2)
}

/**
 * Truncate text to specified length with ellipsis
 * Used in course descriptions and content previews
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/**
 * Validate email address format
 * Used in newsletter subscription and contact forms
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate slug from text (for URLs)
 * Used for course and workshop URL generation
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

/**
 * Format duration string for consistent display
 * Used in course and workshop cards
 */
export function formatDuration(duration: string): string {
  const durationMap: Record<string, string> = {
    'weeks': 'wks',
    'week': 'wk',
    'days': 'd',
    'day': 'd',
    'hours': 'hrs',
    'hour': 'hr',
    'months': 'mos',
    'month': 'mo'
  }
  
  let formatted = duration.toLowerCase()
  Object.entries(durationMap).forEach(([full, short]) => {
    formatted = formatted.replace(new RegExp(`\\b${full}\\b`, 'g'), short)
  })
  
  return formatted
}

/**
 * Get level color based on difficulty level
 * Used for consistent color coding across components
 */
export function getLevelColor(level: 'Beginner' | 'Intermediate' | 'Advanced'): {
  bg: string
  text: string
  border: string
} {
  const colors = {
    Beginner: {
      bg: 'bg-[#00D4AA]',
      text: 'text-black',
      border: 'border-[#00D4AA]'
    },
    Intermediate: {
      bg: 'bg-[#FF6B35]',
      text: 'text-white',
      border: 'border-[#FF6B35]'
    },
    Advanced: {
      bg: 'bg-[#3B82F6]',
      text: 'text-white',
      border: 'border-[#3B82F6]'
    }
  }
  
  return colors[level]
}

/**
 * Debounce function for search and input optimization
 * Used in search functionality and form validation
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Check if code is running in browser environment
 * Used for client-side only operations
 */
export function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

/**
 * Smooth scroll to element utility
 * Used for navigation and anchor links
 */
export function scrollToElement(elementId: string, offset: number = 80): void {
  if (!isBrowser()) return
  
  const element = document.getElementById(elementId)
  if (element) {
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

/**
 * Format rating for display (handles decimal places)
 * Used in course cards and testimonials
 */
export function formatRating(rating: number): string {
  return rating % 1 === 0 ? rating.toString() : rating.toFixed(1)
}

/**
 * Generate random ID for components
 * Used when unique keys are needed
 */
export function generateId(prefix: string = 'id'): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Copy text to clipboard
 * Used for sharing functionality
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (!isBrowser()) return false
  
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error('Failed to copy to clipboard:', error)
    return false
  }
}

/**
 * Format date for consistent display
 * Used in timestamps and course schedules
 */
export function formatDate(date: Date | string, format: 'short' | 'long' = 'short'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  
  if (format === 'long') {
    return dateObj.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  
  return dateObj.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
