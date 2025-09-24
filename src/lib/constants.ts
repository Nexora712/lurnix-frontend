import { Course, Workshop, PricingPlan, Testimonial, TeamMember, PlatformStats, NavigationItem } from "@/types"

/**
 * Brand and Platform Constants
 */
export const BRAND = {
  name: "Lurnix",
  tagline: "Master AI Skills for the Future",
  description: "Transform your career with practical, hands-on AI education from industry experts",
  email: "hello@lurnix.com",
  phone: "+91 9876543210",
  address: "Delhi, India & Global Online",
  foundedYear: 2023,
  social: {
    linkedin: "https://linkedin.com/company/lurnix",
    twitter: "https://twitter.com/lurnix",
    youtube: "https://youtube.com/@lurnix",
    instagram: "https://instagram.com/lurnix"
  }
} as const

/**
 * Navigation Constants
 */
export const NAVIGATION: NavigationItem[] = [
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Workshops", href: "/workshops" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" }
]

/**
 * Course Data - Based on actual pricing strategy
 */
export const COURSES: Course[] = [
  // Beginner Level (₹1,999 - ₹2,999)
  {
    id: "ai-ml-basics",
    title: "Introduction to AI & ML",
    description: "Start your AI journey with practical machine learning fundamentals. Perfect for beginners looking to enter the AI field with hands-on projects.",
    price: "1999",
    originalPrice: "3999",
    duration: "8 weeks",
    level: "Beginner",
    rating: 4.8,
    studentsCount: 2847,
    instructor: "Dr. Rajesh Mehta",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    highlights: [
      "Build 5 real AI projects",
      "No coding experience required",
      "Industry certification included",
      "1-on-1 mentor support"
    ],
    imageSrc: "/images/courses/ai-ml-basics.jpg",
    isPopular: true,
    isBestseller: false,
    category: "AI/ML",
    slug: "introduction-to-ai-ml",
    createdAt: "2024-01-15",
    updatedAt: "2025-01-10"
  },
  {
    id: "ai-tools-business",
    title: "AI Tools for Business",
    description: "Master practical AI tools and automation strategies that businesses use to increase productivity and profits by 10x.",
    price: "2499",
    originalPrice: "4999",
    duration: "6 weeks",
    level: "Beginner",
    rating: 4.7,
    studentsCount: 1923,
    instructor: "Priya Agarwal",
    technologies: ["ChatGPT", "Midjourney", "Zapier", "No-Code AI"],
    highlights: [
      "10+ business AI tools",
      "ROI calculation methods",
      "Automation workflows",
      "Real business case studies"
    ],
    imageSrc: "/images/courses/ai-tools-business.jpg",
    isPopular: false,
    isBestseller: true,
    category: "Business",
    slug: "ai-tools-for-business",
    createdAt: "2024-02-01",
    updatedAt: "2025-01-05"
  },
  
  // Intermediate Level (₹3,499 - ₹4,999)
  {
    id: "machine-learning-mastery",
    title: "Machine Learning Mastery",
    description: "Deep dive into advanced ML algorithms, model optimization, and real-world applications for career growth in AI.",
    price: "3999",
    originalPrice: "7999",
    duration: "12 weeks",
    level: "Intermediate",
    rating: 4.9,
    studentsCount: 1456,
    instructor: "Arjun Singh",
    technologies: ["Python", "TensorFlow", "PyTorch", "AWS ML"],
    highlights: [
      "Advanced ML algorithms",
      "Model deployment strategies",
      "Performance optimization",
      "Industry project portfolio"
    ],
    imageSrc: "/images/courses/machine-learning-mastery.jpg",
    isPopular: false,
    isBestseller: false,
    category: "AI/ML",
    slug: "machine-learning-mastery",
    createdAt: "2024-03-01",
    updatedAt: "2024-12-20"
  },
  {
    id: "nlp-essentials",
    title: "Natural Language Processing",
    description: "Build ChatGPT-like applications and master NLP techniques used by top tech companies for text analysis and generation.",
    price: "4499",
    originalPrice: "8999",
    duration: "10 weeks",
    level: "Intermediate",
    rating: 4.8,
    studentsCount: 987,
    instructor: "Dr. Rajesh Mehta",
    technologies: ["Python", "NLTK", "spaCy", "Transformers", "OpenAI API"],
    highlights: [
      "Build chatbots from scratch",
      "Sentiment analysis projects",
      "Text summarization models",
      "API integration techniques"
    ],
    imageSrc: "/images/courses/nlp-essentials.jpg",
    isPopular: false,
    isBestseller: false,
    category: "AI/ML",
    slug: "natural-language-processing",
    createdAt: "2024-04-15",
    updatedAt: "2024-12-15"
  },

  // Advanced Level (₹5,999 - ₹8,999)
  {
    id: "deep-learning-neural-networks",
    title: "Deep Learning & Neural Networks",
    description: "Master advanced deep learning architectures and build production-ready AI systems used by industry leaders.",
    price: "7999",
    originalPrice: "15999",
    duration: "16 weeks",
    level: "Advanced",
    rating: 4.9,
    studentsCount: 564,
    instructor: "Arjun Singh",
    technologies: ["Python", "TensorFlow", "PyTorch", "CUDA", "Docker"],
    highlights: [
      "CNN, RNN, Transformer models",
      "GPU-accelerated training",
      "Production deployment",
      "Research paper implementations"
    ],
    imageSrc: "/images/courses/deep-learning-neural-networks.jpg",
    isPopular: false,
    isBestseller: false,
    category: "AI/ML",
    slug: "deep-learning-neural-networks",
    createdAt: "2024-05-01",
    updatedAt: "2024-12-10"
  }
]

