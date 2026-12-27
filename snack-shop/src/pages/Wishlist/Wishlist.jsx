import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import styles from '../Home/Home.module.css';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <h1 className={styles.heroTitle} style={{ color: '#111827', margin: 0 }}>
          Wishlist ({wishlist.length})
        </h1>
      </div>

      {wishlist.length === 0 ? (
        <div className={styles.empty}>
          <FiHeart size={28} />
          <p>Hozircha sevimli mahsulotlar yo‘q.</p>
          <Link to="/" className={styles.addBtn}>
            Katalogga o‘tish
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {wishlist.map((item) => (
            <article className={styles.card} key={item.id}>
              <Link to={`/product/${item.id}`} className={styles.media}>
                <img src={item.image} alt={item.title} />
              </Link>
              <div className={styles.body}>
                <span className={styles.category}>{item.category}</span>
                <Link to={`/product/${item.id}`} className={styles.nameLink}>
                  <h3 className={styles.name}>{item.title}</h3>
                </Link>
                <div className={styles.bottom}>
                  <span className={styles.price}>
                    {Number(item.price || 0).toLocaleString()} so‘m
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className={styles.addBtn}
                      onClick={() => addToCart(item, 1)}
                    >
                      <FiShoppingCart size={15} />
                    </button>
                    <button
                      type="button"
                      className={styles.addBtn}
                      style={{ background: '#fee2e2', color: '#dc2626' }}
                      onClick={() => toggleWishlist(item)}
                    >
                      <FiTrash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}