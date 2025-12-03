import { useEffect, useState } from "react";
import { LectureItem, LecturesPresentationContent } from "../interface/lectures-presentation.interface";
import { ContentService } from "../../../shared/services/content-service/ContentService";
import { ContentKey } from "../../../entities/ContentKey";
import styles from "./styles.module.css";

const contentService = new ContentService();

export function LecturesPresentation() {
  const [content, setContent] = useState<LecturesPresentationContent>({
    talks_2025_itau: [],
    talks_2025_market: [],
  });

  const [selected, setSelected] = useState<"itau" | "market">("market");

  useEffect(() => {
    const itau = contentService.getContent<LectureItem[]>(ContentKey.TALKS_ITAU);
    const market = contentService.getContent<LectureItem[]>(ContentKey.TALKS_MARKET);

    setContent({
      talks_2025_itau: itau || [],
      talks_2025_market: market || [],
    });
  }, []);

  const renderTalks = () => {
    const talks =
      selected === "itau" ? content.talks_2025_itau : content.talks_2025_market;

    return (
      <div className={styles.timeline}>
        {talks.map((item, index) => (
          <div key={`${selected}-${index}`} className={styles.item}>
            {item.image && <img src={item.image} alt={item.title} />}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        <button
          className={`${styles.filterButton} ${selected === "itau" ? styles.active : ""}`}
          onClick={() => setSelected("itau")}
        >
          Itaú
        </button>

        <button
          className={`${styles.filterButton} ${selected === "market" ? styles.active : ""}`}
          onClick={() => setSelected("market")}
        >
          Mercado
        </button>
      </div>

      <div className={styles.timelineArea}>{renderTalks()}</div>
    </div>
  );
}
