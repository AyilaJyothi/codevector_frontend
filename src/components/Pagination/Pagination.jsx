import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./Pagination.module.css";

const Pagination = ({
  count,
  onNext,
  onPrevious,
  disableNext,
  disablePrevious,
}) => {
  return (
    <div className={styles.footer}>
      <span className={styles.count}>
        Showing {count} product{count !== 1 ? "s" : ""}
      </span>

      <div className={styles.nav}>
        <button
          className={styles.prevBtn}
          onClick={onPrevious}
          disabled={disablePrevious}
          type="button"
        >
          <FiChevronLeft />
          Previous
        </button>
        <button
          className={styles.nextBtn}
          onClick={onNext}
          disabled={disableNext}
          type="button"
        >
          Next
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
