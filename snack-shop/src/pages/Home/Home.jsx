import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiPlus, FiZap, FiCheck, FiHeart } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { useWishlist } from '../../context/WishlistContext';
import styles from './Home.module.css';

export default function Home() {
  const { addToCart } = useCart();
  const { products, settings } = useStore();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Hammasi');
  const [isSwitching, setIsSwitching] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ['Hammasi', ...set];
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      const matchName = !q || (item.title || '').toLowerCase().includes(q);
      const matchCat = category === 'Hammasi' || item.category === category;
      return matchName && matchCat;
    });
  }, [products, search, category]);

  const handleCategoryChange = useCallback(
    (cat) => {
      if (cat === category) return;
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsSwitching(true);
      setCategory(cat);
      timerRef.current = setTimeout(() => {
        setIsSwitching(false);
      }, 280);
    },
    [category]
  );

  const handleAdd = useCallback(
    (item) => {
      addToCart(item, 1);
      setAddedId(item.id);
      setTimeout(() => setAddedId(null), 900);
    },
    [addToCart]
  );

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <FiZap size={15} />
          <span>{settings?.badge || 'Yangi drop • Tezkor yetkazish'}</span>
        </div>
        <h1 className={styles.heroTitle}>
          {settings?.title || 'Kundalik kayfiyat uchun tanlangan mahsulotlar'}
        </h1>
        <p className={styles.heroText}>
          {settings?.subtitle ||
            'Qidiruv, kategoriya filtri va bir bosishda savatga qo‘shish.'}
        </p>
      </section>

      <div className={styles.toolbar}>
        <label className={styles.searchBox}>
          <FiSearch size={17} />
          <input
            type="text"
            placeholder="Mahsulot qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <div className={styles.categories}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`${styles.chip} ${
                category === cat ? styles.chipActive : ''
              }`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isSwitching ? (
        <div className={styles.loaderBox}>
          <span className={styles.spinner} />
          <p>Yuklanmoqda...</p>
        </div>
      ) : filtered.length === 0 ? (
        <p className={styles.empty}>Mos mahsulot topilmadi</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((item) => {
            const isAdded = addedId === item.id;
            const liked = isWishlisted(item.id);

            return (
              <article className={styles.card} key={item.id}>
                <Link to={`/product/${item.id}`} className={styles.media}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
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
                        style={{
                          background: liked ? '#fee2e2' : '#f3f4f6',
                          color: liked ? '#dc2626' : '#111827',
                        }}
                        onClick={() => toggleWishlist(item)}
                        aria-label="Wishlist"
                      >
                        <FiHeart size={16} />
                      </button>

                      <button
                        type="button"
                        className={`${styles.addBtn} ${
                          isAdded ? styles.added : ''
                        }`}
                        onClick={() => handleAdd(item)}
                      >
                        {isAdded ? <FiCheck size={16} /> : <FiPlus size={16} />}
                        <span>{isAdded ? 'Qo‘shildi' : 'Savatga'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}