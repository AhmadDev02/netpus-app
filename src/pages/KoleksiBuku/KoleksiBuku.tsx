import BookCatalogPage from '../../components/Books/BookCatalogPage';

export default function KoleksiBuku() {
  return (
    <BookCatalogPage
      eyebrow="KOLEKSI KURASI"
      title="Koleksi Buku Belajar"
      description="Kumpulan buku referensi pembelajaran, panduan studi, dan literatur akademik yang tersedia di katalog NetPus."
      query="belajar"
    />
  );
}
