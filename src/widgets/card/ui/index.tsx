import { Card } from "../interface/card.interface";
import styles from "./styles.module.css";

export function CardDefault({
  year,
  title,
  description,
  logo,
  image,
  institution,
  children,
}: Card) {
  return (
    <div className={styles["timeline-item"]}>
      {year && (
        <div className={styles["timeline-marker"]}>
          <span className={styles["timeline-year"]}>{year}</span>
        </div>
      )}

      <div className={styles["timeline-content"]}>
        <h3>{title}</h3>

        {description &&
          description.split("\n").map((line, index) => (
            <p key={index}>{line}</p>
          ))}

        {children}

        {(logo || image) && (
          <div className={styles.icons}>
            <img
              src={logo || image}
              alt={institution || "Imagem ilustrativa"}
              className={styles["tech-icon"]}
            />
          </div>
        )}
      </div>
    </div>
  );
}
