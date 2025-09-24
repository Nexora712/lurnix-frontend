"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const DashboardPage = () => {
  // Mock user data - in real app, this would come from authentication context
  const [user] = React.useState({
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    avatar: "/images/users/priya-sharma.jpg",
    joinedDate: "2024-03-15",
    totalCourses: 3,
    completedCourses: 1,
    certificates: 1,
    studyStreak: 7
  })

  // Mock enrolled courses data
  const [enrolledCourses] = React.useState([
    {
      id: "ai-ml-basics",
      title: "Introduction to AI & ML",
      progress: 100,
      status: "completed",
      completedAt: "2024-12-01",
      certificateUrl: "/certificates/ai-ml-basics-priya-sharma.pdf",
      instructor: "Dr. Rajesh Mehta",
      nextModule: null as string | null,
      timeSpent: 480 // minutes
    },
    {
      id: "machine-learning-mastery",
      title: "Machine Learning Mastery", 
      progress: 65,
      status: "in-progress",
      completedAt: null as string | null,
      certificateUrl: null as string | null,
      instructor: "Arjun Singh",
      nextModule: "Module 8: Deep Learning Fundamentals",
      timeSpent: 320
    },
    {
      id: "ai-tools-business",
      title: "AI Tools for Business",
      progress: 15,
      status: "in-progress", 
      completedAt: null as string | null,
      certificateUrl: null as string | null,
      instructor: "Priya Agarwal",
      nextModule: "Module 2: ChatGPT for Business",
      timeSpent: 45
    }
  ])

  // Mock upcoming workshops
  const [upcomingWorkshops] = React.useState([
    {
      id: "weekend-ai-bootcamp",
      title: "Weekend AI Bootcamp",
      date: "2025-02-01",
      time: "09:00 AM",
      status: "registered",
      location: "Online"
    }
  ])

  // Mock recent activity
  const [recentActivity] = React.useState([
    {
      id: 1,
      type: "course_progress",
      message: "Completed Module 7 in Machine Learning Mastery",
      timestamp: "2025-01-22T10:30:00Z",
      icon: "📚"
    },
    {
      id: 2,
      type: "certificate",
      message: "Earned certificate for Introduction to AI & ML",
      timestamp: "2025-01-20T14:15:00Z",
      icon: "🏆"
    },
    {
      id: 3,
      type: "workshop_registration",
      message: "Registered for Weekend AI Bootcamp",
      timestamp: "2025-01-18T09:00:00Z",
      icon: "🎯"
    },
    {
      id: 4,
      type: "course_enrollment",
      message: "Enrolled in AI Tools for Business",
      timestamp: "2025-01-15T16:45:00Z",
      icon: "✨"
    }
  ])

  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const getTimeAgo = (timestamp: string): string => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    
    const diffInWeeks = Math.floor(diffInDays / 7)
    return `${diffInWeeks}w ago`
  }

  const stats = [
    {
      label: "Courses Enrolled",
      value: user.totalCourses,
      icon: "📚",
      color: "text-[#00D4AA]"
    },
    {
      label: "Courses Completed",
      value: user.completedCourses,
      icon: "✅",
      color: "text-[#00D4AA]"
    },
    {
      label: "Certificates Earned",
      value: user.certificates,
      icon: "🏆",
      color: "text-[#FF6B35]"
    },
    {
      label: "Study Streak",
      value: `${user.studyStreak} days`,
      icon: "🔥",
      color: "text-[#3B82F6]"
    }
  ]

  return (
    <main className="min-h-screen bg-[#0A0A0A] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#F5F5F5] mb-2">
                Welcome back, {user.name.split(' ')[0]}! 👋
              </h1>
              <p className="text-[#B8B8B8]">
                Continue your AI learning journey. You&apos;re doing great!
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="secondary" asChild>
                <Link href="/courses">
                  Browse Courses
                </Link>
              </Button>
              <Button asChild>
                <Link href="/workshops">
                  Join Workshop
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#404040] transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{stat.icon}</span>
                <span className={`text-2xl font-bold ${stat.color}`}>
                  {stat.value}
                </span>
              </div>
              <p className="text-[#B8B8B8] text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Courses Progress */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Continue Learning */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#F5F5F5]">Continue Learning</h2>
                <Button variant="ghost" asChild>
                  <Link href="/courses" className="text-[#00D4AA]">
                    View All Courses
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#404040] transition-colors">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#F5F5F5] mb-1">{course.title}</h3>
                        <p className="text-[#B8B8B8] text-sm">by {course.instructor}</p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium text-[#00D4AA]">
                            {course.progress}% Complete
                          </div>
                          <div className="text-xs text-[#8A8A8A]">
                            {formatTime(course.timeSpent)} studied
                          </div>
                        </div>
                        
                        {course.status === "completed" ? (
                          <Button size="sm" variant="accent" asChild>
                            <a href={course.certificateUrl || "#"} download>
                              Download Certificate
                            </a>
                          </Button>
                        ) : (
                          <Button size="sm" asChild>
                            <Link href={`/courses/${course.id}`}>
                              Continue
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="w-full bg-[#0A0A0A] rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            course.status === "completed" ? "bg-[#00D4AA]" : "bg-[#FF6B35]"
                          }`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Status & Next Module */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {course.status === "completed" ? (
                          <>
                            <div className="w-2 h-2 bg-[#00D4AA] rounded-full"></div>
                            <span className="text-[#00D4AA]">Completed on {formatDate(course.completedAt!)}</span>
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse"></div>
                            <span className="text-[#B8B8B8]">In Progress</span>
                          </>
                        )}
                      </div>
                      
                      {course.nextModule && (
                        <span className="text-[#8A8A8A]">
                          Next: {course.nextModule}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming Workshops */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#F5F5F5]">Upcoming Workshops</h2>
                <Button variant="ghost" asChild>
                  <Link href="/workshops" className="text-[#FF6B35]">
                    Browse Workshops
                  </Link>
                </Button>
              </div>

              {upcomingWorkshops.length > 0 ? (
                <div className="space-y-4">
                  {upcomingWorkshops.map((workshop) => (
                    <div key={workshop.id} className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#FF6B35] transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#F5F5F5] mb-2">{workshop.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-[#B8B8B8]">
                            <div className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>{formatDate(workshop.date)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>{workshop.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                              </svg>
                              <span>{workshop.location}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-[#00D4AA]/20 text-[#00D4AA] rounded-full text-xs font-medium">
                            Registered
                          </span>
                          <Button size="sm" variant="secondary" asChild>
                            <Link href={`/workshops/${workshop.id}`}>
                              View Details
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-[#FF6B35]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-[#FF6B35]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#F5F5F5] mb-2">No Upcoming Workshops</h3>
                  <p className="text-[#B8B8B8] mb-4">Join live workshops to accelerate your AI learning</p>
                  <Button variant="accent" asChild>
                    <Link href="/workshops">
                      Browse Workshops
                    </Link>
                  </Button>
                </div>
              )}
            </section>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            
            {/* Profile Summary */}
            <section>
              <h2 className="text-xl font-bold text-[#F5F5F5] mb-4">Profile</h2>
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#F5F5F5]">{user.name}</h3>
                    <p className="text-[#B8B8B8] text-sm">{user.email}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#B8B8B8]">Member since</span>
                    <span className="text-[#F5F5F5]">{formatDate(user.joinedDate)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#B8B8B8]">Learning streak</span>
                    <span className="text-[#FF6B35] font-medium">🔥 {user.studyStreak} days</span>
                  </div>
                </div>

                <Button variant="secondary" size="sm" className="w-full mt-4">
                  Edit Profile
                </Button>
              </div>
            </section>

            {/* Recent Activity */}
            <section>
              <h2 className="text-xl font-bold text-[#F5F5F5] mb-4">Recent Activity</h2>
              <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="text-lg">{activity.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[#F5F5F5] text-sm leading-relaxed">
                          {activity.message}
                        </p>
                        <p className="text-[#8A8A8A] text-xs mt-1">
                          {getTimeAgo(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button variant="ghost" size="sm" className="w-full mt-4 text-[#00D4AA]">
                  View All Activity
                </Button>
              </div>
            </section>

            {/* Quick Actions */}
            <section>
              <h2 className="text-xl font-bold text-[#F5F5F5] mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button variant="secondary" size="sm" className="w-full justify-start" asChild>
                  <Link href="/courses">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Browse New Courses
                  </Link>
                </Button>
                
                <Button variant="secondary" size="sm" className="w-full justify-start" asChild>
                  <Link href="/workshops">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Join Live Workshop
                  </Link>
                </Button>
                
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Certificates
                </Button>
                
                <Button variant="secondary" size="sm" className="w-full justify-start" asChild>
                  <Link href="/contact">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Get Help & Support
                  </Link>
                </Button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

export default DashboardPage
