import { useState } from "react";
import style from "./styles.module.css";
import { destaquesData } from "../../../data/destaques";
import { SQUAD_AUTO } from "../../../shared/const/squad.const";

export default function Destaques() {
  const [showEntregas, setShowEntregas] = useState(false);
  const [selectedSquad, setSelectedSquad] = useState(SQUAD_AUTO);
  const [current, setCurrent] = useState(0);

  const realData = destaquesData.realData;
  const totalSlides = realData.length;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const squadsDisponiveis = [
    ...destaquesData.entregasPorSquad.map((s) => s.squad),
  ];

  const entregasFiltradas = destaquesData.entregasPorSquad.filter(
    (entrega) => entrega.squad === selectedSquad
  );

  return (
    <>
      <div>
        <h2 className={style.squadTitle}>{destaquesData.title}</h2>
      </div>

      <div className={style.carouselWrapper}>
        <div className={style.carouselButtons}>
          <button className={style.carouselBtn} onClick={prevSlide}>
            ←
          </button>
        </div>

        <div className={style.carousel}>
          <div
            className={style.carouselInner}
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {realData.map((jornada, index) => (
              <div className={style.carouselItem} key={index}>
                <div className={style.academicCard}>
                  <div className={style.carouselImageBox}>
                    <img
                      src={jornada.img ?? "https://via.placeholder.com/120"}
                      alt={jornada.title}
                      className={style.carouselImage}
                    />
                  </div>

                  <div>
                    <h3 className={style.academicTitle}>{jornada.title}</h3>

                    {jornada.contributions.map((contrib, i) => (
                      <p className={style.academicCompany} key={i}>
                        - {contrib}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={style.carouselButtons}>
          <button className={style.carouselBtn} onClick={nextSlide}>
            →
          </button>
        </div>
      </div>

      <button
        className={style.showButton}
        onClick={() => setShowEntregas((v) => !v)}
      >
        {showEntregas ? "Ocultar entregas" : "Ver todas as entregas"}
      </button>

      {showEntregas && (
        <div>
          <div className={style.filterContainer}>
            <label>Filtrar por Squad:</label>
            <select
              className={style.select}
              value={selectedSquad}
              onChange={(e) => setSelectedSquad(e.target.value)}
            >
              {squadsDisponiveis.map((squad, index) => (
                <option key={index} value={squad}>
                  {squad}
                </option>
              ))}
            </select>
          </div>

          <div className={style.container}>
            {entregasFiltradas.map((entrega, index) => (
              <div key={index}>
                <h2 className={style.squadTitle}>{entrega.squad}</h2>

                <div className={style.grid}>
                  {entrega.entregas.map((card, idx) => (
                    <div className={style.cardModern} key={idx}>
                      <div className={style.cardImageWrapper}>
                        <img
                          className={style.cardImage}
                          src={card.imgSrc}
                          alt={card.title}
                        />
                      </div>
                      <div className={style.cardContent}>
                        <h4 className={style.cardTitle}>{card.title}</h4>
                        <p className={style.cardDescription}>
                          {card.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
