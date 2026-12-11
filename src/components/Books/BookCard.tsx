import { BookItem } from '../../types/book';
import { BookMarkIcon } from '../Icons/LibraryIcons';

interface BookCardProps {
  book: BookItem;
  onSelect: (book: BookItem) => void;
}

export default function BookCard({ book, onSelect }: BookCardProps) {
  return (
    <article className="np-book-card">
      <div className="np-book-cover-wrap">
        {book.thumbnail ? (
          <img
            src={book.thumbnail}
            alt={`Sampul buku ${book.title}`}
            width={160}
            height={240}
            loading="lazy"
            className="np-book-cover"
          />
        ) : (
          <div className="np-book-cover-fallback">
            <BookMarkIcon />
            <span className="np-book-cover-fallback-title">{book.title}</span>
          </div>
        )}
      </div>

      <div className="np-book-body">
        <h3 className="np-book-title">{book.title}</h3>
        <p className="np-book-author">{book.authors.join(', ')}</p>
        <p className="np-book-publisher">
          {book.publisher}
          {book.publishedDate ? ` (${book.publishedDate.slice(0, 4)})` : ''}
        </p>

        <div className="np-book-footer">
          <p className="np-book-price">
            {book.priceLabel ?? 'Info katalog Google Books'}
          </p>
          <button
            type="button"
            className="np-btn np-btn-secondary"
            onClick={() => onSelect(book)}
          >
            Lihat Detail
          </button>
        </div>
      </div>
    </article>
  );
}
