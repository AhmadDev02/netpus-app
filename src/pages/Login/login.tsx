import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertIcon,
  BookMarkIcon,
  GoogleMarkIcon,
} from '../../components/Icons/LibraryIcons';
import {
  getFirebaseAuthErrorMessage,
  useUserAuth,
} from '../../context/UserAuthContext';

export default function Login() {
  const {
    logIn,
    googleSignIn,
    resetPassword,
    firebaseReady,
    authRedirectError,
    clearAuthRedirectError,
  } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const visibleError = error || authRedirectError;

  const destination =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || '/home';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setNotice('');
    clearAuthRedirectError();

    if (!email.trim()) {
      setError('Masukkan alamat email Anda.');
      return;
    }
    if (!password) {
      setError('Masukkan kata sandi Anda.');
      return;
    }

    setSubmitting(true);
    try {
      await logIn(email, password);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(getFirebaseAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setError('');
    setNotice('');
    clearAuthRedirectError();
    setSubmitting(true);
    try {
      const result = await googleSignIn();
      if (result) {
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setError(getFirebaseAuthErrorMessage(err));
      setSubmitting(false);
    }
  }

  async function handleResetPassword() {
    setError('');
    setNotice('');
    if (!email.trim()) {
      setError('Isi alamat email Anda terlebih dahulu untuk mengirim tautan reset kata sandi.');
      return;
    }

    setSubmitting(true);
    try {
      await resetPassword(email);
      setNotice(
        `Tautan reset kata sandi telah dikirim ke ${email.trim()}. Periksa kotak masuk atau folder spam.`
      );
    } catch (err) {
      setError(getFirebaseAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="np-auth-page">
      <aside className="np-auth-aside">
        <div>
          <p className="np-auth-aside-brand">
            <span
              className="np-brand-mark"
              style={{ marginRight: '0.625rem', verticalAlign: 'middle' }}
              aria-hidden="true"
            >
              <BookMarkIcon />
            </span>
            NetPus
          </p>
        </div>

        <div>
          <h1 className="np-auth-aside-title">
            Perpustakaan digital untuk mencari dan menelusuri referensi bacaan.
          </h1>
          <p className="np-auth-aside-copy">
            Masuk dengan akun email atau Google untuk mengakses katalog pencarian
            buku, rak kategori tematik, dan daftar terbitan terbaru dari Google Books.
          </p>
          <ul className="np-auth-aside-list">
            <li>Pencarian buku berdasarkan judul, penulis, atau topik</li>
            <li>Lima rak kategori: Programming, Teknologi, Edukasi, Story, dan Santai</li>
            <li>Ringkasan dan tautan pratinjau langsung ke Google Books</li>
          </ul>
        </div>

        <p className="np-auth-aside-note">
          Autentikasi dikelola oleh Firebase Authentication.
        </p>
      </aside>

      <main className="np-auth-main">
        <div className="np-auth-card">
          <h2 className="np-auth-heading">Masuk ke NetPus</h2>
          <p className="np-auth-subheading">
            Gunakan akun terdaftar untuk membuka ruang katalog.
          </p>

          {!firebaseReady && (
            <div className="np-alert is-error" role="alert">
              <AlertIcon />
              <span>
                Konfigurasi Firebase belum diisi. Salin <code>.env.example</code>{' '}
                menjadi <code>.env</code> lalu isi kredensial Firebase project Anda.
              </span>
            </div>
          )}

          {visibleError && (
            <div className="np-alert is-error" role="alert">
              <AlertIcon />
              <span>{visibleError}</span>
            </div>
          )}

          {notice && (
            <div className="np-alert is-success" role="status">
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="np-field">
              <label htmlFor="login-email" className="np-label">
                Alamat Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                className="np-input"
                placeholder="nama@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="np-field">
              <label htmlFor="login-password" className="np-label">
                Kata Sandi
              </label>
              <div className="np-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="np-input has-toggle"
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={submitting}
                />
                <button
                  type="button"
                  className="np-password-toggle"
                  aria-label={
                    showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
                  }
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Tutup' : 'Lihat'}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.75rem' }}>
              <button
                type="button"
                className="np-link-btn"
                onClick={handleResetPassword}
                disabled={submitting}
              >
                Lupa kata sandi?
              </button>
            </div>

            <button
              type="submit"
              className="np-btn np-btn-primary"
              style={{ width: '100%' }}
              disabled={submitting || !firebaseReady}
            >
              {submitting ? 'Memproses...' : 'Masuk ke Perpustakaan'}
            </button>
          </form>

          <div className="np-divider">atau</div>

          <button
            type="button"
            className="np-btn np-btn-secondary"
            style={{ width: '100%' }}
            onClick={handleGoogleSignIn}
            disabled={submitting || !firebaseReady}
          >
            <GoogleMarkIcon />
            <span>Masuk dengan Google</span>
          </button>

          <p className="np-auth-switch">
            Belum memiliki akun? <Link to="/register">Daftar di sini</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
