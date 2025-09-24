"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const AboutPage = () => {
  const [activeTab, setActiveTab] = React.useState("mission")

  const leadership = [
    {
      name: "Dr. Rajesh Mehta",
      role: "Founder & Chief AI Architect",
      expertise: "15+ years in ML/AI research at IIT Delhi",
      image: "/images/team/rajesh-mehta.jpg",
      bio: "Former AI Lead at Google India, specializing in production AI systems and neural networks."
    },
    {
      name: "Priya Agarwal", 
      role: "Head of Curriculum & Pedagogy",
      expertise: "AI Education & Corporate Training Expert",
      image: "/images/team/priya-agarwal.jpg", 
      bio: "Designed AI curricula for Fortune 500 companies, passionate about practical learning methodologies."
    },
    {
      name: "Arjun Singh",
      role: "Director of Technology",
      expertise: "Full-Stack AI Applications & MLOps",
      image: "/images/team/arjun-singh.jpg",
      bio: "Built AI platforms used by 50M+ users, expert in scalable machine learning infrastructure."
    }
  ]

  const milestones = [
    { year: "2023", event: "Founded Lurnix in Delhi", description: "Started with a vision to democratize AI education" },
    { year: "2024", event: "Launched First AI Courses", description: "Introduction to ML & AI Tools for Business" },
    { year: "2024", event: "1,000+ Students Trained", description: "Reached first major milestone in student impact" },
    { year: "2024", event: "Corporate Partnerships", description: "Training programs with TCS, Wipro, and startups" },
    { year: "2025", event: "5,000+ Community Members", description: "Thriving community of AI professionals and learners" }
  ]

  const values = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: "Practical Focus",
      description: "Every course includes hands-on projects you can immediately apply in real-world scenarios."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Innovation First",
      description: "We stay ahead of AI trends, ensuring our curriculum reflects the latest industry developments."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Community Driven",
      description: "Building a supportive ecosystem where learners, professionals, and experts collaborate."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Quality Assurance",
      description: "Rigorous content review process ensures every course meets industry standards."
    }
  ]

  return (
    <main className="min-h-screen bg-[#0A0A0A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#161616] to-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-12 w-96 h-96 bg-[#00D4AA]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-[#3B82F6]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00D4AA]/10 border border-[#00D4AA]/20 text-[#00D4AA] text-sm font-medium mb-8">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Founded in Delhi • Serving Globally</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-tight mb-8">
              Democratizing AI Education 
              <span className="block bg-gradient-to-r from-[#00D4AA] to-[#3B82F6] bg-clip-text text-transparent">
                for Everyone
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#B8B8B8] max-w-3xl mx-auto leading-relaxed mb-10">
              At Lurnix, we believe artificial intelligence shouldn&apos;t be exclusive to tech giants. 
              We&apos;Sre making world-class AI education accessible to individuals, professionals, 
              and organizations ready to embrace the future.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" asChild>
                <Link href="/courses">
                  Explore Our Courses
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact">
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Tabs */}
      <section className="py-24 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Our Foundation
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto">
              Everything we do is guided by our core mission, vision, and values that put learners first.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex justify-center mb-12">
              <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-2 flex gap-2">
                {[
                  { id: "mission", label: "Mission" },
                  { id: "vision", label: "Vision" },
                  { id: "values", label: "Values" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-[#00D4AA] text-black"
                        : "text-[#B8B8B8] hover:text-[#F5F5F5] hover:bg-[#1A1A1A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-2xl p-8 lg:p-12">
              {activeTab === "mission" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-[#F5F5F5] mb-6">Our Mission</h3>
                  <p className="text-lg text-[#B8B8B8] leading-relaxed">
                    To transform careers and businesses through practical, hands-on AI education that bridges 
                    the gap between academic theory and real-world application. We empower individuals and 
                    organizations with the skills needed to thrive in an AI-driven future.
                  </p>
                </div>
              )}

              {activeTab === "vision" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-[#F5F5F5] mb-6">Our Vision</h3>
                  <p className="text-lg text-[#B8B8B8] leading-relaxed">
                    To be the global leader in AI education, creating a world where artificial intelligence 
                    literacy is as fundamental as traditional literacy. We envision every professional equipped 
                    with AI skills to drive innovation and solve humanity&apos;s greatest challenges.
                  </p>
                </div>
              )}

              {activeTab === "values" && (
                <div>
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-xl flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-[#F5F5F5] mb-6">Our Values</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {values.map((value, index) => (
                      <div key={index} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
                        <div className="text-[#00D4AA] mb-4">
                          {value.icon}
                        </div>
                        <h4 className="text-lg font-semibold text-[#F5F5F5] mb-3">{value.title}</h4>
                        <p className="text-[#B8B8B8] text-sm leading-relaxed">{value.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-gradient-to-br from-[#161616] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Meet Our Leadership
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto">
              Industry experts and educators passionate about making AI accessible to everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <div key={index} className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 hover:border-[#00D4AA] transition-all duration-300 hover:-translate-y-2">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-[#F5F5F5] mb-2">{member.name}</h3>
                  <p className="text-[#00D4AA] font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-[#B8B8B8] mb-4">{member.expertise}</p>
                  <p className="text-sm text-[#8A8A8A] leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Our Journey
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto">
              From a vision in Delhi to impacting thousands of professionals globally.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-[#2A2A2A]"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#00D4AA] rounded-full border-4 border-[#0A0A0A] z-10"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
                      <div className="text-[#00D4AA] font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-[#F5F5F5] font-semibold mb-2">{milestone.event}</h3>
                      <p className="text-[#B8B8B8] text-sm">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#161616] border-t border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">5,000+</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">95%</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Career Growth Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">50+</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Industry Partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">4.8★</div>
              <div className="text-sm lg:text-base text-[#B8B8B8]">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#00D4AA]/5 to-[#0A0A0A]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-[#B8B8B8] mb-10 leading-relaxed">
            Be part of the AI revolution. Connect with thousands of professionals 
            transforming their careers through practical AI education.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="xl" asChild>
              <Link href="/courses">
                Start Your AI Journey
              </Link>
            </Button>
            
            <Button variant="secondary" size="xl" asChild>
              <Link href="/workshops">
                Join a Workshop
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
