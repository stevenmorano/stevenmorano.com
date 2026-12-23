import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import PortfolioCatalog from "@/components/PortfolioCatalog";
import { portfolioItems } from "@/data/portfolio";
import { siteContent } from "@/data/siteContent";
import styles from "@/components/Portfolio.module.css";

const pageUrl = "https://www.stevenmorano.com/portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Steven Morano",
  description:
    "Visual portfolio of Steven Morano's AI-assisted applications, business systems, data visualizations, browser utilities, and marketing operations case studies.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: "Portfolio | Steven Morano",
    description:
      "AI-assisted applications, business systems, and verified marketing operations & ecommerce case studies by Steven Morano.",
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${pageUrl}#collection`,
  url: pageUrl,
  name: "Portfolio | Steven Morano",
  description:
    "AI-assisted software projects and professional marketing operations case studies by Steven Morano.",
  isPartOf: {
    "@id": "https://www.stevenmorano.com/#website",
  },
  about: {
    "@id": "https://www.stevenmorano.com/#person",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navigation
        email={siteContent.identity.email}
        items={siteContent.navigation}
      />
      <main className={styles.subpageMain} id="main-content">
        <div className={styles.container}>
          <header className={styles.portfolioHeader}>
            <p className={styles.eyebrow}>Visual portfolio</p>
            <h1>
              Software projects, business tools, and marketing case studies.
            </h1>
            <p className={styles.portfolioHeaderLead}>
              Independent applications are clearly separated from full-time
              employment case studies. Private and in-development builds are
              presented with sanitized demo data and truthful status labels.
            </p>
          </header>

          <PortfolioCatalog items={portfolioItems} />
        </div>
      </main>
      <Footer />
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
        type="application/ld+json"
      />
    </>
  );
}