/**
 * Workshop Data - Key Differentiator
 */
export const WORKSHOPS: Workshop[] = [
  {
    id: "weekend-ai-bootcamp",
    title: "Weekend AI Bootcamp",
    description: "Intensive 2-day hands-on workshop covering AI fundamentals with live projects and expert guidance.",
    price: "4999",
    originalPrice: "9999",
    duration: "2 days",
    level: "Beginner",
    date: "2025-02-01",
    time: "09:00 AM - 06:00 PM",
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
    location: "Online",
    type: "bootcamp",
    slug: "weekend-ai-bootcamp"
  },
  {
    id: "corporate-ai-strategy",
    title: "Corporate AI Strategy Workshop",
    description: "Executive-level workshop on implementing AI transformation in organizations. For decision makers and team leads.",
    price: "12999",
    originalPrice: "24999",
    duration: "1 day",
    level: "Advanced",
    date: "2025-02-15",
    time: "10:00 AM - 05:00 PM",
    instructor: "Priya Agarwal",
    maxAttendees: 25,
    currentAttendees: 18,
    technologies: ["AI Strategy", "ROI Analysis", "Change Management"],
    highlights: [
      "AI implementation roadmap",
      "Cost-benefit analysis",
      "Team training strategies",
      "Executive networking"
    ],
    imageSrc: "/images/workshops/corporate-ai-strategy.jpg",
    isLive: true,
    location: "Delhi",
    type: "corporate",
    slug: "corporate-ai-strategy-workshop"
  }
]

/**
 * Pricing Plans - Complete Strategy
 */
