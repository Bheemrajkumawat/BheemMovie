import mongoose, { Schema, Document } from "mongoose";

export interface IShowtime {
  time: string;
  hall: string;
  price: number;
}

export interface IMovie extends Document {
  title: string;
  genre: string;
  rating: number;
  year: number;
  duration: string;
  status: "now-showing" | "coming-soon";
  poster?: string;
  description?: string;
  shows: IShowtime[];
}

const showtimeSchema = new Schema<IShowtime>({
  time: { type: String, required: true, trim: true },
  hall: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
});

const movieSchema = new Schema<IMovie>(
  {
    title: { type: String, required: true, trim: true },
    genre: { type: String, required: true, trim: true },
    rating: { type: Number, default: 0 },
    year: { type: Number, required: true },
    duration: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["now-showing", "coming-soon"],
      default: "now-showing",
    },
    poster: { type: String, default: "" },
    description: { type: String, default: "" },
    shows: { type: [showtimeSchema], default: [] },
  },
  { timestamps: true },
);

export const Movie = mongoose.model<IMovie>("Movie", movieSchema);
