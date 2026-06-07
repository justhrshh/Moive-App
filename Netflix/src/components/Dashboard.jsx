import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../dashboard_pages/Navbar";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.auth.currentUser);

  useEffect(() => {
    if (!currentUser) {
      navigate("/");
      return;
    }

    const fetchMovies = async () => {    
      try {
        const res = await fetch(
          "https://api.themoviedb.org/3/movie/popular?api_key=d4ba99af6d84b94c78b14ebbb2e75b0f"
        );
        const data = await res.json();
        setMovies(data.results);
      } catch (err) {
        setError("Failed to fetch movies.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [currentUser, navigate]);

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="dashboard">
      <Navbar />

      <div className="dashboard-hero">
        <p className="hero-label">NOW STREAMING</p>
        <h1 className="hero-title">Popular Movies</h1>
        <p className="hero-sub">Hand-picked hits, updated daily.</p>
      </div>

      <div className="dashboard-content">
        {loading && (
          <div className="loading-grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-poster" />
                <div className="skeleton-line" />
                <div className="skeleton-line short" />
              </div>
            ))}
          </div>
        )}

        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className="movies-grid">
            {movies.map((movie, i) => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => handleMovieClick(movie.id)}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="movie-poster-wrap">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="movie-poster"
                    loading="lazy"
                  />
                  <div className="movie-overlay">
                    <span className="overlay-play">▶</span>
                    <span className="overlay-text">View Details</span>
                  </div>
                  <div className="movie-rating">
                    ★ {movie.vote_average?.toFixed(1)}
                  </div>
                </div>
                <div className="movie-info">
                  <h3 className="movie-title">{movie.title}</h3>
                  <p className="movie-year">
                    {movie.release_date?.split("-")[0]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;