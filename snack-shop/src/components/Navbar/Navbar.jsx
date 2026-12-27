import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FiShoppingBag,
  FiHome,
  FiShoppingCart,
  FiHeart,
  FiPackage,
  FiShield,
  FiLogIn,
  FiLogOut,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const { totalCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  const mobileClass = ({ isActive }) =>
    isActive ? `${styles.mobileItem} ${styles.mobileActive}` : styles.mobileItem;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>
              <FiShoppingBag size={18} />
            </span>
            <span>KreativShop</span>
          </Link>

          <nav className={styles.nav}>
            <NavLink to="/" end className={navClass}>
              <FiHome size={16} />
              <span>Katalog</span>
            </NavLink>

            <NavLink to="/wishlist" className={navClass}>
              <FiHeart size={16} />
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className={styles.badge}>{wishlistCount}</span>
              )}
            </NavLink>

            <NavLink to="/cart" className={navClass}>
              <FiShoppingCart size={16} />
              <span>Savat</span>
              {totalCount > 0 && (
                <span className={styles.badge}>{totalCount}</span>
              )}
            </NavLink>

            {!isAdmin && (
              <NavLink to="/orders" className={navClass}>
                <FiPackage size={16} />
                <span>Buyurtmalarim</span>
              </NavLink>
            )}
          </nav>

          <div className={styles.userBox}>
            {user ? (
              <>
                {isAdmin && (
                  <NavLink to="/admin" className={styles.adminPill}>
                    <FiShield size={15} />
                    <span>Admin</span>
                  </NavLink>
                )}

                <button
                  type="button"
                  className={styles.logoutBtn}
                  onClick={handleLogout}
                >
                  <FiLogOut size={15} />
                  <span>Chiqish</span>
                </button>
              </>
            ) : (
              <Link to="/login" className={styles.loginBtn}>
                <FiLogIn size={15} />
                <span>Kirish</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {user && (
        <nav className={styles.mobileBar} aria-label="Mobil menyu">
          <NavLink to="/" end className={mobileClass}>
            <FiHome size={20} />
            <span>Katalog</span>
          </NavLink>

          <NavLink to="/wishlist" className={mobileClass}>
            <span className={styles.mobileIconWrap}>
              <FiHeart size={20} />
              {wishlistCount > 0 && (
                <i className={styles.mobileBadge}>{wishlistCount}</i>
              )}
            </span>
            <span>Wishlist</span>
          </NavLink>

          <NavLink to="/cart" className={mobileClass}>
            <span className={styles.mobileIconWrap}>
              <FiShoppingCart size={20} />
              {totalCount > 0 && (
                <i className={styles.mobileBadge}>{totalCount}</i>
              )}
            </span>
            <span>Savat</span>
          </NavLink>

          {isAdmin ? (
            <NavLink to="/admin" className={mobileClass}>
              <FiShield size={20} />
              <span>Admin</span>
            </NavLink>
          ) : (
            <NavLink to="/orders" className={mobileClass}>
              <FiPackage size={20} />
              <span>Buyurtmalar</span>
            </NavLink>
          )}

          <button
            type="button"
            className={styles.mobileItem}
            onClick={handleLogout}
          >
            <FiLogOut size={20} />
            <span>Chiqish</span>
          </button>
        </nav>
      )}
    </>
  );
}