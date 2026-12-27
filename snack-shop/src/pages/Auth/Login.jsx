import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import styles from './Auth.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const logged = await login(email, password);
      navigate(logged.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.message || "Email yoki parol noto'g'ri!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Kirish</h1>
        {error && <div className={styles.error}>{error}</div>}

        <label className={styles.field}>
          <FiMail size={17} />
          <input
            className={styles.input}
            type="email"
            placeholder="Email manzil"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className={styles.field}>
          <FiLock size={17} />
          <input
            className={styles.input}
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button className={styles.submitBtn} type="submit" disabled={submitting}>
          <span>{submitting ? 'Tekshirilmoqda...' : 'Kirish'}</span>
          <FiArrowRight size={17} />
        </button>

        <p className={styles.footerText}>
          Yangi foydalanuvchimisiz? <Link to="/register">Ro‘yxatdan o‘tish</Link>
        </p>
      </form>
    </div>
  );
}