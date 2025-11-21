import style from "./styles.module.css";
import { destaquesData } from "./data/destaques";

export default function Destaques() {
  return (
    <>
      <div className={style.container}>
        {destaquesData.entregasPorSquad.map((entrega, index) => {
          return (
            <div key={index}>
              <div>
                <h2 className={style.squadTitle}>{entrega.squad}</h2>
              </div>

              <div className={style.grid}>
                {entrega.entregas.map((card, index) => (
                  <div className={style.card} key={index}>
                    <img
                      className={style.icon}
                      src={card.imgSrc}
                      alt={card.title}
                    />
                    <h4 className={style.title}>{card.title}</h4>
                    <p className={style.description}>{card.description}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
