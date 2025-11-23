import { useEffect, useState } from "react";
import { ContentKey } from "../../../entities/ContentKey";
import { ContentService } from "../../../shared/services/content-service/ContentService";
import styles from "./styles.module.css";
import { IntroductionContent } from "../interface/introduction.interface";

const contentService = new ContentService();

function Introduction() {
  const [content, setContent] = useState<IntroductionContent | null>(null);

  useEffect(() => {
    const data = contentService.getContent<IntroductionContent>(
      ContentKey.OTHER_CONTENTS
    );
    if (data) setContent(data);
  }, []);

  return (
    <>
       <div className={styles["intro-box"]}>
        <p className={styles["intro-text"]}>
          {content?.introduction}
        </p>

        <div className={styles["explore-container"]}>
          <button className={styles["explore-button"]}>
            {content?.buttonTitle}
          </button>
        </div>
      </div>
    </>
  );
}

export default Introduction;
