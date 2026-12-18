import { useEffect, useRef, useState } from "react";

const playlist = [
  {
    artist: "Yokoyama Masaru",
    title: "String of Spring",
    source: "https://files.catbox.moe/7eivg5.mp3",
  },
  {
    artist: "Adam Gubman",
    title: "Echoism",
    source: "https://files.catbox.moe/pm0yc8.m4a",
  },
  {
    artist: "Towards the mountain",
    title: "A mysterious js undefined",
    source: "https://files.catbox.moe/vwwqxx.mp3",
  }
];

const Music = () => {
  const audioRef = useRef(null);
  const [nowPlaying, setNowPlaying] = useState(0);
  const [playState, setPlayState] = useState("pause");

  const currentSong = playlist[nowPlaying];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playState === "play") {
      audio.play().catch(() => {
        setPlayState("pause");
      });
    } else {
      audio.pause();
    }
  }, [playState, nowPlaying]);

  const togglePlay = () => {
    if (playState === "pause") {
      setPlayState("play");
      console.log("playing");
    } else {
      setPlayState("pause");
      console.log("paused");
    }
  };

  const nextSong = () => {
    setNowPlaying((prev) => (prev + 1) % playlist.length);
    setPlayState("play");
  };

  const prevSong = () => {
    setNowPlaying((prev) => (prev + playlist.length - 1) % playlist.length);
    setPlayState("play");
  };

  return (
    <>
      <audio ref={audioRef} id="music" src={currentSong.source} preload="audio">
        audio is unsupported :( sorry
      </audio>

      <div id="music-page-content" className="flex flex-row">
        <div className="bubble-main">
          <header className="left-hand-content">
            <h1>my playlist</h1>
          </header>

          <div id="music-details" className="left-hand-content">
            <h2 id="song-title">{currentSong.title}</h2>
            <h3 id="song-artist">{currentSong.artist}</h3>

            <div id="music-controls">
              <button id="prev-song" aria-label="prev" onClick={prevSong}>
                <svg
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  aria-label="back"
                >
                  <path d="M6 4h2v16H6V4zm12 0h-2v2h-2v3h-2v2h-2v2h2v3h2v2h2v2h2V4z" />
                </svg>
              </button>

              <button id="play" aria-label="pause/play" onClick={togglePlay}>
                {playState === "pause" ? (
                  <svg
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-label="play"
                  >
                    <path d="M10 20H8V4h2v2h2v3h2v2h2v2h-2v2h-2v3h-2v2z" />
                  </svg>
                ) : (
                  <svg
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-label="pause"
                  >
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                )}
              </button>

              <button id="next-song" aria-label="next" onClick={nextSong}>
                <svg
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 4h2v2h2v2h2v2h2v4h-2v2h-2v2H8v2H6V4zm12 0h-2v16h2V4z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div id="spinning-disc">
          <img
            id="disc-sprite"
            className="pixel spin-anim"
            style={{ animationPlayState: playState === "play" ? "running" : "paused" }}
            alt="a spinning vinyl disc"
            src="/assets/images/spinning-record.png"
          />
        </div>
      </div>
    </>
  );
};

export default Music;