import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TrailerModal from "./TrailorModal"
import "../styles/movieDetails.css";
const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const [movieRes, videoRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=d4ba99af6d84b94c78b14ebbb2e75b0f`),
          fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=d4ba99af6d84b94c78b14ebbb2e75b0f`),
        ]);
        const movieData = await movieRes.json();
        const videoData = await videoRes.json();

        setMovie(movieData);

        const trailer = videoData.results?.find(
          (v) => v.type === "Trailer" && v.site === "YouTube"
        );
        if (trailer) setTrailerKey(trailer.key);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="details-loading">
        <div className="spinner" />
        <p>Loading movie...</p>
      </div>
    );
  }

  if (!movie) return <p className="error-msg">Movie not found.</p>;

  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "N/A";

  return (
    <div className="details-page">
      <div
        className="details-bg"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`,
        }}
      />
      <div className="details-bg-overlay" />

      <div className="details-inner">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>

        <div className="details-card">
          <div className="details-poster-col">
            <div className="poster-wrapper">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="details-poster"
              />
              {trailerKey && (
                <button
                  className="play-trailer-btn"
                  onClick={() => setShowTrailer(true)}
                  aria-label="Play Trailer"
                >
                  <span className="play-icon">▶</span>
                  <span className="play-label">Play Trailer</span>
                </button>
              )}
            </div>
          </div>

          <div className="details-info-col">
            <div className="details-genres">
              {movie.genres?.map((g) => (
                <span key={g.id} className="genre-tag">
                  {g.name}
                </span>
              ))}
            </div>

            <h1 className="details-title">{movie.title}</h1>

            {movie.tagline && (
              <p className="details-tagline">"{movie.tagline}"</p>
            )}

            <div className="details-meta">
              <span>★ {movie.vote_average?.toFixed(1)}</span>
              <span>{movie.release_date?.split("-")[0]}</span>
              <span>{runtime}</span>
              <span>{movie.original_language?.toUpperCase()}</span>
            </div>

            <p className="details-overview">{movie.overview}</p>

            <div className="details-stats">
              <div className="stat-item">
                <span className="stat-label">Budget</span>
                <span className="stat-value">
                  {movie.budget ? `$${(movie.budget / 1_000_000).toFixed(0)}M` : "N/A"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Revenue</span>
                <span className="stat-value">
                  {movie.revenue ? `$${(movie.revenue / 1_000_000).toFixed(0)}M` : "N/A"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Votes</span>
                <span className="stat-value">{movie.vote_count?.toLocaleString()}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Status</span>
                <span className="stat-value">{movie.status}</span>
              </div>
            </div>

            {trailerKey && (
              <button
                className="watch-trailer-cta"
                onClick={() => setShowTrailer(true)}
              >
                <span className="cta-play-icon">▶</span>
                Watch Trailer
              </button>
            )}
          </div>
        </div>
      </div>

      {showTrailer && (
        <TrailerModal
          trailerKey={trailerKey}
          movieTitle={movie.title}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </div>
  );
};

export default MovieDetails;