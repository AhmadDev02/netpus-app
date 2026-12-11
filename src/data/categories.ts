export interface BookCategoryMeta {
  slug: string;
  route: string;
  title: string;
  query: string;
  description: string;
  shelfCode: string;
}

export const BOOK_CATEGORIES: BookCategoryMeta[] = [
  {
    slug: 'programming',
    route: '/programming',
    title: 'Programming',
    query: 'programming',
    description:
      'Referensi algoritma, rekayasa perangkat lunak, struktur data, dan pengembangan web.',
    shelfCode: 'RAK 01',
  },
  {
    slug: 'teknologi',
    route: '/teknologi',
    title: 'Teknologi',
    query: 'teknologi informasi',
    description:
      'Bacaan tentang sistem komputer, jaringan, keamanan siber, dan perkembangan teknologi.',
    shelfCode: 'RAK 02',
  },
  {
    slug: 'edukasi',
    route: '/edukasi',
    title: 'Edukasi',
    query: 'edukasi pembelajaran',
    description:
      'Buku ajar, metode belajar, pedagogi, dan literatur akademik lintas bidang.',
    shelfCode: 'RAK 03',
  },
  {
    slug: 'story',
    route: '/story',
    title: 'Story & Fiksi',
    query: 'novel cerita fiksi',
    description:
      'Kumpulan cerita, novel sastra, dan narasi kreatif untuk bacaan naratif.',
    shelfCode: 'RAK 04',
  },
  {
    slug: 'santai',
    route: '/santai',
    title: 'Bacaan Santai',
    query: 'bacaan populer pengembangan diri',
    description:
      'Esai ringan, refleksi keseharian, dan bacaan populer di waktu luang.',
    shelfCode: 'RAK 05',
  },
];

export const QUICK_SEARCH_TOPICS: Array<{ label: string; query: string }> = [
  { label: 'Pemrograman Web', query: 'web programming' },
  { label: 'Basis Data', query: 'database design' },
  { label: 'Desain Sistem', query: 'system design' },
  { label: 'Sastra Indonesia', query: 'sastra indonesia' },
  { label: 'Metode Belajar', query: 'belajar efektif' },
];
