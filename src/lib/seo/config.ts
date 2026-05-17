// Root SEO Configuration File
export const siteConfig = {
  name: "FreeAiConversion",
  shortName: "FreeAiConversion",
  description: "Free online AI tools for PDF conversion, image optimization, code formatting, and more. No login required.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://freeaiconversion.vercel.app",
  ogImage: "/og-image.jpg", // Make sure to add an og-image.jpg to your public folder!
  links: {
    twitter: "https://twitter.com/yourhandle",
    github: "https://github.com/yourhandle",
  },
  creator: "Your Name/Company",
  keywords: [
    "AI tools",
    "free pdf converter",
    "image optimizer",
    "word to pdf",
    "pdf to word",
    "password generator",
    "watermark generator",
    "free online tools"
  ]
};

// Helper function to dynamically generate metadata for any page
export function constructMetadata({
  title = siteConfig.name,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  icons = "/favicon.ico",
  canonical = "/",
  noIndex = false
}: {
  title?: string
  description?: string
  image?: string
  icons?: string
  canonical?: string
  noIndex?: boolean
} = {}) {
  return {
    title: {
      default: title,
      template: `%s | ${siteConfig.name}` // e.g., "PDF to Word | FreeAiConversion"
    },
    description,
    keywords: siteConfig.keywords,
    alternates: {
      canonical: `${siteConfig.url}${canonical}`,
    },
    authors: [
      {
        name: siteConfig.creator,
      }
    ],
    creator: siteConfig.creator,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteConfig.url,
      title,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@yourhandle",
    },
    icons,
    metadataBase: new URL(siteConfig.url),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false
      }
    })
  }
}
