import { useEffect, useState } from "react";
import "./styles.css";
import { content } from "../../../../data/content";
import { CareerItem } from "../interface/professional-timeline.interface";

export function ProfessionalTimeline() {
  const [careerTimeline, setCareerTimeline] = useState<CareerItem[]>([]);

  useEffect(() => {
    setCareerTimeline(content.professional_timeline.career);
  }, []);

  return (
    <>
      <div className="content">
        <h2>{content.professional_timeline.title}</h2>
        <div className="timeline">
          {careerTimeline.map((item) => (
            <div className="timeline-item" key={item.identificator}>
              <div className="timeline-marker">
                <span className="timeline-year">{item.year}</span>
              </div>

              <div className="timeline-content">
                <h3>{item.position}</h3>
                <p className="company">{item.company}</p>

                <ul>
                  {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>

                <div className="icons">
                  {item.technologies.map((tech) => (
                    <div key={tech.identificator} className="tech">
                      <img
                        src={
                          tech.image ||
                          `/assets/${tech.description.toLowerCase()}.svg`
                        }
                        alt={tech.description}
                        className="tech-icon"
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
    </>
  );
}
