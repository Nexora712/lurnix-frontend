"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import PricingCard from "@/components/PricingCard"

const PricingPage = () => {
  const [selectedTab, setSelectedTab] = React.useState<"bundles" | "individual" | "enterprise">("bundles")

  // Bundle Pricing Plans - Main Revenue Driver
  const bundlePlans = [
    {
      id: "ai-beginner-bundle",
      type: "bundle" as const,
      title: "AI Beginner Bundle",
      subtitle: "Perfect for AI newcomers",
      price: "5,999",
      originalPrice: "7,497",
      billingPeriod: "Lifetime Access",
      description: "Start your AI journey with essential beginner courses and practical hands-on projects.",
      features: [
        "3 beginner-level AI courses",
        "Introduction to AI & ML (₹1,999)",
        "AI Tools for Business (₹2,499)",
        "AI Ethics & Governance (₹2,299)",
        "Lifetime access to all content",
        "Mobile app access",
        "Community forum access",
        "Email support",
        "Course completion certificates",
        "30-day money-back guarantee"
      ],
      limitations: [
        "No advanced courses included",
        "No live workshops access",
        "Standard support only"
      ],
      buttonText: "Start Learning",
      buttonVariant: "secondary" as const,
      isPopular: false,
      isBestValue: false,
      discount: "Save ₹1,498",
      coursesIncluded: ["ai-ml-basics", "ai-tools-business", "ai-ethics-governance"]
    },
    {
      id: "professional-ai-bundle",
      type: "bundle" as const,
      title: "Professional AI Bundle",
      subtitle: "Most popular choice",
      price: "16,999",
      originalPrice: "21,495",
      billingPeriod: "Lifetime Access",
      description: "Complete professional AI education with intermediate to advanced courses for career transformation.",
      features: [
        "6 courses (Beginner to Advanced)",
        "All beginner bundle courses",
        "Machine Learning Mastery (₹3,999)",
        "Natural Language Processing (₹4,499)",
        "Computer Vision Essentials (₹4,299)",
        "Priority community support",
        "Live Q&A sessions with experts",
        "Career guidance & resume review",
        "Job placement assistance",
        "All future course updates free",
        "30-day money-back guarantee"
      ],
      buttonText: "Start Professional Journey",
      buttonVariant: "primary" as const,
      isPopular: true,
      isBestValue: false,
      discount: "Save ₹4,496",
      coursesIncluded: ["beginner-bundle", "machine-learning", "nlp", "computer-vision"]
    },
    {
      id: "complete-ai-mastery",
      type: "bundle" as const,
      title: "Complete AI Mastery",
      subtitle: "Maximum value & savings",
      price: "29,999",
      originalPrice: "45,992",
      billingPeriod: "Lifetime Access",
      description: "Everything you need to become an AI expert. All courses, workshops, and premium support included.",
      features: [
        "ALL 8 AI courses (₹45,992 value)",
        "All Professional Bundle courses",
        "Deep Learning & Neural Networks (₹7,999)",
        "MLOps & Production AI (₹8,499)",
        "Access to ALL live workshops",
        "1-on-1 mentorship sessions",
        "Priority job placement support",
        "Exclusive industry networking events",
        "Advanced project portfolio review",
        "Startup pitch deck consultation",
        "Unlimited career guidance",
        "Early access to new content",
        "Lifetime updates guarantee"
      ],
      buttonText: "Master AI Skills",
      buttonVariant: "accent" as const,
      isPopular: false,
      isBestValue: true,
      discount: "Save ₹15,993",
      coursesIncluded: ["all-courses"],
      workshopsIncluded: ["all-workshops"]
    }
  ]

  // Individual Course Pricing
  const individualCourses = [
    // Beginner Level
    {
      id: "ai-ml-basics",
      type: "individual" as const,
      title: "Introduction to AI & ML",
      price: "1,999",
      originalPrice: "3,999",
      level: "Beginner",
      description: "Start your AI journey with machine learning fundamentals and practical projects.",
      features: [
        "8 weeks of structured learning",
        "5 hands-on AI projects",
        "Python programming basics",
        "Machine learning algorithms",
        "Real-world case studies"
      ]
    },
    {
      id: "ai-tools-business",
      type: "individual" as const,
      title: "AI Tools for Business",
      price: "2,499",
      originalPrice: "4,999",
      level: "Beginner",
      description: "Master practical AI tools that increase business productivity by 10x.",
      features: [
        "10+ business AI tools",
        "ChatGPT for business workflows",
        "Automation strategies",
        "ROI calculation methods",
        "Implementation templates"
      ]
    },
    {
      id: "ai-ethics-governance",
      type: "individual" as const,
      title: "AI Ethics & Governance",
      price: "2,299",
      originalPrice: "4,499",
      level: "Beginner",
      description: "Understanding responsible AI development and ethical implementation.",
      features: [
        "AI ethics frameworks",
        "Bias detection methods",
        "Governance policies",
        "Compliance guidelines",
        "Case study analysis"
      ]
    },
    // Intermediate Level
    {
      id: "machine-learning-mastery",
      type: "individual" as const,
      title: "Machine Learning Mastery",
      price: "3,999",
      originalPrice: "7,999",
      level: "Intermediate",
      description: "Advanced ML algorithms, model optimization, and production deployment.",
      features: [
        "Advanced ML algorithms",
        "Model optimization techniques",
        "Feature engineering",
        "Cross-validation strategies",
        "Production deployment"
      ]
    },
    {
      id: "nlp-essentials",
      type: "individual" as const,
      title: "Natural Language Processing",
      price: "4,499",
      originalPrice: "8,999",
      level: "Intermediate",
      description: "Build ChatGPT-like applications with advanced NLP techniques.",
      features: [
        "Transformer architectures",
        "Sentiment analysis projects",
        "Chatbot development",
        "Text summarization",
        "API integrations"
      ]
    },
    {
      id: "computer-vision",
      type: "individual" as const,
      title: "Computer Vision Essentials",
      price: "4,299",
      originalPrice: "8,299",
      level: "Intermediate",
      description: "Image recognition, object detection, and computer vision applications.",
      features: [
        "CNN architectures",
        "Image classification",
        "Object detection models",
        "Face recognition systems",
        "Real-time applications"
      ]
    },
    // Advanced Level
    {
      id: "deep-learning-neural-networks",
      type: "individual" as const,
      title: "Deep Learning & Neural Networks",
      price: "7,999",
      originalPrice: "15,999",
      level: "Advanced",
      description: "Master advanced deep learning architectures and production systems.",
      features: [
        "Advanced neural networks",
        "GAN implementations",
        "Reinforcement learning",
        "Transfer learning",
        "Research paper implementations"
      ]
    },
    {
      id: "mlops-production",
      type: "individual" as const,
      title: "MLOps & Production AI",
      price: "8,499",
      originalPrice: "16,999",
      level: "Advanced",
      description: "Deploy and scale AI models in production environments.",
      features: [
        "MLOps best practices",
        "Model monitoring",
        "A/B testing for ML",
        "Kubernetes deployment",
        "Cloud ML platforms"
      ]
    }
  ]

  // Enterprise Plans
  const enterprisePlans = [
    {
      id: "workshop-packages",
      type: "enterprise" as const,
      title: "Workshop Packages",
      subtitle: "Live training sessions",
      price: "75,000 - 2,50,000",
      billingPeriod: "Per Workshop",
      description: "Customized live workshops for your team with expert trainers and hands-on projects.",
      features: [
        "Weekend workshops (₹75,000)",
        "Intensive bootcamps (₹1,50,000)",
        "Custom topic workshops (₹2,50,000)",
        "Expert trainer on-site/virtual",
        "Hands-on projects & exercises",
        "Team collaboration activities",
        "Certificate for all participants",
        "Post-workshop support (30 days)",
        "Custom materials & resources",
        "Progress tracking & analytics"
      ],
      buttonText: "Schedule Workshop",
      buttonVariant: "secondary" as const,
      isPopular: false,
      isBestValue: false
    },
    {
      id: "custom-curriculum",
      type: "enterprise" as const,
      title: "Custom Curriculum",
      subtitle: "Tailored learning programs",
      price: "3,00,000 - 10,00,000+",
      billingPeriod: "Annual Contract",
      description: "Fully customized AI curriculum designed specifically for your organization's needs and goals.",
      features: [
        "Bespoke curriculum development",
        "Industry-specific AI applications",
        "Custom learning management system",
        "Dedicated program manager",
        "Regular progress assessments",
        "Flexible delivery methods",
        "Integration with existing systems",
        "White-label options available",
        "Ongoing content updates",
        "Comprehensive reporting & analytics",
        "24/7 technical support"
      ],
      buttonText: "Discuss Requirements",
      buttonVariant: "primary" as const,
      isPopular: true,
      isBestValue: false
    },
    {
      id: "team-training",
      type: "enterprise" as const,
      title: "Team Training",
      subtitle: "Scalable employee education",
      price: "25,000",
      billingPeriod: "Per Employee",
      description: "Comprehensive AI training program for your entire team with personalized learning paths.",
      features: [
        "Complete AI training program",
        "Personalized learning paths",
        "Team collaboration tools",
        "Manager dashboards",
        "Progress tracking & reporting",
        "Skill assessments",
        "Certificate management",
        "Integration capabilities",
        "Dedicated account manager",
        "Quarterly business reviews",
        "Custom success metrics"
      ],
      buttonText: "Start Team Training",
      buttonVariant: "accent" as const,
      isPopular: false,
      isBestValue: true
    }
  ]

  const workshopHighlights = [
    {
      title: "Weekend AI Bootcamp",
      price: "₹4,999",
      duration: "2 Days",
      description: "Intensive hands-on AI fundamentals"
    },
    {
      title: "Corporate AI Strategy",
      price: "₹12,999",
      duration: "1 Day",
      description: "Executive-level AI transformation"
    },
    {
      title: "Industry-Specific AI",
      price: "₹19,999",
      duration: "3 Days",
      description: "Customized for your industry"
    }
  ]

  return (
    <main className="min-h-screen bg-[#0A0A0A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#161616] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-12 w-96 h-96 bg-[#00D4AA]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-[#FF6B35]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00D4AA]/10 border border-[#00D4AA]/20 text-[#00D4AA] text-sm font-medium mb-8">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <span>Lifetime Access • No Subscriptions • Own Forever</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-tight mb-8">
              AI Education
              <span className="block bg-gradient-to-r from-[#00D4AA] to-[#FF6B35] bg-clip-text text-transparent">
                Pricing Plans
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#B8B8B8] max-w-3xl mx-auto leading-relaxed mb-10">
              Choose the perfect plan for your AI learning journey. From individual courses to complete mastery bundles, 
              we offer lifetime access with no recurring fees.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => setSelectedTab("bundles")}>
                View Bundle Plans
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/workshops">
                  Explore Live Workshops
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 bg-[#161616] border-t border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">₹8L-49L</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Monthly Revenue Potential</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">65%</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Maximum Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">∞</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Lifetime Access</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">30</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Day Money-Back</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tabs */}
      <section className="py-16 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-16">
            <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-2 flex gap-2">
              {[
                { id: "bundles", label: "Smart Bundles", badge: "Most Popular" },
                { id: "individual", label: "Individual Courses", badge: null },
                { id: "enterprise", label: "Enterprise", badge: "High Value" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as "bundles" | "individual" | "enterprise")}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 relative ${
                    selectedTab === tab.id
                      ? "bg-[#00D4AA] text-black"
                      : "text-[#B8B8B8] hover:text-[#F5F5F5] hover:bg-[#1A1A1A]"
                  }`}
                >
                  {tab.label}
                  {tab.badge && (
                    <span className="absolute -top-2 -right-2 px-2 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Bundle Plans */}
          {selectedTab === "bundles" && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Smart Bundle Strategy</h2>
                <p className="text-[#B8B8B8] max-w-2xl mx-auto">
                  Maximum value with significant savings. Get multiple courses at a fraction of individual prices.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {bundlePlans.map((plan) => (
                  <PricingCard key={plan.id} {...plan} />
                ))}
              </div>
            </div>
          )}

          {/* Individual Courses */}
          {selectedTab === "individual" && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Individual Courses</h2>
                <p className="text-[#B8B8B8] max-w-2xl mx-auto">
                  Pick specific courses that match your learning goals. Lifetime access with no recurring fees.
                </p>
              </div>
              
              {/* Course Categories */}
              <div className="space-y-12">
                {/* Beginner Courses */}
                <div>
                  <h3 className="text-2xl font-bold text-[#00D4AA] mb-6">Beginner Level (₹1,999 - ₹2,999)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {individualCourses.filter(course => course.level === "Beginner").map((course) => (
                      <div key={course.id} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#00D4AA] transition-colors">
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-[#00D4AA] text-black text-xs font-bold rounded-full">
                            {course.level}
                          </span>
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#00D4AA]">₹{course.price}</div>
                            <div className="text-sm text-[#8A8A8A] line-through">₹{course.originalPrice}</div>
                          </div>
                        </div>
                        
                        <h4 className="text-lg font-semibold text-[#F5F5F5] mb-3">{course.title}</h4>
                        <p className="text-[#B8B8B8] text-sm mb-4">{course.description}</p>
                        
                        <ul className="space-y-2 mb-6">
                          {course.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                              <svg className="w-3 h-3 text-[#00D4AA] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        
                        <Button size="sm" className="w-full">
                          Enroll Now
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Intermediate Courses */}
                <div>
                  <h3 className="text-2xl font-bold text-[#FF6B35] mb-6">Intermediate Level (₹3,499 - ₹4,999)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {individualCourses.filter(course => course.level === "Intermediate").map((course) => (
                      <div key={course.id} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#FF6B35] transition-colors">
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
                            {course.level}
                          </span>
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#FF6B35]">₹{course.price}</div>
                            <div className="text-sm text-[#8A8A8A] line-through">₹{course.originalPrice}</div>
                          </div>
                        </div>
                        
                        <h4 className="text-lg font-semibold text-[#F5F5F5] mb-3">{course.title}</h4>
                        <p className="text-[#B8B8B8] text-sm mb-4">{course.description}</p>
                        
                        <ul className="space-y-2 mb-6">
                          {course.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                              <svg className="w-3 h-3 text-[#FF6B35] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        
                        <Button size="sm" variant="accent" className="w-full">
                          Enroll Now
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Advanced Courses */}
                <div>
                  <h3 className="text-2xl font-bold text-[#3B82F6] mb-6">Advanced Level (₹5,999 - ₹8,999)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {individualCourses.filter(course => course.level === "Advanced").map((course) => (
                      <div key={course.id} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#3B82F6] transition-colors">
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-[#3B82F6] text-white text-xs font-bold rounded-full">
                            {course.level}
                          </span>
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#3B82F6]">₹{course.price}</div>
                            <div className="text-sm text-[#8A8A8A] line-through">₹{course.originalPrice}</div>
                          </div>
                        </div>
                        
                        <h4 className="text-lg font-semibold text-[#F5F5F5] mb-3">{course.title}</h4>
                        <p className="text-[#B8B8B8] text-sm mb-4">{course.description}</p>
                        
                        <ul className="space-y-2 mb-6">
                          {course.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                              <svg className="w-3 h-3 text-[#3B82F6] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        
                        <Button size="sm" variant="secondary" className="w-full">
                          Enroll Now
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Enterprise Plans */}
          {selectedTab === "enterprise" && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Enterprise Solutions</h2>
                <p className="text-[#B8B8B8] max-w-2xl mx-auto">
                  High-value training solutions for organizations. Custom workshops, curricula, and team training programs.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {enterprisePlans.map((plan) => (
                  <PricingCard key={plan.id} {...plan} />
                ))}
              </div>

              {/* Workshop Highlights */}
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-[#F5F5F5] mb-6 text-center">Live Workshop Options</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {workshopHighlights.map((workshop, index) => (
                    <div key={index} className="text-center p-6 bg-[#0A0A0A] rounded-xl border border-[#2A2A2A]">
                      <div className="text-2xl font-bold text-[#FF6B35] mb-2">{workshop.price}</div>
                      <h4 className="font-semibold text-[#F5F5F5] mb-2">{workshop.title}</h4>
                      <p className="text-[#B8B8B8] text-sm mb-2">{workshop.duration}</p>
                      <p className="text-[#8A8A8A] text-xs">{workshop.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-8">
                  <Button variant="accent" asChild>
                    <Link href="/workshops">
                      View All Workshops
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#161616]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Frequently Asked Questions</h2>
            <p className="text-[#B8B8B8]">Everything you need to know about our pricing and plans</p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Why lifetime access instead of subscriptions?",
                answer: "We believe in course ownership, not rental. Once you purchase, the content is yours forever with free updates. No subscription fatigue, no recurring fees."
              },
              {
                question: "How much can I save with bundles?",
                answer: "Significant savings! Our bundles offer 20-35% discounts compared to individual purchases. The Complete AI Mastery bundle saves you ₹15,993."
              },
              {
                question: "What's included in enterprise training?",
                answer: "Custom curriculum development, dedicated trainers, progress tracking, certificates, and ongoing support. Pricing ranges from ₹25,000 per employee to ₹10,00,000+ for complete programs."
              },
              {
                question: "Do you offer refunds?",
                answer: "Yes! We offer a 30-day money-back guarantee on all courses and bundles. If you're not satisfied, we'll refund your full payment."
              },
              {
                question: "Are workshops included in bundles?",
                answer: "Live workshop access is included only in the Complete AI Mastery bundle. Other plans can purchase workshop access separately."
              },
              {
                question: "How does this compare to other platforms?",
                answer: "Unlike subscription-based platforms, you own our content forever. Our pricing follows the successful Udemy model with significant bundle savings and premium workshop offerings."
              }
            ].map((faq, index) => (
              <details key={index} className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-6 group open:border-[#00D4AA] transition-colors duration-200">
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
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#00D4AA]/5 to-[#0A0A0A]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-[#B8B8B8] mb-10 leading-relaxed">
            Join thousands of professionals who chose lifetime learning over temporary access. 
            Start your AI journey today with our comprehensive bundles.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
            <Button size="xl" onClick={() => setSelectedTab("bundles")}>
              View Bundle Plans
            </Button>
            
            <Button variant="secondary" size="xl" asChild>
              <Link href="/contact">
                Get Custom Quote
              </Link>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-[#8A8A8A]">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              30-day guarantee
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Lifetime access
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              No recurring fees
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default PricingPage
