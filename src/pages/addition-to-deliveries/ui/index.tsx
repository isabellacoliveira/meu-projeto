import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { AdditionDeliveriesContent } from "../interface/addition-to-deliveries.interface";
import { ContentKey } from "../../../entities/ContentKey";
import { ContentService } from "../../../shared/services/content-service/ContentService";

const contentService = new ContentService();

export function AdditionToDeliveries() {
  const [content, setContent] = useState<AdditionDeliveriesContent | null>(
    null
  );
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const feedbacks = content?.data?.[currentSlide]?.feedbacks;
    if (!feedbacks || feedbacks.length <= 2) return;

    const interval = setInterval(() => {
      setFeedbackSlide((prev) => (prev + 2 >= feedbacks.length ? 0 : prev + 2));
    }, 5000);

    return () => clearInterval(interval);
  }, [content, currentSlide]);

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

  const [feedbackSlide, setFeedbackSlide] = useState(0);

  const renderFeedbackAnimation = () => {
    const feedbacks = content?.data?.[currentSlide]?.feedbacks;
    if (!feedbacks || feedbacks.length === 0) return null;

    const visibleFeedbacks = feedbacks.slice(feedbackSlide, feedbackSlide + 2);

    return (
      <div className={styles.feedbackAnimated}>
        <h4 className={styles.feedbackTitle}>Feedbacks</h4>
        <div className={styles.feedbackGrid}>
          {visibleFeedbacks.map((fb, i) => (
            <div key={i} className={styles.feedbackCard}>
              <p className={styles.feedbackAuthor}>
                <strong>{fb.people}</strong> <span>({fb.date})</span>
              </p>
              <p className={styles.feedbackMessage}>{fb.message}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTalks = () => {
    if (!content) return null;

    const currentItem = content?.data?.[currentSlide];

    const handleDotClick = (index: number) => {
      setCurrentSlide(index);
    };

    return (
      <div className={styles.carouselWrapper}>
        <div className={styles.carouselImageBox}>
          {currentItem.cardIcon && (
            <img
              src={currentItem.cardIcon}
              alt="Imagem do card"
              className={styles.carouselImage}
            />
          )}
        </div>

        <div className={styles.carouselWrapper}>
          <div className={styles.carouselButtons}>
            <button
              className={styles.carouselBtn}
              onClick={() =>
                setCurrentSlide((prev) =>
                  prev === 0 ? content.data.length - 1 : prev - 1
                )
              }
            >
              ←
            </button>

            <button
              className={styles.carouselBtn}
              onClick={() =>
                setCurrentSlide((prev) =>
                  prev === content.data.length - 1 ? 0 : prev + 1
                )
              }
            >
              →
            </button>
          </div>
        </div>

        <div className={styles.carouselCard}>
          <div className={styles.timelineMarker}>
            <span className={styles.timelineDate}>{currentItem?.date}</span>
          </div>

          <div className={styles.cardContentSplit}>
            <div className={styles.leftContent}>
              <h3>{currentItem?.action || currentItem?.project}</h3>

              <div className={styles.timelineRow}>
                {currentItem?.description?.map((desc, i) => {
                  const hasEmoji = /[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(desc);
                  return hasEmoji ? (
                    <div key={i} className={styles.timelineCard}>
                      <p>{desc}</p>
                    </div>
                  ) : (
                    <p key={i} className={styles.timelineIntro}>
                      {desc}
                    </p>
                  );
                })}
              </div>

              {currentItem?.images &&
                currentItem.images.length > 0 &&
                (currentItem?.action === "Organização de Grupo de PDI" ? (
                  <div className={styles.sideBySideWrapper}>
                    <div className={styles.imageRightWrapper}>
                      <img
                        src={currentItem.images[0]}
                        alt={`Imagem relacionada a ${currentItem.action}`}
                        className={styles.imageRight}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className={
                      currentItem?.action === "Ajuda Individual PDI"
                        ? styles.largeImageWrapper
                        : styles.smallImageWrapper
                    }
                  >
                    {currentItem.images.map((imgSrc, index) => (
                      <img
                        key={index}
                        src={imgSrc}
                        alt={`Imagem relacionada a ${currentItem.action}`}
                        className={
                          currentItem?.action === "Ajuda Individual PDI"
                            ? styles.largeImage
                            : styles.smallImage
                        }
                      />
                    ))}
                  </div>
                ))}

              {currentItem?.comunity && (
                <p className={styles.orange}>
                  Participantes: {currentItem.comunity}
                </p>
              )}

              {currentItem?.peopleHelped && (
                <div className={styles.peopleHelped}>
                  <h4>Certificações alcançadas:</h4>
                  <ul>
                    {currentItem.peopleHelped.map((item, i) => (
                      <li key={i}>
                        - <strong>{item.certificate}</strong> –{" "}
                        {item.participants} –{" "}
                        <span className={styles.orange}>{item.percentage}</span>{" "}
                        {item.textExtra}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className={styles.rightFeedbacks}>
              {renderFeedbackAnimation()}
            </div>
          </div>
        </div>

        <div className={styles.carouselDots}>
          {content.data.map((_, index) => (
            <span
              key={index}
              data-testid={`dot-${index}`}
              className={`${styles.dot} ${
                index === currentSlide ? styles.activeDot : ""
              }`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={styles["goals-container"]}>
      <h2 className={styles["goals-title"]}>{content?.title}</h2>

      <div className={styles.objectives}>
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
      {renderTalks()}
    </div>
  );
}
