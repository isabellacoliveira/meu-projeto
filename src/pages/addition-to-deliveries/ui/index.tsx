import { useEffect, useState } from "react";
import "./styles.css";
import { AdditionToDeliveriesItem } from "../interface/addition-to-deliveries.interface";
import { content } from "../../../data/content";

export function AdditionToDeliveries() {
  const [timeline, setTimeline] = useState<AdditionToDeliveriesItem[]>([]);

  useEffect(() => {
    setTimeline(content.addition_deliveries.data);
  }, []);

  const objetivos = timeline.find(
    (item) => item.project === "Nossos Objetivos"
  );

  return (
    <div className="goals-container">
      <h2 className="goals-title">
        {content.addition_deliveries?.title || "Nossos Objetivos_"}
      </h2>

      <div className="objectives">
        {/* Card especial central - frase principal */}
        <div className="central-message">
          <p>
            <span className="white">Ser</span>{" "}
            <span className="orange">Excelente</span> <br />
            <span className="white">como</span>{" "}
            <span className="orange">engenheira(o)</span>
          </p>
        </div>

        {/* Painel destacado dos objetivos principais */}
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


      {/* Restante da timeline */}
      <div className="goals-list">
        {timeline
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
