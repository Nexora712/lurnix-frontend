import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      // Colors based on actual component usage from globals.css
      colors: {
        // Background colors - used extensively across all components
        'bg-primary': '#0A0A0A',
        'bg-secondary': '#161616', 
        'bg-tertiary': '#222222',
        
        // Text colors - primary hierarchy used in all text elements
        'text-primary': '#F5F5F5',
        'text-secondary': '#B8B8B8',
        'text-muted': '#8A8A8A',
        
        // Brand accent colors - used in buttons, highlights, and CTAs
        'accent-primary': '#00D4AA',   // Primary CTA buttons, links, highlights
        'accent-secondary': '#FF6B35', // Secondary actions, warnings, orange elements
        'accent-tertiary': '#3B82F6',  // Trust elements, advanced level badges
        
        // Interactive element colors
        'border-subtle': '#2A2A2A',    // Card borders, dividers
        'border-focus': '#404040',     // Focus states, hover borders
        'hover-bg': '#1A1A1A',         // Hover backgrounds
        
        // Semantic colors for components
        success: '#00D4AA',
        warning: '#FF6B35', 
        error: '#FF6B35',
        info: '#3B82F6',
        
        // Glass morphism effects
        'glass-bg': 'rgba(22, 22, 22, 0.8)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
      },
      
      // Font families based on layout.tsx and design system
      fontFamily: {
        'inter': ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        'roboto': ['var(--font-roboto)', 'Roboto', 'system-ui', 'sans-serif'],
        'poppins': ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        'caveat': ['var(--font-caveat)', 'Caveat', 'cursive'],
        'indie-flower': ['var(--font-indie-flower)', 'Indie Flower', 'cursive'],
        
        // Semantic font assignments
        'heading': ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        'body': ['var(--font-roboto)', 'Roboto', 'system-ui', 'sans-serif'],
        'display': ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        'handwriting': ['var(--font-caveat)', 'Caveat', 'cursive'],
      },
      
      // Spacing scale used across components
      spacing: {
        '18': '4.5rem',    // 72px
        '88': '22rem',     // 352px  
        '128': '32rem',    // 512px
        '144': '36rem',    // 576px
      },
      
      // Border radius - consistent with component usage
      borderRadius: {
        'sm': '0.375rem',   // 6px - small elements
        'DEFAULT': '0.5rem', // 8px - default buttons
        'md': '0.5rem',     // 8px
        'lg': '0.75rem',    // 12px - cards
        'xl': '1rem',       // 16px - large cards
        '2xl': '1.5rem',    // 24px - hero cards
        '3xl': '2rem',      // 32px - special elements
      },
      
      // Box shadows - dark mode optimized
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        'DEFAULT': '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.6)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        
        // Glow effects used in components
        'glow-sm': '0 0 20px rgba(0, 212, 170, 0.3)',
        'glow': '0 0 20px rgba(0, 212, 170, 0.3)',
        'glow-lg': '0 0 40px rgba(0, 212, 170, 0.6)',
        'glow-orange': '0 0 20px rgba(255, 107, 53, 0.3)',
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.3)',
      },
      
      // Animations used across components
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-in-left': 'slideInLeft 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      
      // Custom keyframes
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideUp: {
          'from': { 
            opacity: '0', 
            transform: 'translateY(30px)' 
          },
          'to': { 
            opacity: '1', 
            transform: 'translateY(0)' 
          },
        },
        slideInLeft: {
          'from': { 
            opacity: '0', 
            transform: 'translateX(-30px)' 
          },
          'to': { 
            opacity: '1', 
            transform: 'translateX(0)' 
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 212, 170, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 212, 170, 0.6)' },
        },
      },
      
      // Background gradients
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00D4AA 0%, #3B82F6 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #FF6B35 0%, #00D4AA 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-mesh': `
          radial-gradient(circle at 20% 80%, rgba(0, 212, 170, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(255, 107, 53, 0.1) 0%, transparent 50%)
        `,
      },
      
      // Typography scale
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem', { lineHeight: '1.1' }],
        '9xl': ['8rem', { lineHeight: '1.1' }],
      },
      
      // Screen sizes for responsive design
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      
      // Z-index scale
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      
      // Backdrop filters
      backdropBlur: {
        'xs': '2px',
        '3xl': '64px',
      },
      
      // Container configuration
      container: {
        center: true,
        padding: {
          'DEFAULT': '1rem',
          'sm': '2rem',
          'lg': '4rem',
          'xl': '5rem',
          '2xl': '6rem',
        },
        screens: {
          'sm': '640px',
          'md': '768px', 
          'lg': '1024px',
          'xl': '1280px',
          '2xl': '1536px',
        },
      },
      
      // Transition durations
      transitionDuration: {
        '75': '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
        '700': '700ms',
        '1000': '1000ms',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
