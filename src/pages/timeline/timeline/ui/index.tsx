import { useState } from "react";
import { ProfessionalTimeline } from "../../profissional/ui";
import { ItauTimeline } from "../../itau/ui";
import { AcademicTimeline } from "../../academic/ui";
import styles from "./styles.module.css";

export function Timeline() {
  const [selected, setSelected] = useState<"itau" | "professional" | "academic">("itau");

  const renderTimeline = () => {
    switch (selected) {
      case "itau":
        return <ItauTimeline />;
      case "professional":
        return <ProfessionalTimeline />;
      case "academic":
        return <AcademicTimeline />;
      default:
        return null;
    }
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
          className={`${styles.filterButton} ${selected === "professional" ? styles.active : ""}`}
          onClick={() => setSelected("professional")}
        >
          Profissional
        </button>

        <button
          className={`${styles.filterButton} ${selected === "academic" ? styles.active : ""}`}
          onClick={() => setSelected("academic")}
        >
          Acadêmica
        </button>
      </div>

      <div className={styles.timelineArea} data-testid="timeline-area">
        {renderTimeline()}
      </div>{" "}
    </div>
  );
}
