import { useEffect, useState } from "react";
import "./styles.css";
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
    <div className="content">
      <h2>{academicTimeline.title}</h2>

      <div className="timeline">
        {academicTimeline.academicItem.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-marker">
              <span className="timeline-year">{item.year}</span>
            </div>

            <div className="timeline-content">
              <h3>{item.course}</h3>
              <p className="company">{item.institution}</p>
              <p>{item.description}</p>

              {item.logo && (
                <div className="icons">
                  <img
                    src={item.logo}
                    alt={item.institution}
                    className="tech-icon"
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
