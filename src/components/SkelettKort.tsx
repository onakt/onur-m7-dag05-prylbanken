// Bonusuppgift: komponent för skelettkort som läggs i skelettlistan

import styles from "./SkelettKort.module.css";

export default function SkelettKort() {
  return (
    <article className={styles.kort} aria-hidden="true">
      <div className={styles.bild}></div>
      <div className={styles.rubrik}></div>
      <div className={styles.text}></div>
      <div className={styles.text}></div>
      <div className={styles.pris}></div>
      <div className={styles.knapp}></div>
    </article>
  );
}

