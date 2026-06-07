import { useRef, useState } from "react";
export default function VideoPlayer() {
  // videoRef holds a reference to the <video> DOM node
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const skip = (seconds) => {
    // videoRef.current gives us the raw <video> element
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      isPlaying
        ? videoRef.current.pause()
        : videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div>
      <video
        ref={videoRef} 
        src="your-video.mp4"
      />
      <button onClick={() => skip(-5)}>⏪ 5s</button>
      <button onClick={togglePlay}>▶ / ⏸</button>
      <button onClick={() => skip(+5)}>⏩ 5s</button>
    </div>
  );
}