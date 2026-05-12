export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: any;
  author: string;
  important?: boolean;
}

export interface DocumentMetadata {
  id: string;
  title: string;
  description: string;
  category: string;
  fileType: string;
  url: string;
  uploadedAt: any;
}

export interface Hymn {
  id: string;
  number: number;
  title: string;
  lyrics: string;
  book: 'SDA Hymnal' | 'Nyimbo za Kristo';
  author?: string;
  composer?: string;
  meter?: string;
}

export interface Verse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}
