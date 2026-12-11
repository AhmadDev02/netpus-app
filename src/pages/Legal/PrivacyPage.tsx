import { Link } from 'react-router-dom';
import AppLayout from '../../components/Layout/AppLayout';
import { useUserAuth } from '../../context/UserAuthContext';

export default function PrivacyPage() {
  const { user } = useUserAuth();

  return (
    <AppLayout>
      <section className="np-page-header">
        <div className="np-container">
          <p className="np-page-eyebrow">INFORMASI LAYANAN</p>
          <h1 className="np-page-title">Kebijakan Privasi</h1>
        </div>
      </section>

      <div className="np-container">
        <article className="np-legal-article">
          <p>
            NetPus menggunakan Firebase Authentication untuk mengelola proses masuk
            dan pendaftaran pengguna menggunakan email atau akun Google.
          </p>
          <p>
            Data profil dasar yang diterima dari Firebase (seperti alamat email,
            nama tampilan, dan foto profil Google jika tersedia) hanya digunakan
            untuk menampilkan identitas sesi Anda di bilah navigasi selama Anda
            menggunakan aplikasi.
          </p>
          <p>
            Pencarian buku dikirim langsung ke Google Books API untuk mengambil
            metadata dan tautan pratinjau buku. NetPus tidak menjual atau membagikan
            data akun Anda kepada pihak ketiga lain.
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link to={user ? '/home' : '/'} className="np-btn np-btn-secondary">
              {user ? 'Kembali ke Beranda' : 'Kembali ke Halaman Masuk'}
            </Link>
          </div>
        </article>
      </div>
    </AppLayout>
  );
}
