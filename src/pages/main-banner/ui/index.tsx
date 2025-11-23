import styles from "./styles.module.css";
import { ContentService } from "../../../shared/services/content-service/ContentService";
import { useEffect, useState } from "react";
import { MainBannerContent } from "../interface/main-banner.interface";
import { ContentKey } from "../../../entities/ContentKey";

const contentService = new ContentService();

function MainBanner() {
  const [content, setContent] = useState<MainBannerContent | null>(null);

  useEffect(() => {
    const data = contentService.getContent<MainBannerContent>(
      ContentKey.ABOUT_ME
    );
    if (data) {
      setContent(data);
    }
  }, []);

  return (
    <>
      <div className={styles.fundo}>
        <img src={content?.profilePicture} alt="" className={styles.me} />

        <div>
          <p className={styles["typing-text"]}>{content?.name}</p>

          <div className={styles.banners}>
            <p className={styles.cargo}>{content?.position}</p>

            <p className={styles.cargo}>
              {content?.comunity} - {content?.squad}
            </p>

            <p className={styles.cargo}>{content?.init}</p>
          </div>

          <div className={styles.certificacoes}>
            {content?.certifications.map((card, index) => (
              <div className={styles.itens} key={index}>
                <img
                  className={styles.sre}
                  src={card.image}
                  alt={card.description}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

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

export default MainBanner;
