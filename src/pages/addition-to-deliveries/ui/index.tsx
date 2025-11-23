import { useEffect, useState } from "react";
import "./styles.css";
import { AdditionDeliveriesContent } from "../interface/addition-to-deliveries.interface";
import { ContentKey } from "../../../entities/ContentKey";
import { ContentService } from "../../../shared/services/content-service/ContentService";

const contentService = new ContentService();

export function AdditionToDeliveries() {
  const [content, setContent] = useState<AdditionDeliveriesContent | null>(null);

  useEffect(() => {
    const data = contentService.getContent<AdditionDeliveriesContent>(
      ContentKey.ADDITION_DELIVERIES
    );
    if (data) {
      setContent(data);
    }
  }, []);

  const objetivos = content?.data.find((item) => item.project === "Nossos Objetivos");

  return (
    <div className="goals-container">
      <h2 className="goals-title">{content?.title || "Nossos Objetivos_"}</h2>

      <div className="objectives">
        {content?.centralMessage && (
          <div className="central-message">
            <p>
              <span className="white">{content.centralMessage.white1}</span>{" "}
              <span className="orange">{content.centralMessage.orange1}</span> <br />
              <span className="white">{content.centralMessage.white2}</span>{" "}
              <span className="orange">{content.centralMessage.orange2}</span>
            </p>
          </div>
        )}

        {objetivos && (
          <div className="goals-highlight">
            <h3 className="highlight-title">{objetivos.project}</h3>
            <ul>
              {objetivos.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="goals-list">
        {content?.data
          .filter((item) => item.project !== "Nossos Objetivos")
          .map((item, index) => (
            <div className="goal-item" key={index}>
              <div>
                <h3>
                  {item.project || item.certification || item.position || "Objetivo"}
                </h3>
                <ul>
                  {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
                <ul>
                  Número de pessoas certificadas com a iniciativa: 
                  <li>AWS Cloud Pratictioner</li>
                </ul>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
