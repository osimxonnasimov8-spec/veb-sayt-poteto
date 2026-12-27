import { useState } from 'react';
import { FiTrash2, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, updateQty, removeFromCart, clearCart, totalPrice } = useCart();
  const { user } = useAuth();
  const { createOrder } = useStore();

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [doneOrderId, setDoneOrderId] = useState('');

  const handleOrder = (e) => {
    e.preventDefault();
    if (!phone.trim() || !address.trim()) return;

    const order = createOrder({
      customerName: user?.name || 'Mijoz',
      customerEmail: user?.email || '',
      phone: phone.trim(),
      address: address.trim(),
      items,
      total: totalPrice,
    });

    setDoneOrderId(order.id);
    clearCart();
    setPhone('');
    setAddress('');
  };

  if (doneOrderId) {
    return (
      <div className={styles.container}>
        <div className={styles.summary}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FiCheckCircle size={24} color="#16a34a" />
            <div>
              <strong>Buyurtmangiz qabul qilindi!</strong>
              <div className={styles.price}>Buyurtma raqami: {doneOrderId}</div>
            </div>
          </div>
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => setDoneOrderId('')}
          >
            Yana xarid qilish
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Savat</h1>
        <p className={styles.empty}>Savat hozircha bo‘sh</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Savat</h1>

      <div className={styles.list}>
        {items.map((item) => (
          <div className={styles.row} key={item.id}>
            <img className={styles.image} src={item.image} alt={item.title} />
            <div className={styles.info}>
              <h3 className={styles.name}>{item.title}</h3>
              <div className={styles.price}>
                {Number(item.price).toLocaleString()} so‘m
              </div>
            </div>
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.qtyBtn}
                onClick={() => updateQty(item.id, item.qty - 1)}
              >
                -
              </button>
              <span>{item.qty}</span>
              <button
                type="button"
                className={styles.qtyBtn}
                onClick={() => updateQty(item.id, item.qty + 1)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={() => removeFromCart(item.id)}
            >
              <FiTrash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleOrder}
        className={styles.summary}
        style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}
      >
        <div className={styles.total}>
          Jami: {Number(totalPrice).toLocaleString()} so‘m
        </div>
        <input
          type="tel"
          placeholder="Telefon raqamingiz (+998...)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{ padding: 11, borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        <input
          type="text"
          placeholder="Yetkazib berish manzili"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={{ padding: 11, borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        <button type="submit" className={styles.clearBtn}>
          Buyurtma berish
        </button>
      </form>
    </div>
  );
}