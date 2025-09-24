"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import CourseCard from "@/components/CourseCard"
import { COURSES } from "@/lib/constants"
import { Course } from "@/types"

const CoursesPage = () => {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedLevel, setSelectedLevel] = React.useState<string>("all")
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [sortBy, setSortBy] = React.useState<string>("popularity")
  const [filteredCourses, setFilteredCourses] = React.useState<Course[]>(COURSES)

  const levels = ["all", "Beginner", "Intermediate", "Advanced"]
  const categories = ["all", "AI/ML", "Data Science", "Business", "Tools"]
  const sortOptions = [
    { value: "popularity", label: "Most Popular" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "newest", label: "Newest First" }
  ]

  const stats = [
    { number: "12+", label: "Expert-Led Courses" },
    { number: "5,247", label: "Active Students" },
    { number: "4.8★", label: "Average Rating" },
    { number: "89%", label: "Completion Rate" }
  ]

  // Filter and sort courses
  React.useEffect(() => {
    let filtered = COURSES.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesLevel = selectedLevel === "all" || course.level === selectedLevel
      const matchesCategory = selectedCategory === "all" || course.category === selectedCategory
      
      return matchesSearch && matchesLevel && matchesCategory
    })

    // Sort courses
    filtered = filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return parseInt(a.price) - parseInt(b.price)
        case "price-high":
          return parseInt(b.price) - parseInt(a.price)
        case "rating":
          return b.rating - a.rating
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "popularity":
        default:
          return (b.studentsCount + (b.isPopular ? 1000 : 0)) - (a.studentsCount + (a.isPopular ? 1000 : 0))
      }
    })

    setFilteredCourses(filtered)
  }, [searchQuery, selectedLevel, selectedCategory, sortBy])

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedLevel("all")
    setSelectedCategory("all")
    setSortBy("popularity")
  }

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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span>Master AI Skills • Transform Your Career</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-tight mb-8">
              AI & Machine Learning
              <span className="block bg-gradient-to-r from-[#00D4AA] to-[#3B82F6] bg-clip-text text-transparent">
                Courses
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#B8B8B8] max-w-3xl mx-auto leading-relaxed mb-10">
              From beginner-friendly introductions to advanced deep learning, our expert-led courses 
              provide hands-on experience with the latest AI technologies and real-world projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#courses">
                  Explore All Courses
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/workshops">
                  Join Live Workshop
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

      {/* Search and Filters */}
      <section className="py-12 bg-[#0A0A0A]" id="courses">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-2xl p-6 mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-end">
              
              {/* Search Input */}
              <div className="flex-1">
                <Input
                  placeholder="Search courses, instructors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  }
                />
              </div>

              {/* Level Filter */}
              <div className="min-w-[150px]">
                <label className="text-sm font-medium text-[#F5F5F5] block mb-2">
                  Difficulty Level
                </label>
                <select
                  className="flex h-11 w-full rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 focus-visible:outline-none focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level === "all" ? "All Levels" : level}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="min-w-[150px]">
                <label className="text-sm font-medium text-[#F5F5F5] block mb-2">
                  Category
                </label>
                <select
                  className="flex h-11 w-full rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 focus-visible:outline-none focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Filter */}
              <div className="min-w-[180px]">
                <label className="text-sm font-medium text-[#F5F5F5] block mb-2">
                  Sort By
                </label>
                <select
                  className="flex h-11 w-full rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-2 text-sm text-[#F5F5F5] transition-all duration-200 focus-visible:outline-none focus-visible:border-[#00D4AA] focus-visible:ring-2 focus-visible:ring-[#00D4AA]/20"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              <Button 
                variant="secondary" 
                size="default"
                onClick={clearFilters}
                className="whitespace-nowrap"
              >
                Clear Filters
              </Button>
            </div>

            {/* Active Filters Summary */}
            {(searchQuery || selectedLevel !== "all" || selectedCategory !== "all") && (
              <div className="mt-4 pt-4 border-t border-[#2A2A2A]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-[#B8B8B8]">Active filters:</span>
                  
                  {searchQuery && (
                    <span className="px-3 py-1 bg-[#00D4AA]/20 text-[#00D4AA] rounded-full text-xs">
                      Search: {searchQuery}
                    </span>
                  )}
                  
                  {selectedLevel !== "all" && (
                    <span className="px-3 py-1 bg-[#FF6B35]/20 text-[#FF6B35] rounded-full text-xs">
                      Level: {selectedLevel}
                    </span>
                  )}
                  
                  {selectedCategory !== "all" && (
                    <span className="px-3 py-1 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full text-xs">
                      Category: {selectedCategory}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#F5F5F5]">
                {filteredCourses.length} Course{filteredCourses.length !== 1 ? 's' : ''} Found
              </h2>
              <p className="text-[#B8B8B8] mt-1">
                Practical AI education from industry experts
              </p>
            </div>
            
            {filteredCourses.length > 0 && (
              <div className="hidden sm:block">
                <Button variant="secondary" asChild>
                  <Link href="/pricing">
                    View Bundle Pricing
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  title={course.title}
                  description={course.description}
                  price={course.price}
                  originalPrice={course.originalPrice}
                  duration={course.duration}
                  level={course.level}
                  rating={course.rating}
                  studentsCount={course.studentsCount}
                  instructor={course.instructor}
                  technologies={course.technologies}
                  highlights={course.highlights}
                  imageSrc={course.imageSrc}
                  isPopular={course.isPopular}
                  isBestseller={course.isBestseller}
                />
              ))}
            </div>
          ) : (
            /* No Results State */
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#161616] flex items-center justify-center">
                <svg className="w-12 h-12 text-[#8A8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#F5F5F5] mb-2">No Courses Found</h3>
              <p className="text-[#B8B8B8] mb-6 max-w-md mx-auto">
                We couldn&apos;t find any courses matching your criteria. Try adjusting your filters or search terms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={clearFilters}>
                  Clear All Filters
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/workshops">
                    Browse Workshops
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Learning Paths CTA */}
      <section className="py-24 bg-gradient-to-br from-[#161616] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden">
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00D4AA] rounded-full blur-3xl"></div>
            </div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[#00D4AA] to-[#3B82F6] rounded-xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-6">
                Not Sure Where to Start?
              </h2>
              
              <p className="text-lg text-[#B8B8B8] max-w-2xl mx-auto mb-8">
                Our complete AI mastery bundle includes all courses, live workshops, 
                and personalized mentorship at an incredible value.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <Button size="lg" asChild>
                  <Link href="/pricing">
                    View Bundle Pricing
                  </Link>
                </Button>
                
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/contact">
                    Get Guidance
                  </Link>
                </Button>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-[#8A8A8A]">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Save up to 65%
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
                  Expert support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default CoursesPage
