import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { content } from "../../../../data/content";
import { CareerItem } from "../interface/professional-timeline.interface";

export function ProfessionalTimeline() {
  const [careerTimeline, setCareerTimeline] = useState<CareerItem[]>([]);

  useEffect(() => {
    setCareerTimeline(content.professional_timeline.career);
  }, []);

  return (
    <div className={styles.content}>
      <h2 className={styles.title}>{content.professional_timeline.title}</h2>

      <div className={styles.timeline}>
        {careerTimeline.map((item) => (
          <div className={styles.timelineItem} key={item.identificator}>
            <div className={styles.timelineMarker}>
              <span className={styles.timelineYear}>{item.year}</span>
            </div>

            <div className={styles.timelineContent}>
              <h3>{item.position}</h3>
              <p className={styles.company}>{item.company}</p>
              <div className={styles.image}>
                <img src={item.companyLogo} alt={item.logoDescription} />
              </div>

              <ul>
                {item.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>

              <div className={styles.icons}>
                {item.technologies.map((tech) => (
                  <div key={tech.identificator} className={styles.tech}>
                    <img
                      src={tech.image}
                      alt={tech.description}
                      className={styles.techIcon}
                    />
                    <span>{tech.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
