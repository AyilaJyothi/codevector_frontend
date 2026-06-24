import { FiPackage, FiGrid, FiLayers, FiArrowDown } from "react-icons/fi";
import styles from "./StatsCards.module.css";

const StatsCards = ({ category, productCount, sortLabel, sortHint = "By id" }) => {
  const categoryLabel = category || "All Products";

  return (
    <div className={styles.grid}>
      <div className={`${styles.card} ${styles.blue}`}>
        <div className={styles.iconWrap}>
          <FiPackage />
        </div>
        <div>
          <div className={styles.value}>200,000+</div>
          <div className={styles.label}>Total Products</div>
          <div className={styles.hint}>And counting</div>
        </div>
      </div>

      <div className={`${styles.card} ${styles.green}`}>
        <div className={styles.iconWrap}>
          <FiGrid />
        </div>
        <div>
          <div className={styles.value}>{categoryLabel}</div>
          <div className={styles.label}>Current Category</div>
          <div className={styles.hint}>8 Categories</div>
        </div>
      </div>

      <div className={`${styles.card} ${styles.purple}`}>
        <div className={styles.iconWrap}>
          <FiLayers />
        </div>
        <div>
          <div className={styles.value}>{productCount}</div>
          <div className={styles.label}>Products Loaded</div>
          <div className={styles.hint}>This page</div>
        </div>
      </div>

      <div className={`${styles.card} ${styles.yellow}`}>
        <div className={styles.iconWrap}>
          <FiArrowDown />
        </div>
        <div>
          <div className={styles.value}>{sortLabel}</div>
          <div className={styles.label}>Current Sort</div>
          <div className={styles.hint}>{sortHint}</div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
