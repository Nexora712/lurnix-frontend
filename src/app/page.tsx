import { Hero } from "@/components/Hero"
import { CourseCard } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Placeholder course data based on your pricing strategy
const featuredCourses = [
  {
    title: "Introduction to AI & ML",
    description: "Start your AI journey with practical machine learning fundamentals. Perfect for beginners looking to enter the AI field.",
    price: "1,999",
    duration: "8 weeks",
    level: "Beginner" as const,
    type: "course" as const,
  },
  {
    title: "Machine Learning Mastery", 
    description: "Deep dive into advanced ML algorithms, model optimization, and real-world applications for career growth.",
    price: "3,999",
    duration: "12 weeks", 
    level: "Intermediate" as const,
    type: "course" as const,
  },
  {
    title: "AI Tools for Business",
    description: "Master practical AI tools and automation strategies that businesses use to increase productivity and profits.",
    price: "2,499",
    duration: "6 weeks",
    level: "Beginner" as const,
    type: "course" as const,
  }
]

const featuredWorkshops = [
  {
    title: "Weekend AI Bootcamp",
    description: "Intensive 2-day hands-on workshop covering AI fundamentals with live projects and expert guidance.",
    price: "4,999",
    duration: "2 days",
    level: "Beginner" as const,
    type: "workshop" as const,
  },
  {
    title: "Corporate AI Strategy",
    description: "Executive-level workshop on implementing AI transformation in organizations. For decision makers.",
    price: "12,999",
    duration: "1 day",
    level: "Advanced" as const,
    type: "workshop" as const,
  }
]

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Data Scientist at TCS",
    content: "Lurnix transformed my career completely. The hands-on approach and expert mentorship helped me land my dream AI role.",
    image: "/images/testimonials/priya-sharma.jpg",
    rating: 5
  },
  {
    name: "Rajesh Kumar",
    role: "AI Product Manager at Flipkart", 
    content: "The practical focus on real-world AI applications sets Lurnix apart. I implemented learnings immediately in my projects.",
    image: "/images/testimonials/rajesh-kumar.jpg",
    rating: 5
  },
  {
    name: "Ananya Gupta",
    role: "Founder, AI Startup",
    content: "From beginner to launching my own AI startup - Lurnix provided the complete roadmap and community support I needed.",
    image: "/images/testimonials/ananya-gupta.jpg",
    rating: 5
  }
]

const stats = [
  { number: "5,000+", label: "Students Trained", icon: "👨‍🎓" },
  { number: "95%", label: "Career Growth", icon: "📈" },
  { number: "50+", label: "Industry Partners", icon: "🤝" },
  { number: "4.8/5", label: "Average Rating", icon: "⭐" }
]

const features = [
  {
    title: "AI-Focused Curriculum",
    description: "Specialized courses designed specifically for AI and machine learning, not generic programming content.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    title: "Hands-On Projects",
    description: "Build real AI applications you can showcase to employers. Portfolio-ready projects with industry relevance.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  },
  {
    title: "Industry Certifications",
    description: "Earn recognized credentials that employers value. Boost your employability with verified AI skills.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    )
  },
  {
    title: "Live Expert Workshops",
    description: "Learn directly from industry experts in live, interactive sessions. Get your questions answered in real-time.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    title: "Community Support",
    description: "Join a thriving community of AI professionals. Network, collaborate, and grow together in your AI journey.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    title: "Always Updated",
    description: "Curriculum constantly updated with latest AI tools and trends. Stay ahead of the rapidly evolving AI landscape.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    )
  }
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] to-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Why Choose <span className="text-[#00D4AA]">Lurnix</span>?
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto">
              We&apos;re not just another online learning platform. We&apos;re AI education specialists 
              focused on practical skills that transform careers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-8 hover:border-[#00D4AA] transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="text-[#00D4AA] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#F5F5F5] mb-4 group-hover:text-[#00D4AA] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#B8B8B8] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-24 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Popular AI Courses
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto mb-8">
              Master the most in-demand AI skills with our hands-on courses. 
              Lifetime access, industry projects, and expert support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCourses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link href="/courses">
                View All Courses
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Live Workshops Section */}
      <section className="py-24 bg-gradient-to-br from-[#161616] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Live AI Workshops
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto mb-8">
              Learn from industry experts in intensive, hands-on workshops. 
              Limited seats, maximum impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {featuredWorkshops.map((workshop, index) => (
              <CourseCard key={index} {...workshop} className="md:max-w-lg mx-auto" />
            ))}
          </div>

          <div className="text-center">
            <Button variant="accent" size="lg" asChild>
              <Link href="/workshops">
                Explore All Workshops
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#0A0A0A] border-t border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl lg:text-4xl font-bold text-[#00D4AA] mb-2">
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

      {/* Testimonials Section */}
      <section className="py-24 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
              Success Stories
            </h2>
            <p className="text-lg text-[#B8B8B8] max-w-3xl mx-auto">
              Join thousands of professionals who transformed their careers with Lurnix AI education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-2xl p-8 hover:border-[#00D4AA] transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#FF6B35]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                
                <p className="text-[#B8B8B8] mb-6 leading-relaxed italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#00D4AA] rounded-full flex items-center justify-center text-black font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-[#F5F5F5]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[#8A8A8A]">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A0A0A] via-[#00D4AA]/5 to-[#0A0A0A]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-[#F5F5F5] mb-6">
            Ready to Master AI Skills?
          </h2>
          <p className="text-xl text-[#B8B8B8] mb-10 leading-relaxed">
            Join thousands of professionals who are already transforming their careers with AI. 
            Start your journey today with our expert-led courses and workshops.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="xl" asChild className="min-w-[220px]">
              <Link href="/courses">
                Start Learning Today
              </Link>
            </Button>
            
            <Button variant="secondary" size="xl" asChild className="min-w-[220px]">
              <Link href="/workshops">
                Book Free Workshop
              </Link>
            </Button>
          </div>

          <p className="text-sm text-[#8A8A8A] mt-8">
            🚀 Lifetime access • 💰 30-day money-back guarantee • 🏆 Industry certification
          </p>
        </div>
      </section>
    </main>
  )
}
