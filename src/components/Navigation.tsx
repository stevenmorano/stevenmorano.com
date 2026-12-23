"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavigationItem } from "@/data/siteContent";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";
import styles from "./Portfolio.module.css";

type NavigationProps = {
  items: readonly NavigationItem[];
  email: string;
};

export default function Navigation({ items, email }: NavigationProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isPortfolioRoute = pathname.startsWith("/portfolio");

  return (
    <header className={styles.navShell}>
      <nav aria-label="Primary navigation" className={styles.navInner}>
        <Link className={styles.brand} href="/">
          <span aria-hidden="true" className={styles.brandMark}>
            SM
          </span>
          <span>Steven Morano</span>
        </Link>

        <div className={styles.desktopNav}>
          {items.map((item) => {
            const isActive =
              item.href === "/portfolio"
                ? isPortfolioRoute
                : item.href === "/" && pathname === "/";
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={styles.navLink}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <a className={styles.navEmail} href={`mailto:${email}`}>
          <span>Email me</span>
          <span className={styles.navArrow}>
            <ArrowUpRightIcon />
          </span>
        </a>

        <div className={styles.mobileNavControls}>
          <Link
            aria-current={isPortfolioRoute ? "page" : undefined}
            className={styles.mobileQuickLink}
            href="/portfolio"
          >
            Portfolio
          </Link>
          <button
            aria-controls="mobile-site-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={styles.mobileMenuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            type="button"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className={styles.mobileMenuPanel} id="mobile-site-menu">
          <ul className={styles.mobileMenuList}>
            <li>
              <Link
                aria-current={pathname === "/" ? "page" : undefined}
                href="/"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            {items.map((item) => {
              const isActive =
                item.href === "/portfolio" ? isPortfolioRoute : false;
              return (
                <li key={item.href}>
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            className={styles.mobileMenuEmail}
            href={`mailto:${email}`}
            onClick={() => setMenuOpen(false)}
          >
            <span>{email}</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      ) : null}
    </header>
  );
}
