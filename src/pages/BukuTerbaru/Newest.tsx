import BookCatalogPage from '../../components/Books/BookCatalogPage';

export default function Newest() {
  return (
    <BookCatalogPage
      eyebrow="TERBITAN TERBARU"
      title="Buku Terbaru"
      description="Daftar buku pemrograman dan teknologi yang diurutkan berdasarkan terbitan paling baru di Google Books."
      query="programming"
      orderBy="newest"
    />
  );
}
