"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BRAND } from "@/lib/constants"

const ContactPage = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    company: "",
    inquiryType: "general",
    message: "",
    preferredContactTime: ""
  })
  
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [errors, setErrors] = React.useState<Record<string, string>>({})

  const inquiryTypes = [
    { value: "general", label: "General Inquiry" },
    { value: "enterprise", label: "Enterprise Training" },
    { value: "partnership", label: "Partnership Opportunities" },
    { value: "support", label: "Technical Support" }
  ]

  const contactMethods = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Email Us",
      description: "Get in touch via email",
      value: BRAND.email,
      action: `mailto:${BRAND.email}`,
      color: "text-[#00D4AA]"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "Call Us",
      description: "Speak with our team",
      value: BRAND.phone,
      action: `tel:${BRAND.phone}`,
      color: "text-[#FF6B35]"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Visit Us",
      description: "Our location",
      value: BRAND.address,
      action: "https://maps.google.com/?q=Delhi+India",
      color: "text-[#3B82F6]"
    }
  ]

  const faqs = [
    {
      question: "How do I enroll in a course?",
      answer: "You can enroll in any course by clicking the 'Enroll Now' button on the course page. We accept all major payment methods and offer EMI options."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with the course, you can request a full refund within 30 days of enrollment."
    },
    {
      question: "Are the workshops live or recorded?",
      answer: "Our workshops are live, interactive sessions with industry experts. However, all sessions are recorded and shared with participants for future reference."
    },
    {
      question: "Do I get a certificate after completion?",
      answer: "Yes, you receive an industry-recognized certificate upon successful completion of any course or workshop. Certificates are digitally verifiable."
    },
    {
      question: "Can I access courses on mobile?",
      answer: "Absolutely! Our platform is fully mobile-responsive, and we also have dedicated mobile apps for iOS and Android coming soon."
    },
    {
      question: "Do you offer corporate training?",
      answer: "Yes, we provide customized AI training solutions for organizations. Contact our enterprise team for tailored programs and bulk pricing."
    }
  ]

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setIsSubmitted(true)
      setFormData({
        name: "",
        email: "",
        company: "",
        inquiryType: "general",
        message: "",
        preferredContactTime: ""
      })
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#161616] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-12 w-96 h-96 bg-[#00D4AA]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-[#FF6B35]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00D4AA]/10 border border-[#00D4AA]/20 text-[#00D4AA] text-sm font-medium mb-8">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>We&apos;d love to hear from you</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-tight mb-8">
              Get in Touch
              <span className="block bg-gradient-to-r from-[#00D4AA] to-[#FF6B35] bg-clip-text text-transparent">
                Let&apos;s Talk AI
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#B8B8B8] max-w-2xl mx-auto leading-relaxed">
              Have questions about our courses? Need help with enrollment? Want to discuss enterprise training? 
              Our team is here to help you succeed in your AI journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.action}
                target={method.action.startsWith('http') ? '_blank' : undefined}
                rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-2xl p-8 hover:border-[#00D4AA] transition-all duration-300 hover:-translate-y-2 group text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-xl bg-[#161616] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${method.color}`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#F5F5F5] mb-2 group-hover:text-[#00D4AA] transition-colors">
                  {method.title}
                </h3>
                <p className="text-[#B8B8B8] mb-4">{method.description}</p>
                <p className={`font-medium ${method.color}`}>{method.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Send us a Message</h2>
                <p className="text-[#B8B8B8]">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-[#161616] border border-[#00D4AA] rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-[#00D4AA] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[#F5F5F5] mb-4">Message Sent Successfully!</h3>
                  <p className="text-[#B8B8B8] mb-6">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <Button 
                    variant="secondary" 
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      error={errors.name}
                      required
                    />
                    
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      error={errors.email}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Company (Optional)"
                      type="text"
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                    />

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#F5F5F5] block">
                        Inquiry Type
                      </label>
                      <select
                        className="flex h-11 w-full rounded-lg border border-[#2A2A2A] bg-[#161616] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 placeholder:text-[#8A8A8A] focus-visible:outline-none focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20"
                        value={formData.inquiryType}
                        onChange={(e) => handleInputChange("inquiryType", e.target.value)}
                      >
                        {inquiryTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Input
                    label="Preferred Contact Time (Optional)"
                    type="text"
                    placeholder="e.g., Weekdays 10 AM - 6 PM IST"
                    value={formData.preferredContactTime}
                    onChange={(e) => handleInputChange("preferredContactTime", e.target.value)}
                  />

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#F5F5F5] block">
                      Message <span className="text-[#FF6B35]">*</span>
                    </label>
                    <textarea
                      className="flex min-h-[120px] w-full rounded-lg border border-[#2A2A2A] bg-[#161616] px-4 py-3 text-sm text-[#F5F5F5] transition-all duration-200 placeholder:text-[#8A8A8A] focus-visible:outline-none focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20 resize-y"
                      placeholder="Tell us about your inquiry, requirements, or how we can help you..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      required
                    />
                    {errors.message && (
                      <p className="text-xs text-[#FF6B35] flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-[#8A8A8A] text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>

            {/* FAQ Section */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Frequently Asked Questions</h2>
                <p className="text-[#B8B8B8]">
                  Quick answers to common questions about our courses and services.
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details 
                    key={index}
                    className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 group open:border-[#00D4AA] transition-colors duration-200"
                  >
                    <summary className="flex items-center justify-between cursor-pointer list-none text-[#F5F5F5] font-medium group-open:text-[#00D4AA] transition-colors duration-200">
                      <span>{faq.question}</span>
                      <svg className="w-5 h-5 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="mt-4 text-[#B8B8B8] leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-[#00D4AA]/10 to-[#3B82F6]/10 border border-[#00D4AA]/20 rounded-xl">
                <h3 className="text-lg font-semibold text-[#F5F5F5] mb-2">Still have questions?</h3>
                <p className="text-[#B8B8B8] mb-4">
                  Can&apos;t find the answer you&apos;re looking for? Our support team is always ready to help.
                </p>
                <Button variant="secondary" asChild>
                  <Link href="/support">
                    Visit Help Center
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#161616] border-t border-[#2A2A2A]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#F5F5F5] mb-6">
            Ready to Start Your AI Journey?
          </h2>
          <p className="text-lg text-[#B8B8B8] mb-8">
            Don&apos;t wait – transform your career with practical AI skills today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/courses">
                Browse Courses
              </Link>
            </Button>
            
            <Button variant="secondary" size="lg" asChild>
              <Link href="/workshops">
                Join Workshop
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
