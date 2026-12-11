export interface BookVolumeInfo {
  title?: string;
  subtitle?: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  description?: string;
  pageCount?: number;
  categories?: string[];
  language?: string;
  previewLink?: string;
  infoLink?: string;
  imageLinks?: {
    smallThumbnail?: string;
    thumbnail?: string;
  };
}

export interface BookSaleInfo {
  saleability?: string;
  listPrice?: {
    amount?: number;
    currencyCode?: string;
  };
}

export interface GoogleBookRawItem {
  id: string;
  volumeInfo?: BookVolumeInfo;
  saleInfo?: BookSaleInfo;
}

export interface GoogleBooksApiResponse {
  totalItems?: number;
  items?: GoogleBookRawItem[];
}

export interface BookItem {
  id: string;
  title: string;
  authors: string[];
  publisher: string;
  publishedDate: string;
  description: string;
  thumbnail: string | null;
  previewLink: string | null;
  pageCount: number | null;
  categories: string[];
  priceLabel: string | null;
}
