import styles from "./ProductCard.module.css";

const CATEGORY_COLORS = {
  Electronics: styles.catElectronics,
  Books: styles.catBooks,
  Clothing: styles.catClothing,
  Home: styles.catHome,
  Sports: styles.catSports,
  Beauty: styles.catBeauty,
  Toys: styles.catToys,
  Grocery: styles.catGrocery,
};

const formatPrice = (price) => {
  const num = Number(price);
  if (Number.isNaN(num)) return price;
  return num.toLocaleString("en-IN", { maximumFractionDigits: 0 });
};

const formatDate = (dateStr, productId) => {
  if (dateStr) {
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  const base = new Date("2024-01-01");
  base.setDate(base.getDate() + (productId % 365));
  return base.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ProductCard = ({ product }) => {
  const catClass = CATEGORY_COLORS[product.category] || styles.catDefault;
  const imageSrc =
    product.image ||
    `https://picsum.photos/seed/${product.id}/400/300`;

  return (
    <div className={styles.card}>
      <span className={styles.badge}>New</span>

      <div className={styles.imageWrap}>
        <img
          className={styles.image}
          src={imageSrc}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <h3 className={styles.title}>{product.name}</h3>

      <span className={`${styles.category} ${catClass}`}>
        {product.category}
      </span>

      <div className={styles.price}>₹{formatPrice(product.price)}</div>

      <div className={styles.meta}>
        <span>ID: {product.id}</span>
        <span>Created: {formatDate(product.created_at, product.id)}</span>
        <span>
          Updated: {formatDate(product.updated_at || product.created_at, product.id + 7)}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;
