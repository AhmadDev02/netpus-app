import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { fetchBooks } from '../../services/booksApi';
import { BookItem } from '../../types/book';
import AppLayout from '../Layout/AppLayout';
import BookCard from './BookCard';
import BookDetailModal from './BookDetailModal';

interface BookCatalogPageProps {
  eyebrow: string;
  title: string;
  description: string;
  query: string;
  orderBy?: 'relevance' | 'newest';
}

export default function BookCatalogPage({
  eyebrow,
  title,
  description,
  query,
  orderBy = 'relevance',
}: BookCatalogPageProps) {
  const [books, setBooks] = useState<BookItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [filterText, setFilterText] = useState<string>('');
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  const loadBooks = useCallback(
    async (signal: AbortSignal) => {
      setLoading(true);
      setError('');
      try {
        const items = await fetchBooks({
          query,
          orderBy,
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
            : 'Gagal memuat daftar buku dari Google Books.'
        );
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    },
    [query, orderBy]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadBooks(controller.signal);
    return () => {
      controller.abort();
    };
  }, [loadBooks, reloadNonce]);

  const filteredBooks = useMemo(() => {
    const term = filterText.trim().toLowerCase();
    if (!term) {
      return books;
    }
    return books.filter((item) => {
      const haystack = [item.title, ...item.authors, item.publisher]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [books, filterText]);

  return (
    <AppLayout>
      <section className="np-page-header">
        <div className="np-container">
          <p className="np-page-eyebrow">{eyebrow}</p>
          <h1 className="np-page-title">{title}</h1>
          <p className="np-page-desc">{description}</p>
        </div>
      </section>

      <section className="np-container" aria-label={`Daftar buku ${title}`}>
        <div className="np-filter-bar">
          <label htmlFor="catalog-filter" className="np-sr-only">
            Saring daftar buku berdasarkan judul atau penulis
          </label>
          <input
            id="catalog-filter"
            type="search"
            className="np-filter-input"
            placeholder="Saring berdasarkan judul, penulis, atau penerbit..."
            value={filterText}
            onChange={(event) => setFilterText(event.target.value)}
          />
          {filterText && (
            <button
              type="button"
              className="np-btn np-btn-secondary"
              onClick={() => setFilterText('')}
            >
              Reset Filter
            </button>
          )}
          <Link to="/jenis-buku" className="np-btn np-btn-secondary">
            Semua Kategori
          </Link>
        </div>

        {loading && (
          <div className="np-state-box" role="status" aria-live="polite">
            <div className="np-spinner" aria-hidden="true" />
            <h2 className="np-state-title" style={{ marginTop: '1rem' }}>
              Memuat katalog {title}...
            </h2>
            <p className="np-state-desc" style={{ marginBottom: 0 }}>
              Mengambil data buku terbaru dari Google Books API.
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="np-state-box is-error" role="alert">
            <h2 className="np-state-title">Gagal memuat katalog</h2>
            <p className="np-state-desc">{error}</p>
            <button
              type="button"
              className="np-btn np-btn-primary"
              onClick={() => setReloadNonce((n) => n + 1)}
            >
              Coba Muat Ulang
            </button>
          </div>
        )}

        {!loading && !error && filteredBooks.length === 0 && (
          <div className="np-state-box">
            <h2 className="np-state-title">Tidak ada buku yang cocok</h2>
            <p className="np-state-desc">
              {filterText
                ? `Tidak ditemukan buku dengan kata kunci "${filterText}" di rak ${title}.`
                : `Katalog ${title} belum mengembalikan hasil dari Google Books.`}
            </p>
            {filterText ? (
              <button
                type="button"
                className="np-btn np-btn-primary"
                onClick={() => setFilterText('')}
              >
                Tampilkan Semua Buku
              </button>
            ) : (
              <button
                type="button"
                className="np-btn np-btn-primary"
                onClick={() => setReloadNonce((n) => n + 1)}
              >
                Muat Ulang Katalog
              </button>
            )}
          </div>
        )}

        {!loading && !error && filteredBooks.length > 0 && (
          <>
            <p className="np-section-meta" style={{ marginBottom: '1.25rem' }}>
              Menampilkan {filteredBooks.length} buku
              {filterText ? ` untuk filter "${filterText}"` : ''}.
            </p>
            <div className="np-book-grid">
              {filteredBooks.map((item) => (
                <BookCard
                  key={item.id}
                  book={item}
                  onSelect={(chosen) => setSelectedBook(chosen)}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </AppLayout>
  );
}
