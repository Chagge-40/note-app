export type Visibility = 'followers' | 'public';

export interface Note {
  id: string;
  title: string;
  details: string;
  imageUri?: string;
  visibility: Visibility;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  details: string;
  imageUri?: string;
  visibility: Visibility;
  date: string; // ISO date
}