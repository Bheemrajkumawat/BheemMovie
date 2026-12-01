export type MovieStatus = "now-showing" | "coming-soon";

export interface ShowtimeItem {
  id: string;
  time: string;
  hall: string;
  price: number;
}

export interface Movie {
  id: string;
  title: string;
  genre: string;
  rating: number;
  year: number;
  duration: string;
  status: MovieStatus;
  poster?: string;
  description?: string;
  shows?: ShowtimeItem[];
}
