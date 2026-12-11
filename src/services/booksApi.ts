import axios, { AxiosError } from 'axios';
import { googleBooksApiKey } from '../config/env';
import {
  BookItem,
  GoogleBookRawItem,
  GoogleBooksApiResponse,
} from '../types/book';

const googleBooksClient = axios.create({
  baseURL: 'https://www.googleapis.com/books/v1',
  timeout: 12000,
});

function toHttpsUrl(url?: string): string | null {
  if (!url) {
    return null;
  }
  return url.replace(/^http:\/\//i, 'https://');
}

function formatPriceLabel(raw: GoogleBookRawItem): string | null {
  const listPrice = raw.saleInfo?.listPrice;
  if (!listPrice || typeof listPrice.amount !== 'number') {
    return null;
  }

  const currency = listPrice.currencyCode || 'IDR';
  if (currency === 'IDR') {
    return `Rp ${listPrice.amount.toLocaleString('id-ID')}`;
  }
  return `${currency} ${listPrice.amount.toLocaleString('id-ID')}`;
}

function normalizeBookItem(raw: GoogleBookRawItem): BookItem {
  const info = raw.volumeInfo ?? {};
  const thumbnail =
    toHttpsUrl(info.imageLinks?.thumbnail) ??
    toHttpsUrl(info.imageLinks?.smallThumbnail);

  return {
    id: raw.id,
    title: info.title?.trim() || 'Judul tidak tersedia',
    authors: info.authors?.length ? info.authors : ['Penulis tidak tercantum'],
    publisher: info.publisher?.trim() || 'Penerbit tidak tercantum',
    publishedDate: info.publishedDate?.trim() || '',
    description:
      info.description?.trim() ||
      'Ringkasan buku belum tersedia dari Google Books.',
    thumbnail,
    previewLink: toHttpsUrl(info.previewLink ?? info.infoLink ?? undefined),
    pageCount: typeof info.pageCount === 'number' ? info.pageCount : null,
    categories: info.categories ?? [],
    priceLabel: formatPriceLabel(raw),
  };
}

function getBooksApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ error?: { message?: string } }>;
    const status = axiosErr.response?.status;
    if (status === 400 || status === 403) {
      return 'Permintaan ke Google Books ditolak. Periksa API key Google Books Anda di file .env atau coba lagi tanpa pembatasan key.';
    }
    if (status === 429) {
      return 'Batas permintaan Google Books API tercapai. Tunggu sebentar lalu coba lagi.';
    }
    if (axiosErr.code === 'ECONNABORTED') {
      return 'Waktu koneksi ke Google Books habis. Periksa koneksi internet Anda lalu muat ulang.';
    }
    return 'Gagal mengambil data buku dari Google Books. Periksa koneksi internet Anda.';
  }

  return 'Terjadi kendala saat memuat katalog buku.';
}

export interface FetchBooksOptions {
  query: string;
  orderBy?: 'relevance' | 'newest';
  maxResults?: number;
  signal?: AbortSignal;
}

export async function fetchBooks({
  query,
  orderBy = 'relevance',
  maxResults = 24,
  signal,
}: FetchBooksOptions): Promise<BookItem[]> {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return [];
  }

  const params: Record<string, string | number> = {
    q: trimmedQuery,
    orderBy,
    maxResults,
  };

  if (googleBooksApiKey) {
    params.key = googleBooksApiKey;
  }

  try {
    const response = await googleBooksClient.get<GoogleBooksApiResponse>(
      '/volumes',
      {
        params,
        signal,
      }
    );

    const items = response.data?.items ?? [];
    return items.map(normalizeBookItem);
  } catch (error) {
    if (axios.isCancel(error)) {
      throw error;
    }
    throw new Error(getBooksApiErrorMessage(error));
  }
}
