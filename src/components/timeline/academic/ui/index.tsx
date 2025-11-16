import { useEffect, useState } from "react";
import "./styles.css";
import { content } from "../../../../data/content";

interface AcademicItem {
  year: string;
  institution: string;
  logo: string;
  course: string;
  description: string;
}

export function AcademicTimeline() {
  const [academicTimeline, setAcademicTimeline] = useState<AcademicItem[]>([]);

  useEffect(() => {
    setAcademicTimeline(content.academic_background);
  }, []);

  return (
    <>
      <div className="content">
        <h2>Formação Acadêmica</h2>

        <div className="timeline">
          {academicTimeline.map((item, index) => (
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
    </>
  );
}
