import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import styles from '../Admin/Admin.module.css';

export default function Orders() {
  const { user } = useAuth();
  const { orders } = useStore();

  const myOrders = orders.filter(
    (order) =>
      order.customerEmail?.toLowerCase() === user?.email?.toLowerCase()
  );

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Buyurtmalarim ({myOrders.length})</h1>

        {myOrders.length === 0 ? (
          <p>Sizda hali buyurtmalar yo‘q.</p>
        ) : (
          <div className={styles.list}>
            {myOrders.map((order) => (
              <div className={styles.orderCard} key={order.id}>
                <div className={styles.orderTop}>
                  <div>
                    <strong>{order.id}</strong> • {order.createdAt}
                    <div className={styles.muted}>Manzil: {order.address}</div>
                  </div>
                  <span className={styles.select}>{order.status}</span>
                </div>

                <div className={styles.orderItems}>
                  {order.items?.map((i) => (
                    <div key={i.id}>
                      {i.title} × {i.qty} = {(i.price * i.qty).toLocaleString()} so‘m
                    </div>
                  ))}
                </div>

                <div className={styles.orderBottom}>
                  <strong>Jami: {Number(order.total || 0).toLocaleString()} so‘m</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}