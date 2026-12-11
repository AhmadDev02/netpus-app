import { Link } from 'react-router-dom';
import AppLayout from '../../components/Layout/AppLayout';
import { useUserAuth } from '../../context/UserAuthContext';

export default function TermsPage() {
  const { user } = useUserAuth();

  return (
    <AppLayout>
      <section className="np-page-header">
        <div className="np-container">
          <p className="np-page-eyebrow">INFORMASI LAYANAN</p>
          <h1 className="np-page-title">Ketentuan Penggunaan</h1>
        </div>
      </section>

      <div className="np-container">
        <article className="np-legal-article">
          <p>
            NetPus adalah aplikasi katalog perpustakaan digital yang menampilkan
            informasi dan pratinjau buku dari layanan Google Books API.
          </p>
          <p>
            Seluruh hak cipta isi buku, sampul, dan tautan pratinjau tetap menjadi
            milik masing-masing penerbit, penulis, dan penyedia layanan Google Books.
          </p>
          <p>
            Pengguna bertanggung jawab menjaga kerahasiaan kata sandi akun masing-masing
            serta menggunakan layanan pencarian sesuai batas wajar API.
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
