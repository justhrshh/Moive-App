import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=d4ba99af6d84b94c78b14ebbb2e75b0f`
        );
        const data = await res.json();
        setMovie(data);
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
      {/* Blurred background */}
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
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="details-poster"
            />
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
                  {movie.budget
                    ? `$${(movie.budget / 1_000_000).toFixed(0)}M`
                    : "N/A"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Revenue</span>
                <span className="stat-value">
                  {movie.revenue
                    ? `$${(movie.revenue / 1_000_000).toFixed(0)}M`
                    : "N/A"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Votes</span>
                <span className="stat-value">
                  {movie.vote_count?.toLocaleString()}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Status</span>
                <span className="stat-value">{movie.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;