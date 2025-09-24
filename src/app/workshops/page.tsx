"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import WorkshopCard from "@/components/WorkshopCard"

const WorkshopsPage = () => {
  const [selectedFilter, setSelectedFilter] = React.useState<"all" | "upcoming" | "bootcamp" | "corporate">("all")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedLocation, setSelectedLocation] = React.useState<"all" | "online" | "delhi" | "hybrid">("all")

  // Workshop data based on pricing structure
  const workshops = [
    // Weekend Workshops (₹2,999 - ₹4,999)
    {
      id: "weekend-ai-bootcamp",
      title: "Weekend AI Bootcamp",
      description: "Intensive 2-day hands-on workshop covering AI fundamentals with live projects and expert guidance. Perfect for beginners looking to get started quickly.",
      price: "4,999",
      originalPrice: "9,999",
      duration: "2 days",
      date: "2025-02-01",
      time: "09:00 AM - 06:00 PM",
      level: "Beginner" as const,
      instructor: "Dr. Rajesh Mehta",
      maxAttendees: 50,
      currentAttendees: 34,
      technologies: ["Python", "AI Tools", "ChatGPT", "Midjourney"],
      highlights: [
        "Build AI app in 2 days",
        "Networking with experts",
        "Take-home project kit",
        "Certificate of completion"
      ],
      imageSrc: "/images/workshops/weekend-ai-bootcamp.jpg",
      isLive: true,
      location: "Online" as const,
      type: "bootcamp" as const,
      isPopular: true
    },
    {
      id: "ai-for-business-professionals",
      title: "AI for Business Professionals",
      description: "Learn practical AI applications for business efficiency. Ideal for managers, consultants, and business leaders wanting to leverage AI.",
      price: "3,999",
      originalPrice: "7,999",
      duration: "1 day",
      date: "2025-02-08",
      time: "10:00 AM - 05:00 PM",
      level: "Beginner" as const,
      instructor: "Priya Agarwal",
      maxAttendees: 40,
      currentAttendees: 28,
      technologies: ["ChatGPT", "AI Tools", "Automation", "Analytics"],
      highlights: [
        "ROI calculation methods",
        "Business case studies",
        "Implementation strategies",
        "Networking lunch included"
      ],
      imageSrc: "/images/workshops/ai-business-professionals.jpg",
      isLive: true,
      location: "Delhi" as const,
      type: "corporate" as const,
      isPopular: false
    },
    {
      id: "machine-learning-intensive",
      title: "Machine Learning Intensive",
      description: "Deep dive into ML algorithms and model building. Hands-on coding workshop for developers and data scientists.",
      price: "6,999",
      originalPrice: "12,999",
      duration: "3 days",
      date: "2025-02-15",
      time: "09:00 AM - 05:00 PM",
      level: "Intermediate" as const,
      instructor: "Arjun Singh",
      maxAttendees: 30,
      currentAttendees: 22,
      technologies: ["Python", "Scikit-learn", "TensorFlow", "Jupyter"],
      highlights: [
        "Build 5 ML models",
        "Real dataset projects",
        "Model deployment guide",
        "Code repository access"
      ],
      imageSrc: "/images/workshops/ml-intensive.jpg",
      isLive: true,
      location: "Hybrid" as const,
      type: "bootcamp" as const,
      isPopular: false
    },
    // Intensive Bootcamps (₹12,999 - ₹19,999)
    {
      id: "corporate-ai-strategy",
      title: "Corporate AI Strategy Workshop",
      description: "Executive-level workshop on implementing AI transformation in organizations. For decision makers and team leaders.",
      price: "12,999",
      originalPrice: "24,999",
      duration: "1 day",
      date: "2025-02-22",
      time: "10:00 AM - 05:00 PM",
      level: "Advanced" as const,
      instructor: "Dr. Rajesh Mehta",
      maxAttendees: 25,
      currentAttendees: 18,
      technologies: ["AI Strategy", "ROI Analysis", "Change Management", "Leadership"],
      highlights: [
        "AI implementation roadmap",
        "Cost-benefit analysis",
        "Team training strategies",
        "Executive networking"
      ],
      imageSrc: "/images/workshops/corporate-ai-strategy.jpg",
      isLive: true,
      location: "Delhi" as const,
      type: "corporate" as const,
      isPopular: true
    },
    {
      id: "full-stack-ai-bootcamp",
      title: "Full-Stack AI Development",
      description: "Comprehensive 5-day bootcamp covering end-to-end AI application development from concept to deployment.",
      price: "19,999",
      originalPrice: "39,999",
      duration: "5 days",
      date: "2025-03-01",
      time: "09:00 AM - 06:00 PM",
      level: "Advanced" as const,
      instructor: "Arjun Singh",
      maxAttendees: 20,
      currentAttendees: 15,
      technologies: ["Python", "FastAPI", "React", "Docker", "AWS"],
      highlights: [
        "Deploy production AI app",
        "Microservices architecture",
        "CI/CD pipelines",
        "Cloud deployment"
      ],
      imageSrc: "/images/workshops/fullstack-ai-bootcamp.jpg",
      isLive: true,
      location: "Hybrid" as const,
      type: "bootcamp" as const,
      isPopular: false
    },
    {
      id: "industry-specific-ai",
      title: "Industry-Specific AI Applications",
      description: "Tailored AI solutions for specific industries like healthcare, finance, retail, and manufacturing.",
      price: "15,999",
      originalPrice: "29,999",
      duration: "2 days",
      date: "2025-03-08",
      time: "09:00 AM - 05:00 PM",
      level: "Intermediate" as const,
      instructor: "Priya Agarwal",
      maxAttendees: 35,
      currentAttendees: 26,
      technologies: ["Industry AI", "Use Cases", "Implementation", "Compliance"],
      highlights: [
        "Industry case studies",
        "Regulatory compliance",
        "ROI benchmarks",
        "Implementation templates"
      ],
      imageSrc: "/images/workshops/industry-ai.jpg",
      isLive: true,
      location: "Online" as const,
      type: "industry" as const,
      isPopular: false
    }
  ]

  const stats = [
    { number: "50+", label: "Live Workshops Conducted" },
    { number: "2,500+", label: "Professionals Trained" },
    { number: "4.9★", label: "Average Workshop Rating" },
    { number: "95%", label: "Completion Rate" }
  ]

  const upcomingEvents = [
    { date: "Feb 1", event: "Weekend AI Bootcamp", spots: "16 spots left" },
    { date: "Feb 8", event: "AI for Business", spots: "12 spots left" },
    { date: "Feb 15", event: "ML Intensive", spots: "8 spots left" },
    { date: "Feb 22", event: "Corporate Strategy", spots: "7 spots left" }
  ]

  const benefits = [
    {
      title: "Live Interactive Learning",
      description: "Real-time Q&A with industry experts",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Hands-On Projects",
      description: "Build real AI applications you can use immediately",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: "Networking Opportunities",
      description: "Connect with AI professionals and industry leaders",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: "Certificate & Materials",
      description: "Verified certificates and comprehensive resources",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ]

  // Filter workshops based on selected filters
  const filteredWorkshops = workshops.filter(workshop => {
    const matchesFilter = selectedFilter === "all" || 
      (selectedFilter === "upcoming" && new Date(workshop.date) > new Date()) ||
      (selectedFilter === "bootcamp" && workshop.type === "bootcamp") ||
      (selectedFilter === "corporate" && workshop.type === "corporate")
    
    const matchesSearch = workshop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workshop.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workshop.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesLocation = selectedLocation === "all" ||
      (selectedLocation === "online" && workshop.location === "Online") ||
      (selectedLocation === "delhi" && workshop.location === "Delhi") ||
      (selectedLocation === "hybrid" && workshop.location === "Hybrid")
    
    return matchesFilter && matchesSearch && matchesLocation
  })

  return (
    <main className="min-h-screen bg-[#0A0A0A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#161616] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-12 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-[#00D4AA]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse"></div>
              <span>Live Workshops • Expert-Led • Interactive Sessions</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-tight mb-8">
              Live AI
              <span className="block bg-gradient-to-r from-[#FF6B35] to-[#00D4AA] bg-clip-text text-transparent">
                Workshops
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#B8B8B8] max-w-3xl mx-auto leading-relaxed mb-10">
              Accelerate your AI learning with intensive, hands-on workshops led by industry experts. 
              From weekend bootcamps to corporate strategy sessions, we offer live training that delivers immediate impact.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => setSelectedFilter("upcoming")}>
                View Upcoming Workshops
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact?inquiry=enterprise">
                  Custom Corporate Training
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#161616] border-t border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-[#FF6B35] mb-2">
                  {stat.number}
                </div>
                <div className="text-sm lg:text-base text-[#B8B8B8]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#F5F5F5] mb-4">Why Choose Live Workshops?</h2>
            <p className="text-[#B8B8B8] max-w-2xl mx-auto">
              Our workshops provide intensive, interactive learning experiences that deliver immediate results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 text-center hover:border-[#FF6B35] transition-colors">
                <div className="w-12 h-12 bg-[#FF6B35]/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-[#FF6B35]">
                  {benefit.icon}
                </div>
                <h3 className="font-semibold text-[#F5F5F5] mb-2">{benefit.title}</h3>
                <p className="text-[#B8B8B8] text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops Grid with Filters */}
      <section className="py-16 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filters */}
          <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-2xl p-6 mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-end">
              
              {/* Search Input */}
              <div className="flex-1">
                <Input
                  placeholder="Search workshops, instructors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  }
                />
              </div>

              {/* Type Filter */}
              <div className="min-w-[150px]">
                <label className="text-sm font-medium text-[#F5F5F5] block mb-2">
                  Workshop Type
                </label>
                <select
                  className="flex h-11 w-full rounded-lg border border-[#2A2A2A] bg-[#161616] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 focus-visible:outline-none focus-visible:border-[#FF6B35] focus-visible:ring-2 focus-visible:ring-[#FF6B35]/20"
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value as typeof selectedFilter)}
                >
                  <option value="all">All Workshops</option>
                  <option value="upcoming">Upcoming Only</option>
                  <option value="bootcamp">Bootcamps</option>
                  <option value="corporate">Corporate Training</option>
                </select>
              </div>

              {/* Location Filter */}
              <div className="min-w-[150px]">
                <label className="text-sm font-medium text-[#F5F5F5] block mb-2">
                  Location
                </label>
                <select
                  className="flex h-11 w-full rounded-lg border border-[#2A2A2A] bg-[#161616] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 focus-visible:outline-none focus-visible:border-[#FF6B35] focus-visible:ring-2 focus-visible:ring-[#FF6B35]/20"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value as typeof selectedLocation)}
                >
                  <option value="all">All Locations</option>
                  <option value="online">Online</option>
                  <option value="delhi">Delhi</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>

              {/* Clear Filters */}
              <Button 
                variant="secondary" 
                size="default"
                onClick={() => {
                  setSelectedFilter("all")
                  setSearchQuery("")
                  setSelectedLocation("all")
                }}
                className="whitespace-nowrap"
              >
                Clear Filters
              </Button>
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#F5F5F5]">
                {filteredWorkshops.length} Workshop{filteredWorkshops.length !== 1 ? 's' : ''} Available
              </h2>
              <p className="text-[#B8B8B8] mt-1">
                Live, interactive sessions with industry experts
              </p>
            </div>
          </div>

          {/* Workshops Grid */}
          {filteredWorkshops.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWorkshops.map((workshop) => (
                <WorkshopCard
                  key={workshop.id}
                  {...workshop}
                />
              ))}
            </div>
          ) : (
            /* No Results State */
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#0A0A0A] flex items-center justify-center">
                <svg className="w-12 h-12 text-[#8A8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#F5F5F5] mb-2">No Workshops Found</h3>
              <p className="text-[#B8B8B8] mb-6 max-w-md mx-auto">
                We couldn&apos;t find any workshops matching your criteria. Try adjusting your filters or search terms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={() => {
                  setSelectedFilter("all")
                  setSearchQuery("")
                  setSelectedLocation("all")
                }}>
                  Clear All Filters
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/contact?inquiry=enterprise">
                    Request Custom Workshop
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Events Sidebar */}
      <section className="py-16 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content - Corporate Solutions */}
            <div className="lg:col-span-2">
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-[#F5F5F5] mb-6">Corporate Training Solutions</h2>
                <p className="text-[#B8B8B8] mb-8 leading-relaxed">
                  Transform your organization with customized AI training programs. From executive strategy sessions 
                  to hands-on technical workshops, we design programs that deliver measurable business impact.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-6 bg-[#0A0A0A] rounded-xl border border-[#2A2A2A]">
                    <div className="text-2xl font-bold text-[#FF6B35] mb-2">₹75K-₹2.5L</div>
                    <div className="font-medium text-[#F5F5F5] mb-1">Workshop Packages</div>
                    <div className="text-[#B8B8B8] text-sm">Per session</div>
                  </div>
                  
                  <div className="text-center p-6 bg-[#0A0A0A] rounded-xl border border-[#2A2A2A]">
                    <div className="text-2xl font-bold text-[#00D4AA] mb-2">₹3L-₹10L+</div>
                    <div className="font-medium text-[#F5F5F5] mb-1">Custom Curriculum</div>
                    <div className="text-[#B8B8B8] text-sm">Annual contract</div>
                  </div>
                  
                  <div className="text-center p-6 bg-[#0A0A0A] rounded-xl border border-[#2A2A2A]">
                    <div className="text-2xl font-bold text-[#3B82F6] mb-2">₹25K</div>
                    <div className="font-medium text-[#F5F5F5] mb-1">Team Training</div>
                    <div className="text-[#B8B8B8] text-sm">Per employee</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild>
                    <Link href="/contact?inquiry=enterprise">
                      Get Custom Quote
                    </Link>
                  </Button>
                  <Button variant="secondary" size="lg" asChild>
                    <Link href="/pricing#enterprise">
                      View Enterprise Plans
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar - Upcoming Events */}
            <div>
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-6">Upcoming Events</h3>
                
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-[#FF6B35]/20 rounded-lg flex items-center justify-center text-[#FF6B35] font-bold text-sm">
                          {event.date}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-[#F5F5F5] text-sm">{event.event}</div>
                          <div className="text-[#00D4AA] text-xs font-medium">{event.spots}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="accent" size="sm" className="w-full mt-6">
                  Register for Next Workshop
                </Button>
              </div>

              {/* Workshop Benefits */}
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 mt-6">
                <h3 className="text-lg font-bold text-[#F5F5F5] mb-4">Workshop Guarantees</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#B8B8B8]">100% live interaction</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#B8B8B8]">Hands-on projects</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#B8B8B8]">Certificate included</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#B8B8B8]">Recording provided</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#B8B8B8]">Money-back guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-br from-[#161616] via-[#FF6B35]/5 to-[#161616]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
            Ready to Accelerate Your AI Skills?
          </h2>
          <p className="text-xl text-[#B8B8B8] mb-10 leading-relaxed">
            Join our next live workshop and learn AI from industry experts in an interactive, 
            hands-on environment. Limited seats available.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
            <Button size="xl" onClick={() => setSelectedFilter("upcoming")}>
              Book Next Workshop
            </Button>
            
            <Button variant="secondary" size="xl" asChild>
              <Link href="/courses">
                Explore Self-Paced Courses
              </Link>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-[#8A8A8A]">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse"></div>
              Live & Interactive
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Expert Instructors
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Small Class Sizes
            </span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default WorkshopsPage
