import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiShoppingCart } from 'react-icons/fi';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import styles from './ProductDetail.module.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useStore();
  const { addToCart } = useCart();

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Mahsulot topilmadi</h2>
          <Link to="/" className={styles.backLink}>
            Katalogga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.backBtn}
        onClick={() => navigate(-1)}
      >
        <FiArrowLeft size={16} />
        <span>Orqaga</span>
      </button>

      <div className={styles.card}>
        <div className={styles.media}>
          <img src={product.image} alt={product.title} />
        </div>

        <div className={styles.info}>
          <span className={styles.category}>{product.category || 'Mahsulot'}</span>
          <h1 className={styles.title}>{product.title}</h1>
          <div className={styles.price}>
            {Number(product.price || 0).toLocaleString()} so‘m
          </div>

          <p className={styles.desc}>
            {product.description ||
              'Ushbu mahsulot uchun qo‘shimcha tavsif hali kiritilmagan.'}
          </p>

          <div className={styles.qtyRow}>
            <span>Miqdor:</span>
            <div className={styles.qtyBox}>
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <strong>{qty}</strong>
              <button type="button" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.addBtn} ${added ? styles.added : ''}`}
              onClick={handleAdd}
            >
              {added ? <FiCheck size={18} /> : <FiShoppingCart size={18} />}
              <span>
                {added
                  ? 'Savatga qo‘shildi'
                  : `Savatga qo‘shish (${(Number(product.price || 0) * qty).toLocaleString()} so‘m)`}
              </span>
            </button>

            <Link to="/cart" className={styles.cartLink}>
              Savatga o‘tish
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}