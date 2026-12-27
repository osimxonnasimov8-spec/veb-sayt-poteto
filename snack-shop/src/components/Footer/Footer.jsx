import { Link } from 'react-router-dom';
import {
  FiShoppingBag,
  FiPhone,
  FiMail,
  FiMapPin,
  FiSend,
  FiInstagram,
} from 'react-icons/fi';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>
              <FiShoppingBag size={18} />
            </span>
            <span>KreativShop</span>
          </Link>
          <p className={styles.desc}>
            Kundalik kayfiyat uchun saralangan snacklar va shirinliklar. Tezkor
            buyurtma va ishonchli yetkazish.
          </p>
          <div className={styles.socials}>
            <a href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram">
              <FiSend size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FiInstagram size={16} />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Sahifalar</h4>
          <Link to="/" className={styles.link}>Katalog</Link>
          <Link to="/wishlist" className={styles.link}>Wishlist</Link>
          <Link to="/cart" className={styles.link}>Savat</Link>
          <Link to="/orders" className={styles.link}>Buyurtmalarim</Link>
        </div>

        <div className={styles.col}>
          <h4 className={styles.heading}>Aloqa</h4>
          <div className={styles.contact}>
            <FiPhone size={15} />
            <span>+998 93 163 08 00</span>
          </div>
          <div className={styles.contact}>
            <FiMail size={15} />
            <span>info@kreativshop.uz</span>
          </div>
          <div className={styles.contact}>
            <FiMapPin size={15} />
            <span>O‘zbekiston, Namangan</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} KreativShop. Barcha huquqlar himoyalangan.</span>
      </div>
    </footer>
  );
}