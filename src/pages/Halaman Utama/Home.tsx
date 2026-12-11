import { FormEvent, useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import heroLibraryImage from '../../img/5.jpg';
import AppLayout from '../../components/Layout/AppLayout';
import BookCard from '../../components/Books/BookCard';
import BookDetailModal from '../../components/Books/BookDetailModal';
import { SearchIcon } from '../../components/Icons/LibraryIcons';
import { QUICK_SEARCH_TOPICS } from '../../data/categories';
import { fetchBooks } from '../../services/booksApi';
import { BookItem } from '../../types/book';

const DEFAULT_QUERY = 'literasi digital';

export default function Home() {
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState(DEFAULT_QUERY);
  const [books, setBooks] = useState<BookItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const loadBooks = useCallback(async (query: string, signal: AbortSignal) => {
    setLoading(true);
    setError('');
    try {
      const items = await fetchBooks({
        query,
        maxResults: 24,
        signal,
      });
      setBooks(items);
    } catch (err) {
      if (axios.isCancel(err)) {
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengambil hasil pencarian dari Google Books.'
      );
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadBooks(activeQuery, controller.signal);
    return () => {
      controller.abort();
    };
  }, [activeQuery, reloadNonce, loadBooks]);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setError('Masukkan judul buku, nama penulis, atau topik yang ingin dicari.');
      return;
    }
    setActiveQuery(trimmed);
  }

  function handleSelectTopic(topicQuery: string) {
    setSearchInput(topicQuery);
    setActiveQuery(topicQuery);
  }

  function handleResetSearch() {
    setSearchInput('');
    setActiveQuery(DEFAULT_QUERY);
  }

  return (
    <AppLayout>
      <section className="np-hero" aria-label="Pencarian buku NetPus">
        <img
          src={heroLibraryImage}
          alt=""
          width={1400}
          height={560}
          fetchpriority="high"
          className="np-hero-img"
        />
        <div className="np-container np-hero-content">
          <p className="np-kicker">KATALOG PERPUSTAKAAN DIGITAL</p>
          <h1 className="np-hero-title">
            Temukan buku, referensi belajar, dan bacaan terbaru.
          </h1>
          <p className="np-hero-subtitle">
            Cari langsung judul, penulis, atau topik dari katalog Google Books dan
            buka ringkasan lengkap beserta pratinjau resminya.
          </p>

          <form className="np-search-form" onSubmit={handleSearchSubmit}>
            <div className="np-search-input-wrap">
              <label htmlFor="home-book-search" className="np-sr-only">
                Cari judul buku, penulis, atau topik
              </label>
              <span className="np-search-icon">
                <SearchIcon />
              </span>
              <input
                id="home-book-search"
                type="search"
                className="np-search-input"
                placeholder="Contoh: Clean Code, Algoritma, Laskar Pelangi..."
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />
            </div>
            <button type="submit" className="np-btn np-btn-primary">
              Cari Buku
            </button>
          </form>

          <div className="np-topic-row" role="group" aria-label="Topik cepat">
            <span className="np-topic-label">Topik cepat:</span>
            {QUICK_SEARCH_TOPICS.map((topic) => (
              <button
                key={topic.query}
                type="button"
                className={`np-topic-btn${
                  activeQuery === topic.query ? ' is-selected' : ''
                }`}
                onClick={() => handleSelectTopic(topic.query)}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="np-container" aria-label="Hasil pencarian buku">
        <div className="np-section-bar">
          <div>
            <h2 className="np-section-title">
              {activeQuery === DEFAULT_QUERY
                ? 'Rekomendasi Bacaan'
                : `Hasil untuk "${activeQuery}"`}
            </h2>
            <p className="np-section-meta">
              {loading
                ? 'Sedang mengambil data katalog...'
                : !error
                ? `Menampilkan ${books.length} judul dari Google Books`
                : 'Pengambilan katalog terhenti'}
            </p>
          </div>
          {activeQuery !== DEFAULT_QUERY && (
            <button
              type="button"
              className="np-btn np-btn-secondary"
              onClick={handleResetSearch}
            >
              Reset Pencarian
            </button>
          )}
        </div>

        {loading && (
          <div className="np-state-box" role="status" aria-live="polite">
            <div className="np-spinner" aria-hidden="true" />
            <h3 className="np-state-title" style={{ marginTop: '1rem' }}>
              Mencari buku...
            </h3>
            <p className="np-state-desc" style={{ marginBottom: 0 }}>
              Mengambil data untuk kata kunci "{activeQuery}".
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="np-state-box is-error" role="alert">
            <h3 className="np-state-title">Pencarian gagal dimuat</h3>
            <p className="np-state-desc">{error}</p>
            <button
              type="button"
              className="np-btn np-btn-primary"
              onClick={() => setReloadNonce((n) => n + 1)}
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !error && books.length === 0 && (
          <div className="np-state-box">
            <h3 className="np-state-title">Tidak ada buku ditemukan</h3>
            <p className="np-state-desc">
              Kata kunci "{activeQuery}" tidak menghasilkan buku di Google Books.
              Coba gunakan judul yang lebih umum atau pilih topik cepat di atas.
            </p>
            <button
              type="button"
              className="np-btn np-btn-primary"
              onClick={handleResetSearch}
            >
              Kembali ke Rekomendasi Awal
            </button>
          </div>
        )}

        {!loading && !error && books.length > 0 && (
          <div className="np-book-grid">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelect={(chosen) => setSelectedBook(chosen)}
              />
            ))}
          </div>
        )}
      </section>

      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </AppLayout>
  );
}
