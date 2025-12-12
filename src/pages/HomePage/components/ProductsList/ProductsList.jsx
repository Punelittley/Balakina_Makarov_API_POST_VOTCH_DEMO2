import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./ProductsList.module.css";

function ProductsList({ refreshTrigger }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://torguisam.ru/api/product/oksei-all-products"
            );
            setProducts(response.data);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error("Ошибка при загрузке товаров:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [refreshTrigger]); 

    if (loading) return <div className={styles.loading}>Загрузка товаров...</div>;
    if (error) return <div className={styles.error}>Ошибка: {error}</div>;
    if (products.length === 0) return <div className={styles.empty}>Товаров пока нет</div>;

    return (
        <div className={styles.productsListSection}>
            <h2 className={styles.sectionTitle}>Созданные товары</h2>
            <div className={styles.productsGrid}>
                {products.map((product) => (
                    <div key={product.id} className={styles.productCard}>
                        {product.image && (
                            <div className={styles.productImage}>
                                <img src={product.image} alt={product.name} />
                            </div>
                        )}
                        <div className={styles.productInfo}>
                            <h3 className={styles.productName}>{product.name}</h3>
                            {product.price && (
                                <p className={styles.productPrice}>${parseFloat(product.price).toFixed(2)}</p>
                            )}
                            <p className={styles.productDescription}>
                                {product.description && product.description.length > 100
                                    ? product.description.substring(0, 100) + "..."
                                    : product.description || "Нет описания"}
                            </p>
                            <div className={styles.productMeta}>
                                <span className={styles.productId}>ID: {product.id}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className={styles.stats}>
                Всего товаров: <strong>{products.length}</strong>
            </div>
        </div>
    );
}

export default ProductsList;