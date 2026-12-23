import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/Icons";
import Navigation from "@/components/Navigation";
import ReducedMotionVideo from "@/components/ReducedMotionVideo";
import {
  getCategoryLabel,
  getPortfolioItemBySlug,
  portfolioItems,
} from "@/data/portfolio";
import { siteContent } from "@/data/siteContent";
import styles from "@/components/Portfolio.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioItemBySlug(slug);

  if (!item) {
    return { title: "Project Not Found | Steven Morano" };
  }

  const canonical = `https://www.stevenmorano.com/portfolio/${item.slug}`;

  return {
    title: `${item.name} | Steven Morano`,
    description: item.shortDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: `${item.name} | Steven Morano`,
      description: item.shortDescription,
      images: [
        {
          url: `https://www.stevenmorano.com${item.coverImage.src}`,
          width: item.coverImage.width,
          height: item.coverImage.height,
          alt: item.coverImage.alt,
        },
      ],
    },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getPortfolioItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const currentIndex = portfolioItems.findIndex((p) => p.slug === item.slug);
  const prevItem =
    currentIndex > 0
      ? portfolioItems[currentIndex - 1]
      : portfolioItems[portfolioItems.length - 1];
  const nextItem =
    currentIndex < portfolioItems.length - 1
      ? portfolioItems[currentIndex + 1]
      : portfolioItems[0];

  const isCaseStudy = item.kind === "case-study";

  const implementedGroups = [
    {
      label: "Languages & Frameworks",
      values: item.technical.languagesAndFrameworks,
    },
    {
      label: "Databases & Authentication",
      values: item.technical.databasesAndAuth,
    },
    {
      label: "APIs & Integrations",
      values: item.technical.apisAndIntegrations,
    },
    {
      label: "AI Models & Platforms",
      values: item.technical.aiModelsAndPlatforms,
    },
    {
      label: "Hosting & Infrastructure",
      values: item.technical.hostingAndInfrastructure,
    },
    {
      label: "Automation & Workflows",
      values: item.technical.automationAndWorkflows,
    },
  ].filter((group) => group.values && group.values.length > 0);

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
          <nav aria-label="Breadcrumb" className={styles.detailBreadcrumb}>
            <Link href="/portfolio">
              <ArrowLeftIcon />
              <span>Back to portfolio</span>
            </Link>
          </nav>

          <header className={styles.detailHeader}>
            <div className={styles.detailBadges}>
              <span
                className={
                  isCaseStudy ? styles.badgeCaseStudy : styles.badgeStatus
                }
              >
                {item.status}
              </span>
              <span className={styles.badgeKind}>
                {isCaseStudy
                  ? "Professional case study"
                  : "Independent project"}
              </span>
              <span className={styles.detailEyebrow}>{item.eyebrow}</span>
            </div>

            <h1>{item.name}</h1>
            <p className={styles.detailLead}>{item.shortDescription}</p>

            <div className={styles.detailCategories}>
              {item.categories.map((cat) => (
                <span key={cat}>{getCategoryLabel(cat)}</span>
              ))}
            </div>

            <div className={styles.detailActions}>
              {item.liveDemoUrl ? (
                <a
                  className={styles.primaryButton}
                  href={item.liveDemoUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>Open live demo</span>
                  <span className={styles.buttonIcon}>
                    <ArrowUpRightIcon />
                  </span>
                </a>
              ) : null}

              {item.repoUrl ? (
                <a
                  className={styles.secondaryButton}
                  href={item.repoUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>View repository</span>
                  <span className={styles.buttonIcon}>
                    <ArrowUpRightIcon />
                  </span>
                </a>
              ) : null}

              {item.accessNote ? (
                <p className={styles.detailAccessNote}>{item.accessNote}</p>
              ) : null}
            </div>
          </header>

          <figure className={styles.detailHeroMedia}>
            <div className={styles.detailHeroImageWrap}>
              <Image
                alt={item.coverImage.alt}
                className={styles.detailHeroImage}
                fetchPriority="high"
                height={item.coverImage.height}
                priority
                sizes="(max-width: 680px) 94vw, 1124px"
                src={item.coverImage.src}
                width={item.coverImage.width}
              />
            </div>
            {item.coverImage.caption ? (
              <figcaption className={styles.detailCaption}>
                {item.coverImage.caption}
              </figcaption>
            ) : null}
          </figure>

          <div className={styles.detailContentGrid}>
            <div className={styles.detailNarrativeCol}>
              <section className={styles.detailSection}>
                <p className={styles.microLabel}>Overview</p>
                <h2>Context &amp; scope</h2>
                {item.detailedDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>

              <div className={styles.detailTrio}>
                <article className={styles.detailTrioCard}>
                  <p className={styles.microLabel}>01 · Problem</p>
                  <h3>What needed solving</h3>
                  <p>{item.problem}</p>
                </article>
                <article className={styles.detailTrioCard}>
                  <p className={styles.microLabel}>02 · Solution</p>
                  <h3>How it works</h3>
                  <p>{item.solution}</p>
                </article>
                <article className={styles.detailTrioCard}>
                  <p className={styles.microLabel}>03 · Contribution</p>
                  <h3>My role</h3>
                  <p>{item.myContribution}</p>
                </article>
              </div>

              {item.videoPreview ? (
                <section className={styles.detailSection}>
                  <p className={styles.microLabel}>Interactive walkthrough</p>
                  <h2>Recorded demonstration</h2>
                  <ReducedMotionVideo video={item.videoPreview} />
                </section>
              ) : null}

              {item.screenshots.length > 0 ? (
                <section className={styles.detailSection}>
                  <p className={styles.microLabel}>Additional views</p>
                  <h2>Application screenshots</h2>
                  <div className={styles.detailGallery}>
                    {item.screenshots.map((shot) => (
                      <figure
                        className={styles.detailGalleryItem}
                        key={shot.src}
                      >
                        <div className={styles.detailGalleryImageWrap}>
                          <Image
                            alt={shot.alt}
                            className={styles.detailGalleryImage}
                            height={shot.height}
                            loading="lazy"
                            sizes="(max-width: 680px) 92vw, 720px"
                            src={shot.src}
                            width={shot.width}
                          />
                        </div>
                        {shot.caption ? (
                          <figcaption className={styles.detailCaption}>
                            {shot.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            <aside
              aria-label="Technical breakdown"
              className={styles.detailMetaRail}
            >
              <div className={styles.techRailCard}>
                <p className={styles.eyebrow}>Technical breakdown</p>
                <h2>
                  {isCaseStudy
                    ? "Systems & platforms"
                    : "Implemented in application"}
                </h2>

                <div className={styles.techRailGroups}>
                  {implementedGroups.map((group) => (
                    <div className={styles.techRailGroup} key={group.label}>
                      <h3>{group.label}</h3>
                      <ul>
                        {group.values!.map((val) => (
                          <li key={val}>{val}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.techRailCardMuted}>
                <p className={styles.microLabel}>
                  {isCaseStudy
                    ? "Leadership & execution"
                    : "Development & QA tools"}
                </p>
                <p className={styles.techRailNote}>
                  {isCaseStudy
                    ? "Operational methods used to run and coordinate this program."
                    : "Tools used during development, testing, and iteration (separate from runtime code)."}
                </p>
                <ul className={styles.techPillList}>
                  {item.technical.developmentTools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <nav
            aria-label="More portfolio items"
            className={styles.detailPager}
          >
            <Link
              className={styles.detailPagerCard}
              href={`/portfolio/${prevItem.slug}`}
            >
              <span className={styles.microLabel}>
                <ArrowLeftIcon /> Previous
              </span>
              <strong>{prevItem.name}</strong>
            </Link>
            <Link
              className={`${styles.detailPagerCard} ${styles.detailPagerNext}`}
              href={`/portfolio/${nextItem.slug}`}
            >
              <span className={styles.microLabel}>
                Next <ArrowRightIcon />
              </span>
              <strong>{nextItem.name}</strong>
            </Link>
          </nav>
        </div>
      </main>

      <Footer />
    </>
  );
}
