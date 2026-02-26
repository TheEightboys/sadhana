import { useState, useEffect, useRef } from "react";

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        // Check if audio exists from preloader, otherwise create it
        if (window.__sadhanaAudio) {
            audioRef.current = window.__sadhanaAudio;
        } else {
            const audio = new Audio("/music.mp3");
            audio.loop = true;
            audio.volume = 0.4;
            audioRef.current = audio;
            window.__sadhanaAudio = audio;
        }

        // Attempt to play on first user interaction if not playing
        const onInteract = () => {
            if (!isPlaying && audioRef.current) {
                audioRef.current.play().then(() => {
                    setIsPlaying(true);
                }).catch(() => { });
                window.removeEventListener("click", onInteract);
                window.removeEventListener("touchstart", onInteract);
            }
        };

        window.addEventListener("click", onInteract);
        window.addEventListener("touchstart", onInteract);

        // Sync state
        if (audioRef.current && !audioRef.current.paused) {
            setIsPlaying(true);
        }

        return () => {
            window.removeEventListener("click", onInteract);
            window.removeEventListener("touchstart", onInteract);
        };
    }, []);

    const toggleMusic = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().then(() => {
                setIsPlaying(true);
            }).catch(e => console.error(e));
        }
    };

    return (
        <div
            className="music-icon"
            onClick={toggleMusic}
            title={isPlaying ? "Pause Music" : "Play Music"}
            style={{
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            {isPlaying ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                </svg>
            ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
            )}
        </div>
    );
}
