import styles from "./styles.module.css";
import { ContentService } from "../../../shared/services/content-service/ContentService";
import { useEffect, useState } from "react";
import { MainBannerContent } from "../interface/main-banner.interface";
import { ContentKey } from "../../../entities/ContentKey";

const contentService = new ContentService();

function MainBanner() {
  const [content, setContent] = useState<MainBannerContent | null>(null);
  const [nivelCargo, setNivelCargo] = useState("PL");

  useEffect(() => {
    const data = contentService.getContent<MainBannerContent>(
      ContentKey.ABOUT_ME
    );
    if (data) {
      setContent(data);
    }
  }, []);

  const handleCargoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setNivelCargo(selected);

    if (selected === "JR") {
      window.location.href = "https://minhas-entregas-itau.vercel.app/";
    }
  };

  return (
    <>
      <div className={styles.fundo}>
        <img src={content?.profilePicture} alt="" className={styles.me} />

        <div>
          <p className={styles["typing-text"]}>{content?.name}</p>

          <div className={styles.banners}>
            {/* <p className={styles.cargo}>{content?.position}</p> */}

            <div className={styles.cargo}>
              <select
                value={nivelCargo}
                onChange={handleCargoChange}
                className={styles.selectCargo}
              >
                <option value="JR">ANL DE ENGENHARIA DE TI JR</option>
                <option value="PL">ANL DE ENGENHARIA DE TI PL</option>
              </select>
            </div>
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
    </>
  );
}

export default MainBanner;
