import About from "@/components/About";
import Connect from "@/components/Connect";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Proof from "@/components/Proof";
import { siteContent } from "@/data/siteContent";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.stevenmorano.com/#website",
      url: "https://www.stevenmorano.com/",
      name: "Steven Morano",
      description:
        "Marketing leader with 12+ years of experience across growth, marketing operations, ecommerce, paid acquisition, CRM, automation, analytics, and AI-assisted technology.",
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.stevenmorano.com/#profile",
      url: "https://www.stevenmorano.com/",
      name: "Steven Morano | Growth Marketing, Marketing Operations & AI",
      description:
        "Marketing leader with 12+ years of experience across growth, marketing operations, ecommerce, paid acquisition, CRM, automation, analytics, and AI-assisted technology.",
      isPartOf: {
        "@id": "https://www.stevenmorano.com/#website",
      },
      mainEntity: {
        "@id": "https://www.stevenmorano.com/#person",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://www.stevenmorano.com/#person",
      name: "Steven Morano",
      url: "https://www.stevenmorano.com/",
      image: "https://www.stevenmorano.com/images/steven-morano.png",
      email: `mailto:${siteContent.identity.email}`,
      jobTitle: "Growth Marketing & Marketing Operations Leader",
      description:
        "Marketing leader with 12+ years of experience across growth, marketing operations, ecommerce, paid acquisition, CRM, automation, analytics, and AI-assisted technology.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Westchester",
        addressRegion: "NY",
        addressCountry: "US",
      },
      knowsAbout: [
        "Marketing operations",
        "Marketing strategy",
        "Customer relationship management",
        "Marketing automation",
        "Paid media",
        "Ecommerce",
        "Artificial intelligence",
        "AI-assisted product development",
      ],
      sameAs: [
        "https://www.linkedin.com/in/stevenmorano/",
        "https://github.com/stevenmorano",
        "https://x.com/SteveMorano",
        "https://smart.stevenmorano.com/",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navigation
        email={siteContent.identity.email}
        items={siteContent.navigation}
      />
      <main id="main-content">
        <Hero />
        <Proof />
        <Experience />
        <Projects />
        <About />
        <Connect />
      </main>
      <Footer />
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
    </>
  );
}
