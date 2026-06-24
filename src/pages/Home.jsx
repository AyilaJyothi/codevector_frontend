import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import Header from "../components/Header/Header";
import Filters, { SORT_OPTIONS } from "../components/Filters/Filters";
import StatsCards from "../components/StatsCards/StatsCards";
import ProductList from "../components/ProductList/ProductList";
import Pagination from "../components/Pagination/Pagination";
import styles from "./Home.module.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  const [cursorStack, setCursorStack] = useState([null]);
  const [pageIndex, setPageIndex] = useState(0);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const sortLabel =
    SORT_OPTIONS.find((s) => s.value === sort)?.label || "Newest First";

  const sortHint =
    sort === "newest"
      ? "By updated_at"
      : sort === "oldest"
        ? "By id ascending"
        : sort === "price_asc"
          ? "By price ascending"
          : "By price descending";

  const fetchProducts = useCallback(
    async (cursor) => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProducts({
          limit: 20,
          search: debouncedSearch || undefined,
          category: category || undefined,
          minPrice: minPrice || undefined,
          maxPrice: maxPrice || undefined,
          sort,
          cursor: cursor || undefined,
        });
        setProducts(data.products || []);
        setNextCursor(data.nextCursor);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load products");
        if (!cursor) {
          setProducts([]);
          setNextCursor(null);
        }
      } finally {
        setLoading(false);
      }
    },
    [debouncedSearch, category, minPrice, maxPrice, sort]
  );

  useEffect(() => {
    setCursorStack([null]);
    setPageIndex(0);
    setNextCursor(null);
    fetchProducts(null);
  }, [debouncedSearch, category, minPrice, maxPrice, sort, fetchProducts]);

  const handleRefresh = () => {
    setCursorStack([null]);
    setPageIndex(0);
    fetchProducts(null);
  };

  const handleClear = () => {
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
  };

  const handleNext = () => {
    if (!nextCursor || loading) return;
    const newStack = [...cursorStack, nextCursor];
    setCursorStack(newStack);
    setPageIndex((prev) => prev + 1);
    fetchProducts(nextCursor);
  };

  const handlePrevious = () => {
    if (pageIndex === 0 || loading) return;
    const newIndex = pageIndex - 1;
    setPageIndex(newIndex);
    fetchProducts(cursorStack[newIndex]);
  };

  return (
    <div className={styles.page}>
      <div className={styles.stickyBar}>
        <Header
          search={search}
          setSearch={setSearch}
          onRefresh={handleRefresh}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Filters
          category={category}
          setCategory={setCategory}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          sort={sort}
          setSort={setSort}
          onClear={handleClear}
        />
      </div>

      <div className={styles.scrollContent}>
        <StatsCards
          category={category}
          productCount={products.length}
          sortLabel={sortLabel}
          sortHint={sortHint}
        />

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <div className={styles.empty}>{error}</div>
        ) : products.length === 0 ? (
          <div className={styles.empty}>No products found.</div>
        ) : (
          <ProductList products={products} />
        )}

        <Pagination
          count={products.length}
          onNext={handleNext}
          onPrevious={handlePrevious}
          disableNext={!nextCursor || loading}
          disablePrevious={pageIndex === 0 || loading}
        />
      </div>
    </div>
  );
};

export default Home;
