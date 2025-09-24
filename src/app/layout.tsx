import type { Metadata } from "next"
import { Inter, Roboto, Poppins, Caveat, Indie_Flower } from "next/font/google"
import Script from "next/script"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { SEO, BRAND } from "@/lib/constants"
import "./globals.css"

// Font optimization with proper fallbacks
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
})

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
})

const indieFlower = Indie_Flower({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-indie-flower",
  display: "swap",
})

// SEO Metadata
export const metadata: Metadata = {
  title: {
    default: SEO.defaultTitle,
    template: `%s | ${BRAND.name}`
  },
  description: SEO.defaultDescription,
  keywords: SEO.defaultKeywords,
  authors: [{ name: BRAND.name, url: "https://lurnix.com" }],
  creator: BRAND.name,
  publisher: BRAND.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://lurnix.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://lurnix.com",
    siteName: BRAND.name,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [
      {
        url: SEO.defaultImage,
        width: 1200,
        height: 630,
        alt: `${BRAND.name} - ${BRAND.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SEO.twitterHandle,
    creator: SEO.twitterHandle,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [SEO.defaultImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
}

// Viewport configuration
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0A0A0A" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${roboto.variable} ${poppins.variable} ${caveat.variable} ${indieFlower.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        
        {/* Structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": BRAND.name,
              "description": BRAND.description,
              "url": "https://lurnix.com",
              "logo": "https://lurnix.com/images/logo.png",
              "foundingDate": BRAND.foundedYear,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Delhi",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": BRAND.phone,
                "email": BRAND.email,
                "contactType": "customer service"
              },
              "sameAs": [
                BRAND.social.linkedin,
                BRAND.social.twitter,
                BRAND.social.youtube,
                BRAND.social.instagram
              ],
              "educationalCredentialAwarded": "Certificate",
              "hasCredential": "AI and Machine Learning Certification",
              "teaches": "Artificial Intelligence, Machine Learning, Data Science"
            })
          }}
        />
      </head>
      
      <body 
        className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-roboto antialiased"
        suppressHydrationWarning
      >
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-[#00D4AA] text-black px-4 py-2 rounded-lg font-medium"
        >
          Skip to main content
        </a>
        
        {/* Site Header - Fixed Navigation */}
        <Header />
        
        {/* Main Content Area */}
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        
        {/* Site Footer */}
        <Footer />
        
        {/* Analytics Scripts - Using Next.js Script component */}
        {process.env.NODE_ENV === "production" && (
          <>
            {/* Google Analytics */}
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'GA_TRACKING_ID', {
                  page_title: document.title,
                  page_location: window.location.href,
                });
              `}
            </Script>
            
            {/* Facebook Pixel */}
            <Script id="facebook-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', 'FACEBOOK_PIXEL_ID');
                fbq('track', 'PageView');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
