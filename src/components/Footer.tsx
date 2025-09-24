"use client"

import * as React from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const Footer = () => {
  const [email, setEmail] = React.useState("")
  const [isSubscribed, setIsSubscribed] = React.useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    // Simulate newsletter subscription
    setIsSubscribed(true)
    setEmail("")
    
    // Reset success message after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false)
    }, 3000)
  }

  const footerLinks = {
    courses: [
      { name: "Introduction to AI & ML", href: "/courses/ai-ml-basics" },
      { name: "Machine Learning Mastery", href: "/courses/machine-learning" },
      { name: "Natural Language Processing", href: "/courses/nlp" },
      { name: "Computer Vision Essentials", href: "/courses/computer-vision" },
      { name: "AI Tools for Business", href: "/courses/ai-business-tools" },
      { name: "View All Courses", href: "/courses" },
    ],
    workshops: [
      { name: "Weekend AI Bootcamp", href: "/workshops/ai-bootcamp" },
      { name: "Corporate AI Training", href: "/workshops/corporate-training" },
      { name: "Industry-Specific AI", href: "/workshops/industry-ai" },
      { name: "Advanced Certification", href: "/workshops/certification" },
      { name: "View All Workshops", href: "/workshops" },
    ],
    company: [
      { name: "About Lurnix", href: "/about" },
      { name: "Our Mission", href: "/about#mission" },
      { name: "AI Education Vision", href: "/about#vision" },
      { name: "Expert Instructors", href: "/about#team" },
      { name: "Success Stories", href: "/about#testimonials" },
      { name: "Career Opportunities", href: "/about#careers" },
    ],
    resources: [
      { name: "Learning Paths", href: "/resources/learning-paths" },
      { name: "AI Industry Insights", href: "/resources/insights" },
      { name: "Free AI Tools Guide", href: "/resources/tools-guide" },
      { name: "Certification Guide", href: "/resources/certifications" },
      { name: "Community Forum", href: "/resources/community" },
      { name: "AI Career Roadmap", href: "/resources/career-roadmap" },
    ],
    support: [
      { name: "Help Center", href: "/support" },
      { name: "Contact Support", href: "/contact" },
      { name: "Course Access Help", href: "/support/course-access" },
      { name: "Technical Support", href: "/support/technical" },
      { name: "Billing & Payments", href: "/support/billing" },
      { name: "Enterprise Support", href: "/support/enterprise" },
    ],
  }

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/lurnix",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "https://twitter.com/lurnix",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@lurnix",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com/lurnix",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986s11.987-5.368 11.987-11.986C24.014 5.367 18.635.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.316-1.296-.776-.72-1.296-1.78-1.296-3.07 0-1.297.49-2.448 1.296-3.316.72-.776 1.78-1.296 3.07-1.296 1.297 0 2.448.49 3.316 1.296.776.72 1.296 1.78 1.296 3.07 0 1.297-.49 2.448-1.296 3.316-.72.776-1.78 1.296-3.07 1.296zm7.072-7.201h-1.297V7.49h1.297v2.297z"/>
        </svg>
      ),
    },
  ]

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A]">
      {/* Newsletter Section */}
      <div className="border-b border-[#2A2A2A] bg-gradient-to-r from-[#0A0A0A] via-[#161616] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-[#F5F5F5]">
                Stay Ahead in AI
              </h2>
            </div>
            
            <p className="text-[#B8B8B8] mb-8 text-lg">
              Get the latest AI insights, course updates, and exclusive workshop invitations delivered to your inbox.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                }
              />
              <Button 
                type="submit" 
                variant={isSubscribed ? "accent" : "primary"}
                className="sm:px-8 whitespace-nowrap"
                disabled={isSubscribed}
              >
                {isSubscribed ? "Subscribed! ✓" : "Subscribe"}
              </Button>
            </form>

            {isSubscribed && (
              <p className="text-[#00D4AA] text-sm mt-4 animate-fade-in">
                🎉 Thank you! You&apos;ll receive AI insights and updates soon.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-[#00D4AA] rounded-xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity duration-200"></div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#F5F5F5] group-hover:text-[#00D4AA] transition-colors duration-200">
                  Lurnix
                </h3>
                <p className="text-sm text-[#8A8A8A] font-medium">
                  Master AI Skills for the Future
                </p>
              </div>
            </Link>

            <p className="text-[#B8B8B8] mb-6 leading-relaxed">
              Transform your career with practical, hands-on AI education from industry experts. Join thousands of professionals mastering AI skills.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-[#B8B8B8]">
                <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">Delhi, India & Global Online</span>
              </div>
              
              <div className="flex items-center gap-3 text-[#B8B8B8]">
                <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:hello@lurnix.com" className="text-sm hover:text-[#00D4AA] transition-colors">
                  hello@lurnix.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#00D4AA] text-[#B8B8B8] hover:text-black rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-[#F5F5F5] font-semibold mb-6 text-lg">Popular Courses</h4>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#B8B8B8] hover:text-[#00D4AA] transition-colors duration-200 text-sm block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Workshops */}
          <div>
            <h4 className="text-[#F5F5F5] font-semibold mb-6 text-lg">Live Workshops</h4>
            <ul className="space-y-3">
              {footerLinks.workshops.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#B8B8B8] hover:text-[#00D4AA] transition-colors duration-200 text-sm block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#F5F5F5] font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#B8B8B8] hover:text-[#00D4AA] transition-colors duration-200 text-sm block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[#F5F5F5] font-semibold mb-6 text-lg">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#B8B8B8] hover:text-[#00D4AA] transition-colors duration-200 text-sm block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2A2A2A] bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm text-[#8A8A8A]">
              <p>© 2025 Lurnix. All rights reserved.</p>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/privacy" className="hover:text-[#00D4AA] transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-[#00D4AA] transition-colors">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="hover:text-[#00D4AA] transition-colors">
                  Cookie Policy
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#8A8A8A]">
              <span>Built with</span>
              <svg className="w-4 h-4 text-[#FF6B35]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span>for AI learners</span>
            </div>
          </div>

          {/* Mobile Legal Links */}
          <div className="md:hidden flex items-center justify-center gap-6 mt-4 pt-4 border-t border-[#2A2A2A]">
            <Link href="/privacy" className="text-xs text-[#8A8A8A] hover:text-[#00D4AA] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-[#8A8A8A] hover:text-[#00D4AA] transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-xs text-[#8A8A8A] hover:text-[#00D4AA] transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
