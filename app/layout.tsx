import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import Navbar from "./components/Navbar";
import { JSX } from "react";
import FloatingThemeSwitcher from "./components/FloatingThemeSwitcher";
import ScrollToTopButton from "./components/ScrollToTopButton";
import { PROFILE_INFO } from "./const/my-profile-info.constant";
import AnimatedSiteBackground from "./components/AnimatedSiteBackground";
import { PORTFOLIO_URL } from "./const/resume.constant";

const { Name, Designation, MetaDescription } = PROFILE_INFO.ProfileInfo;
const pageTitle = `${Name} | ${Designation} | AI-Orchestrated Engineering`;

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_URL),
  title: { default: pageTitle, template: `%s | ${Name}` },
  description: MetaDescription,
  keywords: [
    "Senior Software Engineer",
    "AI-orchestrated development",
    "context engineering",
    ".NET",
    "C#",
    "Angular",
    "React",
    "NestJS",
    "enterprise applications",
  ],
  authors: [{ name: Name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: Name,
    title: pageTitle,
    description: MetaDescription,
    images: [{ url: "/assets/images/Ashikur_Rahman_Nabir.jpg", alt: Name }],
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: MetaDescription,
    images: ["/assets/images/Ashikur_Rahman_Nabir.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: Name,
  jobTitle: Designation,
  url: PORTFOLIO_URL,
  description: MetaDescription,
  worksFor: { "@type": "Organization", name: PROFILE_INFO.ProfileInfo.CurrentCompanyName },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Rajshahi University of Engineering and Technology" },
  sameAs: ["https://www.linkedin.com/in/ashikur-rahmam-nabir-381085a7", "https://github.com/ashike12"],
  knowsAbout: [
    "C#",
    ".NET Core",
    "Angular",
    "React",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Microservices",
    "AI-orchestrated software development",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en" className="theme-one" suppressHydrationWarning>
      <head>
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`(() => {
            try {
              const theme = localStorage.getItem("theme");
              if (theme === "theme-two") {
                document.documentElement.classList.remove("theme-one");
                document.documentElement.classList.add("theme-two");
              } else {
                document.documentElement.classList.remove("theme-two");
                document.documentElement.classList.add("theme-one");
              }
            } catch (error) {
              document.documentElement.classList.add("theme-one");
            }
          })();`}
        </Script>
      </head>
      <body className="relative isolate min-h-screen w-full bg-primary text-primary !overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <AnimatedSiteBackground />
        <Navbar />
        <main>{children}</main>
        <FloatingThemeSwitcher />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
