import { Navigate, useParams } from 'react-router-dom';
import BookCatalogPage from '../../components/Books/BookCatalogPage';
import { BOOK_CATEGORIES } from '../../data/categories';

export default function CategoryPage({ fixedSlug }: { fixedSlug?: string }) {
  const { slug } = useParams<{ slug?: string }>();
  const targetSlug = fixedSlug || slug;
  const category = BOOK_CATEGORIES.find((item) => item.slug === targetSlug);

  if (!category) {
    return <Navigate to="/jenis-buku" replace />;
  }

  return (
    <BookCatalogPage
      eyebrow={category.shelfCode}
      title={category.title}
      description={category.description}
      query={category.query}
    />
  );
}
