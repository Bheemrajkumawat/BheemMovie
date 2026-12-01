import { Request, Response } from "express";
import mongoose from "mongoose";
import { Movie } from "../models/Movie.model";

export async function getAllMovies(req: Request, res: Response): Promise<void> {
  try {
    const { genre, search } = req.query as { genre?: string; search?: string };

    const filter: Record<string, unknown> = {};
    if (genre && genre !== "All") {
      filter.genre = genre;
    }
    if (search && search.trim()) {
      filter.title = { $regex: search.trim(), $options: "i" };
    }

    const movies = await Movie.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: { movies },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err instanceof Error ? err.message : "Failed to fetch movies",
    });
  }
}

export async function getMovieById(req: Request, res: Response): Promise<void> {
  try {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: "Invalid movie ID" });
      return;
    }

    const movie = await Movie.findById(id);
    if (!movie) {
      res.status(404).json({ success: false, message: "Movie not found" });
      return;
    }

    res.status(200).json({
      success: true,
      data: { movie },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err instanceof Error ? err.message : "Failed to fetch movie",
    });
  }
}

export async function createMovie(req: Request, res: Response): Promise<void> {
  try {
    const {
      title,
      genre,
      rating,
      year,
      duration,
      status,
      poster,
      description,
      shows,
    } = req.body as {
      title?: string;
      genre?: string;
      rating?: number;
      year?: number;
      duration?: string;
      status?: "now-showing" | "coming-soon";
      poster?: string;
      description?: string;
      shows?: { time: string; hall: string; price: number }[];
    };

    if (!title || !genre || !year || !duration) {
      res.status(400).json({
        success: false,
        message: "title, genre, year, and duration are required",
      });
      return;
    }

    const movie = await Movie.create({
      title: title.trim(),
      genre: genre.trim(),
      rating: typeof rating === "number" ? rating : 0,
      year,
      duration: duration.trim(),
      status: status === "coming-soon" ? "coming-soon" : "now-showing",
      poster: poster?.trim() || "",
      description: description?.trim() || "",
      shows: Array.isArray(shows) ? shows : [],
    });

    res.status(201).json({
      success: true,
      message: "Movie created successfully",
      data: { movie },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err instanceof Error ? err.message : "Failed to create movie",
    });
  }
}
