"use client";

import { useMemo, useState } from "react";
import {
  aggregatedTechnologyShowcase,
  portfolioCategories,
  type PortfolioCategoryId,
  type PortfolioItem,
  type PortfolioKind,
} from "@/data/portfolio";
import PortfolioCard from "./PortfolioCard";
import styles from "./Portfolio.module.css";

type PortfolioCatalogProps = {
  items: readonly PortfolioItem[];
};

type KindFilter = "all" | PortfolioKind;

export default function PortfolioCatalog({ items }: PortfolioCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | PortfolioCategoryId
  >("all");
  const [activeKind, setActiveKind] = useState<KindFilter>("all");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesKind = activeKind === "all" || item.kind === activeKind;
      const matchesCategory =
        activeCategory === "all" || item.categories.includes(activeCategory);
      return matchesKind && matchesCategory;
    });
  }, [items, activeCategory, activeKind]);

  const projectCount = items.filter((i) => i.kind === "project").length;
  const caseStudyCount = items.filter((i) => i.kind === "case-study").length;

  return (
    <>
      <section className={styles.catalogControls} aria-label="Filter portfolio">
        <div className={styles.kindFilterRow} role="group" aria-label="Filter by type">
          <button
            aria-pressed={activeKind === "all"}
            className={
              activeKind === "all"
                ? `${styles.filterChip} ${styles.filterChipActive}`
                : styles.filterChip
            }
            onClick={() => setActiveKind("all")}
            type="button"
          >
            All work ({items.length})
          </button>
          <button
            aria-pressed={activeKind === "project"}
            className={
              activeKind === "project"
                ? `${styles.filterChip} ${styles.filterChipActive}`
                : styles.filterChip
            }
            onClick={() => setActiveKind("project")}
            type="button"
          >
            Software &amp; AI projects ({projectCount})
          </button>
          <button
            aria-pressed={activeKind === "case-study"}
            className={
              activeKind === "case-study"
                ? `${styles.filterChip} ${styles.filterChipActive}`
                : styles.filterChip
            }
            onClick={() => setActiveKind("case-study")}
            type="button"
          >
            Professional case studies ({caseStudyCount})
          </button>
        </div>

        <div
          className={styles.categoryFilterRow}
          role="group"
          aria-label="Filter by category"
        >
          <button
            aria-pressed={activeCategory === "all"}
            className={
              activeCategory === "all"
                ? `${styles.categoryPill} ${styles.categoryPillActive}`
                : styles.categoryPill
            }
            onClick={() => setActiveCategory("all")}
            type="button"
          >
            All categories
          </button>
          {portfolioCategories.map((category) => (
            <button
              aria-pressed={activeCategory === category.id}
              className={
                activeCategory === category.id
                  ? `${styles.categoryPill} ${styles.categoryPillActive}`
                  : styles.categoryPill
              }
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>

        <p className={styles.catalogCount} aria-live="polite">
          Showing {filteredItems.length} of {items.length} entries
          {activeCategory !== "all" || activeKind !== "all" ? (
            <>
              {" · "}
              <button
                className={styles.resetFilterBtn}
                onClick={() => {
                  setActiveCategory("all");
                  setActiveKind("all");
                }}
                type="button"
              >
                Reset filters
              </button>
            </>
          ) : null}
        </p>
      </section>

      {filteredItems.length > 0 ? (
        <div className={styles.projectGrid}>
          {filteredItems.map((item, idx) => (
            <PortfolioCard
              indexLabel={String(idx + 1).padStart(2, "0")}
              item={item}
              key={item.slug}
              priority={idx < 2}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyFilterState}>
          <p>No projects match this combination of filters.</p>
          <button
            className={styles.secondaryButton}
            onClick={() => {
              setActiveCategory("all");
              setActiveKind("all");
            }}
            type="button"
          >
            <span>Show all work</span>
          </button>
        </div>
      )}

      <section
        aria-labelledby="tech-showcase-heading"
        className={styles.techShowcaseSection}
      >
        <div className={styles.techShowcaseHeader}>
          <p className={styles.eyebrow}>Technology breadth</p>
          <h2 id="tech-showcase-heading">
            Technologies &amp; platforms used across these projects and roles.
          </h2>
          <p>
            This overview reflects the breadth of tools, APIs, databases, and
            marketing platforms I have worked with hands-on—ranging from
            production marketing systems to AI-assisted software builds—without
            claiming deep specialist mastery of every single stack item.
          </p>
        </div>

        <div className={styles.techShowcaseGrid}>
          {aggregatedTechnologyShowcase.map((group) => (
            <article className={styles.techGroupCard} key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className={styles.techPillList}>
                {group.items.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
