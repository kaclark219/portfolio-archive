import SectionHeading from "@/components/SectionHeading/SectionHeading";
import Star from "@/components/Star/Star";
import { currently } from "@/data/currently";
import styles from "./Currently.module.scss";

function Currently() {
  return (
    <section id="currently" className={styles.section} data-section="currently">
      <div className={styles.inner}>
        <SectionHeading
          eyebrow="05 · Currently"
          title="Currently"
          whimsy
          accent="red"
        />

        <p className={styles.lede}>
          Things I've been enjoying recently. :D
        </p>

        <ul className={styles.row}>
          {currently.map((item) => (
            <li
              key={item.id}
              className={`${styles.card} ${styles[item.accent]} ${styles[item.id] ?? ""}`}
            >
              <div className={styles.top}>
                <span className="mono-label">{item.label}</span>
                <Star size={14} color="currentColor" />
              </div>

              <div className={styles.media}>
                {item.image && (
                  <div className={styles.imageWrapper}>
                    <img
                      src={item.image}
                      alt={item.value}
                      className={styles.image}
                      loading="lazy"
                    />
                  </div>
                )}
              </div>

              <div className={styles.info}>
                <h3 className="whimsy">{item.value}</h3>
                {item.detail && <p>{item.detail}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Currently;