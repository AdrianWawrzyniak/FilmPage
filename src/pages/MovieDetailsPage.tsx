import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import type { MovieDetails } from "../types/movie";
import { getMovieDetails } from "../api/tmdb";

type Status = "loading" | "error" | "not-found" | "success";

function MovieDetailsPage() {
  const { id } = useParams();
  const movieId = Number(id);

  const [status, setStatus] = useState<Status>("loading");
  const [movie, setMovie] = useState<MovieDetails | null>(null);

  useEffect(() => {
    if (Number.isNaN(movieId)) {
      return;
    }

    let ignore = false;
    getMovieDetails(movieId)
      .then((data) => {
        if (ignore) {
          return;
        }
        if (data === null) {
          setStatus("not-found");
        } else {
          setMovie(data);
          setStatus("success");
        }
      })
      .catch(() => {
        if (ignore) {
          return;
        }
        setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [movieId]);

  let content;

  if (Number.isNaN(movieId) || status === "not-found") {
    content = (
      <div>
        <p className="text-muted">Movie not found.</p>
        <Link to="/" className="text-accent hover:underline">
          Back to home page
        </Link>
      </div>
    );
  } else if (status === "loading") {
    content = <p className="text-muted">Loading movie...</p>;
  } else if (status === "error") {
    content = (
      <p className="text-muted">Error loading movie. Please try again later.</p>
    );
  } else if (status === "success" && movie) {
    content = (
      <div>
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
      </div>
    );
  }

  return <>{content}</>;
}

export default MovieDetailsPage;
