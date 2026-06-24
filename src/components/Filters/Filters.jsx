import { FiRotateCcw, FiX } from "react-icons/fi";
import styles from "./Filters.module.css";

const CATEGORIES = [
  { value: "", label: "All Products" },
  { value: "Electronics", label: "Electronics" },
  { value: "Clothing", label: "Clothing" },
  { value: "Books", label: "Books" },
  { value: "Home", label: "Home" },
  { value: "Sports", label: "Sports" },
  { value: "Beauty", label: "Beauty" },
  { value: "Toys", label: "Toys" },
  { value: "Grocery", label: "Grocery" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

const Filters = ({
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sort,
  setSort,
  onClear,
}) => {
  const activeFilters = [];

  if (category) {
    activeFilters.push({
      key: "category",
      label: category,
      onRemove: () => setCategory(""),
    });
  }
  if (minPrice) {
    activeFilters.push({
      key: "minPrice",
      label: `Min Price: ₹${minPrice}`,
      onRemove: () => setMinPrice(""),
    });
  }
  if (maxPrice) {
    activeFilters.push({
      key: "maxPrice",
      label: `Max Price: ₹${maxPrice}`,
      onRemove: () => setMaxPrice(""),
    });
  }

  return (
    <div>
      <div className={styles.container}>
        <div className={styles.field}>
          <label className={styles.label}>Category</label>
          <select
            className={styles.select}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Min Price</label>
          <input
            className={styles.input}
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Max Price</label>
          <input
            className={styles.input}
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Sort By</label>
          <select
            className={styles.select}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORT_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <button className={styles.clearBtn} onClick={onClear} type="button">
          <FiRotateCcw />
          Clear Filters
        </button>
      </div>

      {activeFilters.length > 0 && (
        <div className={styles.activeFilters}>
          {activeFilters.map((f) => (
            <span key={f.key} className={styles.tag}>
              {f.label}
              <button
                className={styles.tagRemove}
                onClick={f.onRemove}
                type="button"
                aria-label={`Remove ${f.label}`}
              >
                <FiX />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export { SORT_OPTIONS };
export default Filters;
