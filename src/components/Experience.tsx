import { siteContent } from "@/data/siteContent";
import SectionFrame from "./SectionFrame";
import styles from "./Portfolio.module.css";

export default function Experience() {
  return (
    <SectionFrame id="experience" label="Experience" number="02">
      <div className={styles.sectionHeading}>
        <p className={styles.eyebrow}>Professional experience</p>
        <h2>
          10+ years across marketing operations, growth, ecommerce, and an
          engineering foundation.
        </h2>
        <p>
          I work best in full-time roles where I can connect strategy, CRM and
          automation architecture, paid acquisition, and hands-on technical
          problem-solving.
        </p>
      </div>

      <div className={styles.careerLayout}>
        <aside className={styles.capabilities}>
          <p className={styles.microLabel}>Core strengths</p>
          {siteContent.capabilities.map((capability) => (
            <article className={styles.capability} key={capability.number}>
              <span>{capability.number}</span>
              <div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            </article>
          ))}
        </aside>

        <div className={styles.timeline}>
          {siteContent.experience.map((experience) => (
            <article className={styles.experienceItem} key={experience.company}>
              <div className={styles.experienceMeta}>
                <span>{experience.period}</span>
                <span className={styles.experienceCompany}>
                  {experience.company}
                </span>
                {experience.companyNote ? (
                  <span className={styles.experienceCompanyNote}>
                    {experience.companyNote}
                  </span>
                ) : null}
              </div>

              <div className={styles.experienceBody}>
                {experience.positions ? (
                  <div className={styles.positionList}>
                    {experience.positions.map((pos) => (
                      <div className={styles.positionItem} key={pos.role}>
                        <div className={styles.positionHeader}>
                          <h3>{pos.role}</h3>
                          <span className={styles.positionPeriod}>
                            {pos.period}
                          </span>
                        </div>
                        <p>{pos.summary}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <h3>{experience.role}</h3>
                    {experience.summary ? <p>{experience.summary}</p> : null}
                  </>
                )}

                {experience.highlight ? (
                  <p className={styles.experienceHighlight}>
                    {experience.highlight}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
