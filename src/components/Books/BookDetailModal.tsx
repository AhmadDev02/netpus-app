import { useEffect, useRef } from 'react';
import { BookItem } from '../../types/book';
import { BookMarkIcon, CloseIcon } from '../Icons/LibraryIcons';

interface BookDetailModalProps {
  book: BookItem | null;
  onClose: () => void;
}

function stripHtmlTags(rawText: string): string {
  return rawText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function BookDetailModal({ book, onClose }: BookDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!book) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [book, onClose]);

  if (!book) {
    return null;
  }

  const cleanDescription = stripHtmlTags(book.description);

  return (
    <div
      className="np-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="np-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-detail-title"
      >
        <div className="np-modal-header">
          <span className="np-category-shelf">DETAIL BUKU</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="np-modal-close"
            aria-label="Tutup detail buku"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="np-modal-layout">
          {book.thumbnail ? (
            <img
              src={book.thumbnail}
              alt={`Sampul buku ${book.title}`}
              width={160}
              height={240}
              className="np-modal-cover"
            />
          ) : (
            <div className="np-modal-cover np-book-cover-fallback">
              <BookMarkIcon />
              <span className="np-book-cover-fallback-title">{book.title}</span>
            </div>
          )}

          <div>
            <h2 id="book-detail-title" className="np-modal-title">
              {book.title}
            </h2>

            <ul className="np-modal-meta">
              <li>
                <strong>Penulis:</strong> {book.authors.join(', ')}
              </li>
              <li>
                <strong>Penerbit:</strong> {book.publisher}
                {book.publishedDate ? ` (${book.publishedDate})` : ''}
              </li>
              {book.pageCount && (
                <li>
                  <strong>Jumlah halaman:</strong> {book.pageCount} halaman
                </li>
              )}
              {book.categories.length > 0 && (
                <li>
                  <strong>Kategori:</strong> {book.categories.join(', ')}
                </li>
              )}
              {book.priceLabel && (
                <li>
                  <strong>Harga katalog:</strong> {book.priceLabel}
                </li>
              )}
            </ul>

            {book.previewLink ? (
              <a
                href={book.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="np-btn np-btn-primary"
              >
                Buka Pratinjau di Google Books
              </a>
            ) : (
              <p className="np-book-publisher">
                Tautan pratinjau eksternal belum tersedia untuk buku ini.
              </p>
            )}
          </div>
        </div>

        <div className="np-modal-description">
          <h3
            style={{
              margin: '0 0 0.5rem',
              fontFamily: 'var(--np-font-serif)',
              fontSize: '1.125rem',
            }}
          >
            Ringkasan
          </h3>
          <p style={{ margin: 0 }}>{cleanDescription}</p>
        </div>
      </div>
    </div>
  );
}
