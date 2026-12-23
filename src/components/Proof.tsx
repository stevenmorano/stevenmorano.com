import { siteContent } from "@/data/siteContent";
import SectionFrame from "./SectionFrame";
import styles from "./Portfolio.module.css";

export default function Proof() {
  return (
    <SectionFrame id="proof" label="Career scope" number="01">
      <div className={styles.proofShell}>
        <div className={styles.proofPanel}>
          <div className={styles.proofIntro}>
            <p className={styles.eyebrow}>Verified career scope</p>
            <h2>Experience grounded in budgets, teams, and systems.</h2>
            <p>
              Figures below reflect responsibilities from the full-time roles
              documented in my work history.
            </p>
          </div>

          <div className={styles.proofGrid}>
            {siteContent.proof.map((item) => (
              <article className={styles.proofItem} key={item.label}>
                <strong>{item.value}</strong>
                <h3>{item.label}</h3>
                <p>{item.context}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
