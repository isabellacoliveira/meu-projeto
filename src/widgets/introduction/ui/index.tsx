import { useEffect, useState } from "react";
import { ContentKey } from "../../../entities/ContentKey";
import { ContentService } from "../../../shared/services/content-service/ContentService";
import styles from "./styles.module.css";
import { IntroductionContent } from "../interface/introduction.interface";
import { useNavigate } from "react-router-dom";

const contentService = new ContentService();

function Introduction() {
  const [content, setContent] = useState<IntroductionContent | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = contentService.getContent<IntroductionContent>(
      ContentKey.OTHER_CONTENTS
    );
    if (data) setContent(data);
  }, []);

  return (
    <>
      <div className={styles["intro-box"]}>
        <p className={styles["intro-text"]}>{content?.introduction}</p>

        <div className={styles["explore-container"]}>
          <button
            className={styles["explore-button"]}
            onClick={() => navigate("/entregas-2025")}
          >
            {content?.buttonTitle}
          </button>
        </div>
      </div>
    </>
  );
}

export default Introduction;
