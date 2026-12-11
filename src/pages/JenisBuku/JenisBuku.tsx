import { Link } from 'react-router-dom';
import AppLayout from '../../components/Layout/AppLayout';
import { BOOK_CATEGORIES } from '../../data/categories';

export default function JenisBuku() {
  return (
    <AppLayout>
      <section className="np-page-header">
        <div className="np-container">
          <p className="np-page-eyebrow">DIREKTORI RAK</p>
          <h1 className="np-page-title">Jenis Buku</h1>
          <p className="np-page-desc">
            Pilih rak kategori di bawah ini untuk menelusuri buku sesuai bidang
            bacaan Anda.
          </p>
        </div>
      </section>

      <section className="np-container" aria-label="Daftar kategori buku">
        <div className="np-category-grid">
          {BOOK_CATEGORIES.map((category, index) => (
            <Link
              key={category.slug}
              to={category.route}
              className={`np-category-card${index === 0 ? ' is-featured' : ''}`}
            >
              <div>
                <span className="np-category-shelf">{category.shelfCode}</span>
                <h2 className="np-category-title">{category.title}</h2>
                <p className="np-category-desc">{category.description}</p>
              </div>
              <span className="np-category-action">Buka rak {category.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
