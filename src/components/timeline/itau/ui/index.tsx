import { useEffect, useState } from "react";
import "./styles.css";
import { content } from "../../../../data/content";
import { ItauTimelineItem } from "../interface/itau-timeline.interface";

export function ItauTimeline() {
  const [timeline, setTimeline] = useState<ItauTimelineItem[]>([]);

  useEffect(() => {
    setTimeline(content.itau_timeline.data);
  }, []);

  return (
    <div className="content">
      <h2>{content.itau_timeline?.title || "Linha do Tempo Itaú"}</h2>

      <div className="timeline">
        {timeline.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-marker">
              <span className="timeline-date">{item.date}</span>
            </div>

            <div className="timeline-content">
              <h3>
                {item.position ||
                  item.project ||
                  item.certification ||
                  "Evento"}
              </h3>

              <ul>
                {item.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>

              {item.comunity && (
                <p className="timeline-comunity">
                  <strong>Comunidade:</strong> {item.comunity}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