export const PRICING_PLANS: PricingPlan[] = [
  // Individual Course Access
  {
    id: "individual-course",
    type: "individual",
    title: "Individual Course",
    subtitle: "Perfect for focused learning",
    price: "1999",
    originalPrice: "3999",
    billingPeriod: "Lifetime Access",
    description: "Access to any single course with lifetime updates and community support.",
    features: [
      "Lifetime access to course content",
      "All video lectures & resources",
      "Hands-on projects & assignments",
      "Community forum access",
      "Mobile app access",
      "Certificate of completion",
      "30-day money-back guarantee"
    ],
    limitations: [
      "Access to only one course",
      "No bundle discounts",
      "Standard support only"
    ],
    buttonText: "Choose Course",
    buttonVariant: "secondary",
    isPopular: false,
    isBestValue: false,
    discount: "50%"
  },
  
  // Professional AI Bundle - Most Popular
  {
    id: "professional-bundle",
    type: "bundle",
    title: "Professional AI Bundle",
    subtitle: "Most chosen by professionals",
    price: "16999",
    originalPrice: "21495",
    billingPeriod: "Lifetime Access",
    description: "Complete AI education package with intermediate and advanced courses for career transformation.",
    features: [
      "Access to 5 professional courses",
      "All beginner to advanced content",
      "Priority community support",
      "Live Q&A sessions with experts",
      "Career guidance & resume review",
      "LinkedIn profile optimization",
      "Job placement assistance",
      "All future course updates free",
      "30-day money-back guarantee"
    ],
    buttonText: "Start Learning",
    buttonVariant: "primary",
    isPopular: true,
    isBestValue: false,
    discount: "₹4,496",
    coursesIncluded: ["ai-ml-basics", "ai-tools-business", "machine-learning-mastery", "nlp-essentials", "computer-vision"]
  },

  // Complete AI Mastery - Best Value
  {
    id: "complete-mastery",
    type: "bundle",
    title: "Complete AI Mastery",
    subtitle: "Maximum value & savings",
    price: "29999",
    originalPrice: "45992",
    billingPeriod: "Lifetime Access",
    description: "Everything you need to become an AI expert. All courses, workshops, and premium support included.",
    features: [
      "Access to ALL courses (10+)",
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
    buttonVariant: "accent",
    isPopular: false,
    isBestValue: true,
    discount: "₹15,993",
    coursesIncluded: ["all-courses"],
    workshopsIncluded: ["all-workshops"]
  },

  // Enterprise Training
  {
    id: "enterprise",
    type: "enterprise",
    title: "Enterprise Training",
    subtitle: "For teams & organizations",
    price: "Custom",
    billingPeriod: "Annual Contract",
    description: "Tailored AI training solutions for your organization with custom curriculum and dedicated support.",
    features: [
      "Custom curriculum development",
      "On-site or virtual training",
      "Dedicated account manager",
      "Progress tracking & analytics",
      "Team performance dashboards",
      "Integration with your LMS",
      "White-label options available",
      "Flexible pricing models",
      "24/7 priority support",
      "Compliance & certification tracking"
    ],
    buttonText: "Contact Sales",
    buttonVariant: "secondary",
    isPopular: false,
    isBestValue: false
  }
]

/**
 * Testimonials - Real Success Stories
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "priya-sharma-tcs",
    name: "Priya Sharma",
    role: "Data Scientist",
    company: "TCS",
    content: "Lurnix transformed my career completely. The hands-on approach and expert mentorship helped me land my dream AI role with a 40% salary increase.",
    rating: 5,
    image: "/images/testimonials/priya-sharma.jpg",
    courseCompleted: "Machine Learning Mastery",
    verifiedPurchase: true,
    featured: true
  },
  {
    id: "rajesh-kumar-flipkart",
    name: "Rajesh Kumar",
    role: "AI Product Manager",
    company: "Flipkart",
    content: "The practical focus on real-world AI applications sets Lurnix apart. I implemented learnings immediately in my projects and got promoted within 6 months.",
    rating: 5,
    image: "/images/testimonials/rajesh-kumar.jpg",
    courseCompleted: "Professional AI Bundle",
    verifiedPurchase: true,
    featured: true
  },
  {
    id: "ananya-gupta-founder",
    name: "Ananya Gupta",
    role: "Founder",
    company: "AI Startup",
    content: "From beginner to launching my own AI startup - Lurnix provided the complete roadmap and community support I needed to make it happen.",
    rating: 5,
    image: "/images/testimonials/ananya-gupta.jpg",
    courseCompleted: "Complete AI Mastery",
    verifiedPurchase: true,
    featured: true
  }
]

/**
 * Team Members - About Page
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rajesh-mehta",
    name: "Dr. Rajesh Mehta",
    role: "Founder & Chief AI Architect",
    expertise: "15+ years in ML/AI research at IIT Delhi",
    bio: "Former AI Lead at Google India, specializing in production AI systems and neural networks. Published 50+ research papers.",
    image: "/images/team/rajesh-mehta.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/rajesh-mehta-ai",
      twitter: "https://twitter.com/rajesh_ai"
    },
    coursesTeaching: ["ai-ml-basics", "deep-learning-neural-networks"]
  },
  {
    id: "priya-agarwal",
    name: "Priya Agarwal",
    role: "Head of Curriculum & Pedagogy",
    expertise: "AI Education & Corporate Training Expert",
    bio: "Designed AI curricula for Fortune 500 companies, passionate about practical learning methodologies that work.",
    image: "/images/team/priya-agarwal.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/priya-agarwal-edu"
    },
    coursesTeaching: ["ai-tools-business"]
  },
  {
    id: "arjun-singh",
    name: "Arjun Singh",
    role: "Director of Technology",
    expertise: "Full-Stack AI Applications & MLOps",
    bio: "Built AI platforms used by 50M+ users, expert in scalable machine learning infrastructure and deployment.",
    image: "/images/team/arjun-singh.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/arjun-singh-tech",
      github: "https://github.com/arjunsingh-ai"
    },
    coursesTeaching: ["machine-learning-mastery", "deep-learning-neural-networks"]
  }
]

/**
 * Platform Statistics
 */
export const PLATFORM_STATS: PlatformStats = {
  totalStudents: 5247,
  totalCourses: 12,
  totalWorkshops: 8,
  averageRating: 4.8,
  completionRate: 89,
  partnerCompanies: 50,
  lastUpdated: "2025-01-20"
}

/**
 * Feature Highlights for Landing Page
 */
export const FEATURES = [
  {
    title: "AI-Focused Curriculum",
    description: "Specialized courses designed specifically for AI and machine learning, not generic programming content.",
    icon: "brain"
  },
  {
    title: "Hands-On Projects",
    description: "Build real AI applications you can showcase to employers. Portfolio-ready projects with industry relevance.",
    icon: "code"
  },
  {
    title: "Industry Certifications",
    description: "Earn recognized credentials that employers value. Boost your employability with verified AI skills.",
    icon: "certificate"
  },
  {
    title: "Live Expert Workshops",
    description: "Learn directly from industry experts in live, interactive sessions. Get your questions answered in real-time.",
    icon: "video"
  },
  {
    title: "Community Support",
    description: "Join a thriving community of AI professionals. Network, collaborate, and grow together in your AI journey.",
    icon: "users"
  },
  {
    title: "Always Updated",
    description: "Curriculum constantly updated with latest AI tools and trends. Stay ahead of the rapidly evolving AI landscape.",
    icon: "refresh"
  }
] as const

/**
 * SEO and Meta Constants
 */
export const SEO = {
  defaultTitle: "Lurnix - Master AI Skills for the Future",
  defaultDescription: "Transform your career with practical, hands-on AI education from industry experts. Join 5,000+ professionals mastering AI skills.",
  defaultKeywords: "AI education, machine learning courses, AI training, artificial intelligence, Delhi AI institute, online AI courses",
  defaultImage: "/images/og-image.jpg",
  twitterHandle: "@lurnix"
} as const

/**
 * API Endpoints (for future backend integration)
 */
export const API_ENDPOINTS = {
  courses: "/api/courses",
  workshops: "/api/workshops",
  enrollment: "/api/enrollment",
  newsletter: "/api/newsletter",
  contact: "/api/contact",
  auth: "/api/auth"
} as const

/**
 * Theme and Design Constants
 */
export const THEME = {
  colors: {
    primary: "#00D4AA",
    secondary: "#FF6B35", 
    accent: "#3B82F6",
    background: {
      primary: "#0A0A0A",
      secondary: "#161616",
      tertiary: "#222222"
    },
    text: {
      primary: "#F5F5F5",
      secondary: "#B8B8B8",
      muted: "#8A8A8A"
    },
    border: {
      subtle: "#2A2A2A",
      focus: "#404040"
    }
  },
  fonts: {
    heading: "Inter",
    body: "Roboto",
    handwriting: "Caveat"
  }
} as const
