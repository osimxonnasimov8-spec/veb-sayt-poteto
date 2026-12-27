import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiUserPlus } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import styles from './Auth.module.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register({ name, email, password });
      navigate('/login', {
        state: { registeredEmail: email.trim().toLowerCase() },
      });
    } catch (err) {
      setError(err.message || "Ro'yxatdan o'tishda xato yuz berdi");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Akkaunt yaratish</h1>

        {error && <div className={styles.error}>{error}</div>}

        <label className={styles.field}>
          <FiUser size={17} />
          <input
            className={styles.input}
            type="text"
            placeholder="Ismingiz"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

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
            placeholder="Parol yarating"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </label>

        <button className={styles.submitBtn} type="submit" disabled={submitting}>
          <FiUserPlus size={17} />
          <span>{submitting ? 'Yaratilmoqda...' : 'Akkaunt yaratish'}</span>
        </button>

        <p className={styles.footerText}>
          Akkauntingiz bormi? <Link to="/login">Kirish</Link>
        </p>
      </form>
    </div>
  );
}