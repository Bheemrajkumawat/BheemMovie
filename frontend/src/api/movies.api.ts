import api from "./axios";
import type { Movie, MovieStatus, ShowtimeItem } from "../types/movie.types";

interface RawShowtime {
  _id?: string;
  id?: string;
  time?: string;
  hall?: string;
  price?: number;
}

interface RawMovie {
  _id?: string;
  id?: string;
  title?: string;
  genre?: string;
  rating?: number;
  year?: number;
  duration?: string;
  status?: MovieStatus;
  poster?: string;
  description?: string;
  shows?: RawShowtime[];
}

function normalizeMovie(raw: RawMovie, index = 0): Movie {
  const shows: ShowtimeItem[] = (raw.shows || []).map((s, i) => ({
    id: s._id || s.id || `show-${i + 1}`,
    time: s.time || "6:00 PM",
    hall: s.hall || "Screen 1",
    price: typeof s.price === "number" ? s.price : 200,
  }));

  return {
    id: raw._id || raw.id || String(index + 1),
    title: raw.title || "Untitled Movie",
    genre: raw.genre || "Drama",
    rating: typeof raw.rating === "number" ? raw.rating : 0,
    year: raw.year || new Date().getFullYear(),
    duration: raw.duration || "2h 00m",
    status: raw.status === "coming-soon" ? "coming-soon" : "now-showing",
    poster: raw.poster || undefined,
    description: raw.description,
    shows,
  };
}

export async function getMoviesApi(): Promise<Movie[]> {
  const { data } = await api.get("/movies");
  const list: RawMovie[] = Array.isArray(data)
    ? data
    : data?.data?.movies || data?.movies || [];
  return list.map(normalizeMovie);
}

export async function getMovieByIdApi(id: string): Promise<Movie | null> {
  const { data } = await api.get(`/movies/${encodeURIComponent(id)}`);
  const raw: RawMovie | null = data?.data?.movie || data?.movie || data || null;
  return raw ? normalizeMovie(raw) : null;
}
