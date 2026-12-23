import Link from "next/link";
import { getFeaturedPortfolioItems, portfolioItems } from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";
import PortfolioCard from "./PortfolioCard";
import SectionFrame from "./SectionFrame";
import styles from "./Portfolio.module.css";

export default function Projects() {
  const featured = getFeaturedPortfolioItems();
  const totalCount = portfolioItems.length;

  return (
    <SectionFrame id="projects" label="Portfolio" number="03">
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Featured portfolio</p>
        <h2>Systems, AI-assisted applications, and marketing case studies.</h2>
        <p>
          A curated selection of independent software tools and real marketing
          operations work. Each entry breaks down the problem, architecture, and
          technologies involved.
        </p>
      </div>

      <div className={styles.projectGrid}>
        {featured.map((item, index) => (
          <PortfolioCard
            indexLabel={`0${index + 1}`}
            item={item}
            key={item.slug}
          />
        ))}
      </div>

      <div className={styles.portfolioCtaBar}>
        <div>
          <p className={styles.microLabel}>Full portfolio &amp; technology stack</p>
          <p className={styles.portfolioCtaText}>
            Explore all {totalCount} projects and professional case studies with
            category filters, screenshots, and technical breakdowns.
          </p>
        </div>
        <Link className={styles.primaryButton} href="/portfolio">
          <span>View full portfolio</span>
          <span className={styles.buttonIcon}>
            <ArrowRightIcon />
          </span>
        </Link>
      </div>
    </SectionFrame>
  );
}
