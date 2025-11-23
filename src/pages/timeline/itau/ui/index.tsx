import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { ContentKey } from "../../../../entities/ContentKey";
import { ItauTimelineContent } from "../interface/itau-timeline.interface";
import { ContentService } from "../../../../shared/services/content-service/ContentService";

const contentService = new ContentService();

export function ItauTimeline() {
  const [timelineContent, setTimelineContent] = useState<ItauTimelineContent>();

  useEffect(() => {
    const data = contentService.getContent<ItauTimelineContent>(
      ContentKey.ITAU_TIMELINE
    );
    if (data) setTimelineContent(data);
  }, []);

  return (
    <div className={styles.content}>
      <h2 className={styles.title}>{timelineContent?.title}</h2>

      <div className={styles.timeline}>
        {timelineContent?.data.map((item, index) => (
          <div className={styles.timelineItem} key={index}>
            <div className={styles.timelineMarker}>
              <span className={styles.timelineDate}>{item.date}</span>
            </div>

            <div className={styles.timelineContent}>
              <h3>
                {item.position || item.project || item.certification}
              </h3>

              <ul>
                {item.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>

              {item.comunity && (
                <p className={styles.timelineComunity}>
                  <strong>{timelineContent?.text}</strong> {item.comunity}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
