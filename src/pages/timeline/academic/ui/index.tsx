import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { ContentKey } from "../../../../entities/ContentKey";
import { AcademicTimelineContent } from "../interface/academic-timeline.interface";
import { ContentService } from "../../../../shared/services/content-service/ContentService";

const contentService = new ContentService();

export function AcademicTimeline() {
  const [academicTimeline, setAcademicTimeline] =
    useState<AcademicTimelineContent>({
      title: "",
      academicItem: [],
    });

  useEffect(() => {
    const data = contentService.getContent<AcademicTimelineContent>(
      ContentKey.ACADEMIC_BACKGROUND
    );
    if (data) setAcademicTimeline(data);
  }, []);

  return (
    <div>
      <div className={styles.content}>
        <h2>{academicTimeline.title}</h2>
      </div>

      <div className={styles.timeline}>
        {academicTimeline.academicItem.map((item, index) => (
          <div className={styles["timeline-item"]} key={index}>
            <div className={styles["timeline-marker"]}>
              <span className={styles["timeline-year"]}>{item.year}</span>
            </div>

            <div className={styles["timeline-content"]}>
              <h3>{item.course}</h3>
              <p className={styles.company}>{item.institution}</p>
              <p>{item.description}</p>

              {item.logo && (
                <div className={styles.icons}>
                  <img
                    src={item.logo}
                    alt={item.institution}
                    className={styles["tech-icon"]}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
