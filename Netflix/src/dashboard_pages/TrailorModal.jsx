import React, { useEffect, useRef, useState } from "react";
import "../styles/trailormodal.css";

/*
  TrailerModal uses YouTube IFrame API for play/pause/seek controls.
  The iframe is injected via the YT Player API so we get full control.
*/

const TrailerModal = ({ trailerKey, movieTitle, onClose }) => {
  const playerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const modalRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const intervalRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && !isFullscreen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, isFullscreen]);

  // Sync isFullscreen state with browser fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      modalRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // Inject YouTube IFrame API and create player
  useEffect(() => {
    const initPlayer = () => {
      ytPlayerRef.current = new window.YT.Player(playerRef.current, {
        videoId: trailerKey,
        playerVars: {
          autoplay: 1,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          fs: 0,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            setIsReady(true);
            setIsPlaying(true);
            setDuration(e.target.getDuration());
            e.target.setVolume(volume);
          },
          onStateChange: (e) => {
            setIsPlaying(e.data === window.YT.PlayerState.PLAYING);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      clearInterval(intervalRef.current);
      if (ytPlayerRef.current && ytPlayerRef.current.destroy) {
        ytPlayerRef.current.destroy();
      }
    };
  }, [trailerKey]);

  // Poll current time
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (ytPlayerRef.current && ytPlayerRef.current.getCurrentTime) {
        setCurrentTime(ytPlayerRef.current.getCurrentTime());
        if (!duration && ytPlayerRef.current.getDuration) {
          setDuration(ytPlayerRef.current.getDuration());
        }
      }
    }, 500);
    return () => clearInterval(intervalRef.current);
  }, [duration]);

  const togglePlay = () => {
    if (!ytPlayerRef.current) return;
    if (isPlaying) {
      ytPlayerRef.current.pauseVideo();
    } else {
      ytPlayerRef.current.playVideo();
    }
  };

  const skip = (secs) => {
    if (!ytPlayerRef.current) return;
    const newTime = ytPlayerRef.current.getCurrentTime() + secs;
    ytPlayerRef.current.seekTo(newTime, true);
    setCurrentTime(newTime);
  };

  const handleSeek = (e) => {
    const val = parseFloat(e.target.value);
    ytPlayerRef.current?.seekTo(val, true);
    setCurrentTime(val);
  };

  const handleVolume = (e) => {
    const val = parseInt(e.target.value);
    setVolume(val);
    ytPlayerRef.current?.setVolume(val);
    if (val === 0) {
      setIsMuted(true);
      ytPlayerRef.current?.mute();
    } else {
      setIsMuted(false);
      ytPlayerRef.current?.unMute();
    }
  };

  const toggleMute = () => {
    if (!ytPlayerRef.current) return;
    if (isMuted) {
      ytPlayerRef.current.unMute();
      ytPlayerRef.current.setVolume(volume || 50);
      setIsMuted(false);
    } else {
      ytPlayerRef.current.mute();
      setIsMuted(true);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="trailer-backdrop" onClick={onClose}>
      <div className={`trailer-modal${isFullscreen ? " trailer-modal--fs" : ""}`} ref={modalRef} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="trailer-header">
          <div className="trailer-title-wrap">
            <span className="trailer-eyebrow">NOW PLAYING</span>
            <h2 className="trailer-movie-title">{movieTitle}</h2>
          </div>
          <button className="trailer-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {/* Video container */}
        <div className="trailer-video-wrap">
          <div ref={playerRef} className="yt-player" />
          {!isReady && (
            <div className="trailer-loading-overlay">
              <div className="spinner" />
            </div>
          )}
        </div>

        {/* Custom Controls */}
        <div className="trailer-controls">
          {/* Progress bar */}
          <div className="progress-row">
            <span className="time-label">{formatTime(currentTime)}</span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
              <input
                type="range"
                className="progress-input"
                min={0}
                max={duration || 100}
                step={0.5}
                value={currentTime}
                onChange={handleSeek}
              />
            </div>
            <span className="time-label">{formatTime(duration)}</span>
          </div>

          {/* Buttons + volume */}
          <div className="controls-row">
            <div className="ctrl-btns">
              <button
                className="ctrl-btn"
                onClick={() => skip(-5)}
                title="Back 5s"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
                  <text x="8.5" y="15.5" fontSize="5" fontWeight="bold" fill="currentColor">5</text>
                </svg>
              </button>

              <button
                className="ctrl-btn play-pause-btn"
                onClick={togglePlay}
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <button
                className="ctrl-btn"
                onClick={() => skip(5)}
                title="Forward 5s"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z"/>
                  <text x="8.5" y="15.5" fontSize="5" fontWeight="bold" fill="currentColor">5</text>
                </svg>
              </button>
            </div>

            <div className="volume-wrap">
              <button className="ctrl-btn mute-btn" onClick={toggleMute}>
                {isMuted || volume === 0 ? (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                )}
              </button>
              <input
                type="range"
                className="volume-input"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={handleVolume}
              />
              <button
                className="ctrl-btn fullscreen-btn"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              >
                {isFullscreen ? (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;