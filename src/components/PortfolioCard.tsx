import Image from "next/image";
import Link from "next/link";
import { getCategoryLabel, type PortfolioItem } from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";
import styles from "./Portfolio.module.css";

type PortfolioCardProps = {
  item: PortfolioItem;
  indexLabel?: string;
  priority?: boolean;
};

export default function PortfolioCard({
  item,
  indexLabel,
  priority = false,
}: PortfolioCardProps) {
  const isCaseStudy = item.kind === "case-study";

  return (
    <article className={styles.projectCard}>
      <Link
        aria-label={`${item.name} — ${isCaseStudy ? "read case study" : "view project details"}`}
        className={styles.projectMediaLink}
        href={`/portfolio/${item.slug}`}
      >
        <div className={styles.projectMediaFrame}>
          <Image
            alt={item.coverImage.alt}
            className={styles.projectMediaImage}
            fetchPriority={priority ? "high" : undefined}
            height={item.coverImage.height}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 680px) 92vw, (max-width: 1020px) 46vw, 360px"
            src={item.coverImage.src}
            width={item.coverImage.width}
          />
          <div className={styles.projectMediaOverlay}>
            <span
              className={
                isCaseStudy ? styles.badgeCaseStudy : styles.badgeStatus
              }
            >
              {item.status}
            </span>
            {item.videoPreview ? (
              <span className={styles.badgeVideo}>Video demo</span>
            ) : null}
          </div>
        </div>
      </Link>

      <div className={styles.projectBody}>
        <div className={styles.projectTopline}>
          <span>{indexLabel ?? (isCaseStudy ? "Case study" : "Project")}</span>
          <span>{item.eyebrow}</span>
        </div>

        <h3 className={styles.projectTitle}>
          <Link href={`/portfolio/${item.slug}`}>{item.name}</Link>
        </h3>

        <p className={styles.projectSummary}>{item.shortDescription}</p>

        <div className={styles.projectTags}>
          {item.categories.map((cat) => (
            <span key={cat}>{getCategoryLabel(cat)}</span>
          ))}
        </div>

        <div className={styles.projectFooter}>
          <Link
            className={styles.projectLink}
            href={`/portfolio/${item.slug}`}
          >
            {isCaseStudy ? "Read case study" : "View project details"}
            <span>
              <ArrowRightIcon />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
