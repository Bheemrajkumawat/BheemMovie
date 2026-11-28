// Temporary dummy data. API ready ho jaye to isko hata ke apna movie.types.ts use karna.
export interface HomeMovie {
  id: string;
  title: string;
  genre: string;
  rating: number;
  year: number;
  duration: string;
  status: "now-showing" | "coming-soon";
  poster?: string;
}

export const homeMovies: HomeMovie[] = [
  {
    id: "1",
    title: "Midnight Express",
    genre: "Thriller",
    rating: 8.4,
    year: 2026,
    duration: "2h 10m",
    status: "now-showing",
  },
  {
    id: "2",
    title: "The Last Monsoon",
    genre: "Drama",
    rating: 7.9,
    year: 2026,
    duration: "2h 25m",
    status: "now-showing",
  },
  {
    id: "3",
    title: "Orbit Zero",
    genre: "Sci-Fi",
    rating: 8.8,
    year: 2026,
    duration: "2h 40m",
    status: "now-showing",
  },
  {
    id: "4",
    title: "Pink City Heist",
    genre: "Action",
    rating: 7.5,
    year: 2026,
    duration: "1h 58m",
    status: "now-showing",
  },
  {
    id: "5",
    title: "Chai & Chaos",
    genre: "Comedy",
    rating: 7.2,
    year: 2026,
    duration: "1h 50m",
    status: "now-showing",
  },
  {
    id: "6",
    title: "Echoes of Aravalli",
    genre: "Adventure",
    rating: 8.1,
    year: 2027,
    duration: "2h 15m",
    status: "coming-soon",
  },
  {
    id: "7",
    title: "Neon Nights",
    genre: "Romance",
    rating: 7.6,
    year: 2027,
    duration: "2h 02m",
    status: "coming-soon",
  },
  {
    id: "8",
    title: "Silent Frequency",
    genre: "Horror",
    rating: 7.8,
    year: 2027,
    duration: "1h 45m",
    status: "coming-soon",
  },
];
