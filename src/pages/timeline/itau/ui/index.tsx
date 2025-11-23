import { useEffect, useState } from "react";
import "./styles.css";
import { ContentKey } from "../../../../entities/ContentKey";
import { ItauTimelineContent } from "../interface/itau-timeline.interface";
import { ContentService } from "../../../../shared/services/content-service/ContentService";

const contentService = new ContentService();

export function ItauTimeline() {
  const [timelineContent, setTimelineContent] = useState<ItauTimelineContent>();

  useEffect(() => {
    const data = contentService.getContent<ItauTimelineContent>(ContentKey.ITAU_TIMELINE);
    if (data) setTimelineContent(data);
  }, []);

  return (
    <div className="content">
      <h2>{timelineContent?.title}</h2>

      <div className="timeline">
        {timelineContent?.data.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-marker">
              <span className="timeline-date">{item.date}</span>
            </div>

            <div className="timeline-content">
              <h3>
                {item.position || item.project || item.certification}
              </h3>

              <ul>
                {item.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>

              {item.comunity && (
                <p className="timeline-comunity">
                  <strong>{timelineContent.text}</strong> {item.comunity}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
