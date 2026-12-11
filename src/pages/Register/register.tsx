import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertIcon,
  BookMarkIcon,
  GoogleMarkIcon,
} from '../../components/Icons/LibraryIcons';
import {
  getFirebaseAuthErrorMessage,
  useUserAuth,
} from '../../context/UserAuthContext';

export default function Register() {
  const {
    signUp,
    googleSignIn,
    firebaseReady,
    authRedirectError,
    clearAuthRedirectError,
  } = useUserAuth();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const visibleError = error || authRedirectError;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    clearAuthRedirectError();

    if (!displayName.trim()) {
      setError('Masukkan nama lengkap Anda.');
      return;
    }
    if (!email.trim()) {
      setError('Masukkan alamat email Anda.');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi minimal harus 6 karakter.');
      return;
    }

    setSubmitting(true);
    try {
      await signUp(email, password, displayName);
      navigate('/home', { replace: true });
    } catch (err) {
      setError(getFirebaseAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleSignUp() {
    setError('');
    clearAuthRedirectError();
    setSubmitting(true);
    try {
      const result = await googleSignIn();
      if (result) {
        navigate('/home', { replace: true });
      }
    } catch (err) {
      setError(getFirebaseAuthErrorMessage(err));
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
            Buat akun pembaca untuk mulai menjelajahi katalog buku.
          </h1>
          <p className="np-auth-aside-copy">
            Setelah mendaftar, Anda langsung terhubung ke halaman pencarian,
            koleksi buku belajar, dan daftar terbitan terbaru.
          </p>
        </div>

        <p className="np-auth-aside-note">
          Dengan mendaftar, Anda menyetujui{' '}
          <Link to="/terms" style={{ color: '#ffedd5' }}>
            Ketentuan Penggunaan
          </Link>{' '}
          dan{' '}
          <Link to="/privacy" style={{ color: '#ffedd5' }}>
            Kebijakan Privasi
          </Link>{' '}
          NetPus.
        </p>
      </aside>

      <main className="np-auth-main">
        <div className="np-auth-card">
          <h2 className="np-auth-heading">Buat Akun Baru</h2>
          <p className="np-auth-subheading">
            Isi data di bawah ini untuk membuat akun anggota perpustakaan.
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

          <form onSubmit={handleSubmit} noValidate>
            <div className="np-field">
              <label htmlFor="register-name" className="np-label">
                Nama Lengkap
              </label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                className="np-input"
                placeholder="Nama Anda"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="np-field">
              <label htmlFor="register-email" className="np-label">
                Alamat Email
              </label>
              <input
                id="register-email"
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
              <label htmlFor="register-password" className="np-label">
                Kata Sandi (minimal 6 karakter)
              </label>
              <div className="np-input-wrap">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className="np-input has-toggle"
                  placeholder="Minimal 6 karakter"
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

            <button
              type="submit"
              className="np-btn np-btn-primary"
              style={{ width: '100%' }}
              disabled={submitting || !firebaseReady}
            >
              {submitting ? 'Mendaftarkan...' : 'Buat Akun'}
            </button>
          </form>

          <div className="np-divider">atau</div>

          <button
            type="button"
            className="np-btn np-btn-secondary"
            style={{ width: '100%' }}
            onClick={handleGoogleSignUp}
            disabled={submitting || !firebaseReady}
          >
            <GoogleMarkIcon />
            <span>Daftar dengan Google</span>
          </button>

          <p className="np-auth-switch">
            Sudah memiliki akun? <Link to="/">Masuk di sini</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
