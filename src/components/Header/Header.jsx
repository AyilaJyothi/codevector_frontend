import { FiSearch, FiRefreshCw, FiShoppingBag } from "react-icons/fi";
import styles from "./Header.module.css";

const Header = ({ search, setSearch, onRefresh, darkMode, setDarkMode }) => {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logoIcon}>
          <FiShoppingBag />
        </div>
        <div>
          <h1 className={styles.title}>Product Browser</h1>
          <p className={styles.subtitle}>Browse 200,000+ Products</p>
        </div>
      </div>

      <div className={styles.searchWrap}>
        <FiSearch className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <button className={styles.refreshBtn} onClick={onRefresh} type="button">
          <FiRefreshCw />
          Refresh
        </button>
        <label className={styles.themeToggle}>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
          />
          <span className={styles.slider} />
        </label>
      </div>
    </header>
  );
};

export default Header;
