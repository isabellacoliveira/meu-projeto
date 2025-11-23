import { useEffect, useState } from "react";
import styles from "./styles.module.css";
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

  const objetivos = content?.data.find(
    (item) => item.project === "Nossos Objetivos"
  );

  return (
    <div className={styles["goals-container"]}>
      <h2 className={styles["goals-title"]}>
        {content?.title || "Nossos Objetivos_"}
      </h2>

      <div className={styles.objectives}>
        {content?.centralMessage && (
          <div className={styles["central-message"]}>
            <p>
              <span className={styles.white}>{content.centralMessage.white1}</span>{" "}
              <span className={styles.orange}>{content.centralMessage.orange1}</span>
              <br />
              <span className={styles.white}>{content.centralMessage.white2}</span>{" "}
              <span className={styles.orange}>{content.centralMessage.orange2}</span>
            </p>
          </div>
        )}

        {objetivos && (
          <div className={styles["goals-highlight"]}>
            <h3 className={styles["highlight-title"]}>{objetivos.project}</h3>
            <ul>
              {objetivos.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={styles["goals-list"]}>
        {content?.data
          .filter((item) => item.project !== "Nossos Objetivos")
          .map((item, index) => (
            <div className={styles["goal-item"]} key={index}>
              <div>
                <h3>
                  {item.project ||
                    item.certification ||
                    item.position ||
                    "Objetivo"}
                </h3>

                <ul>
                  {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>

                <ul>
                  Número de pessoas certificadas com a iniciativa:
                  <li>AWS Cloud Practitioner</li>
                </ul>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
