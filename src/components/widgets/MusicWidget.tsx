import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Play, Pause, SkipBack, SkipForward, Repeat, Heart, Music2, Volume2, ListMusic } from "lucide-react";
import { tracks } from "../../data/music";

export function MusicWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [showPlaylist, setShowPlaylist] = useState(false);
    const [volume, setVolume] = useState(1);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const currentTrack = tracks[currentTrackIndex];

    useEffect(() => {
        audioRef.current = new Audio(currentTrack.src);

        const updateProgress = () => {
            if (audioRef.current) {
                const percent = (audioRef.current.currentTime / audioRef.current.duration) * 100;
                setProgress(percent || 0);
            }
        };

        const handleEnded = () => {
            handleNext();
        };

        audioRef.current.addEventListener("timeupdate", updateProgress);
        audioRef.current.addEventListener("ended", handleEnded);

        return () => {
            if (audioRef.current) {
                audioRef.current.removeEventListener("timeupdate", updateProgress);
                audioRef.current.removeEventListener("ended", handleEnded);
                audioRef.current.pause();
            }
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            const wasPlaying = !audioRef.current.paused;
            audioRef.current.src = currentTrack.src;
            if (wasPlaying || isPlaying) {
                audioRef.current.play().catch(console.error);
                setIsPlaying(true);
            }
        }
    }, [currentTrackIndex]);

    const togglePlay = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(console.error);
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleNext = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    };

    const handlePrev = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newProgress = Number(e.target.value);
        if (audioRef.current && audioRef.current.duration) {
            audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
            setProgress(newProgress);
        }
    };

    const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    return (
        <>
            { }
            <div
                className="flex w-64 cursor-pointer items-center gap-3 rounded-[2rem] bg-glass-widget p-3 shadow-xl ring-1 ring-glass-border backdrop-blur-md transition-all duration-700 hover:scale-105 hover:bg-glass-hover"
                onClick={() => setIsOpen(true)}
            >
                { }
                <div className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-glass-border shadow-md transition-all duration-500 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
                    <img src={currentTrack.cover} className="absolute inset-0 h-full w-full object-cover" alt="cover" />
                    { }
                    <div className="absolute h-4 w-4 rounded-full border-[3px] border-black bg-white/80 shadow-inner z-10"></div>
                </div>

                <div className="flex flex-col justify-center flex-1 overflow-hidden transition-colors duration-700">
                    <h4 className="text-sm text-center font-bold text-text-main truncate">{currentTrack.title}</h4>
                    <p className="text-xs text-center font-medium text-text-muted truncate">{currentTrack.artist}</p>

                    <div className="mt-2 flex items-center gap-4 text-text-muted justify-center">
                        <button className="transition-colors hover:text-text-main hover:scale-110" onClick={handlePrev}>
                            <SkipBack size={14} fill="currentColor" />
                        </button>
                        <button className="transition-colors text-text-main hover:scale-110" onClick={togglePlay}>
                            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                        </button>
                        <button className="transition-colors hover:text-text-main hover:scale-110" onClick={handleNext}>
                            <SkipForward size={14} fill="currentColor" />
                        </button>
                    </div>
                </div>
            </div>

            { }
            {isOpen && createPortal(
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 transition-all duration-500"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="relative flex overflow-hidden rounded-[2.5rem] isolate transform-gpu drop-shadow-2xl ring-1 ring-glass-border transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                        style={{ 
                            width: showPlaylist ? '670px' : '350px',
                            backgroundColor: 'var(--solid-bg, #0f0f0f)' 
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 pointer-events-none" />

                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute right-5 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-glass-hover text-text-main transition-all hover:bg-red-500 hover:text-white hover:scale-110"
                        >
                            ✕
                        </button>

                        { }
                        <div className="flex w-[350px] shrink-0 flex-col items-center p-8 z-10">
                            <div className="flex items-center gap-2 mb-6">
                                <Music2 size={16} className="text-emerald-500" />
                                <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted">Now Playing</h3>
                            </div>

                            { }
                            <div className={`relative mb-6 h-56 w-56 overflow-hidden rounded-full ring-4 ring-glass-border shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition-all duration-500 ${isPlaying ? 'animate-[spin_10s_linear_infinite] scale-100' : 'scale-95'}`}>
                                <img src={currentTrack.cover} className="h-full w-full object-cover" alt="cover full" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="h-12 w-12 rounded-full border-[8px] border-[#1a1a1a] bg-white/90 shadow-inner"></div>
                                </div>
                            </div>

                            <h2 className="text-2xl font-black text-text-main tracking-tight">{currentTrack.title}</h2>
                            <p className="mt-1 text-sm font-medium text-emerald-500">{currentTrack.artist}</p>

                            { }
                            <div className="mt-6 w-full px-2 relative group flex items-center h-4">
                                <div className="absolute left-2 right-2 h-1.5 overflow-hidden rounded-full bg-black/20 pointer-events-none">
                                    <div
                                        className="h-full rounded-full bg-emerald-500 transition-all duration-100"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={progress || 0}
                                    onChange={handleSeek}
                                    className="absolute left-2 right-2 w-[calc(100%-1rem)] h-1.5 opacity-0 cursor-pointer"
                                />
                            </div>

                            { }
                            <div className="mt-4 w-full px-4 flex items-center gap-4 text-text-muted z-10">
                                <Volume2 size={16} className="shrink-0" />
                                <div className="relative flex-1 flex items-center h-4 group">
                                    <div className="absolute inset-x-0 h-1 overflow-hidden rounded-full bg-black/20 pointer-events-none transition-all group-hover:h-1.5">
                                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${volume * 100}%` }}></div>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.01"
                                        value={volume}
                                        onChange={handleVolume}
                                        className="absolute inset-x-0 w-full h-1 opacity-0 cursor-pointer"
                                    />
                                </div>
                                <button
                                    className={`shrink-0 transition-all hover:scale-110 ${showPlaylist ? 'text-emerald-500' : 'hover:text-text-main'}`}
                                    onClick={() => setShowPlaylist(!showPlaylist)}
                                >
                                    <ListMusic size={18} />
                                </button>
                            </div>

                            { }
                            <div className="mt-6 flex w-full items-center justify-center gap-8 text-text-main z-10">
                                <button className="text-text-muted transition-colors hover:text-text-main hover:scale-110">
                                    <Repeat size={18} />
                                </button>
                                <button className="transition-transform hover:scale-110" onClick={handlePrev}>
                                    <SkipBack size={24} fill="currentColor" />
                                </button>
                                <button
                                    className="flex h-16 w-16 items-center justify-center rounded-full bg-text-main text-glass-bg shadow-xl transition-transform hover:scale-110 active:scale-95"
                                    onClick={togglePlay}
                                >
                                    {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
                                </button>
                                <button className="transition-transform hover:scale-110" onClick={handleNext}>
                                    <SkipForward size={24} fill="currentColor" />
                                </button>
                                <button className="text-text-muted transition-colors hover:text-red-500 hover:scale-110">
                                    <Heart size={18} />
                                </button>
                            </div>
                        </div>

                        { }
                        <div className={`my-8 w-[1px] bg-glass-border shrink-0 transition-opacity duration-500 ${showPlaylist ? 'opacity-100' : 'opacity-0'}`} />

                        { }
                        <div
                            className={`flex w-[319px] shrink-0 flex-col p-8 transition-opacity duration-500 z-10 ${showPlaylist ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                        >
                            <div className="mb-4 flex items-center justify-between px-2 pr-10 shrink-0">
                                <h4 className="text-sm font-bold uppercase tracking-wider text-text-muted">Playlist</h4>
                                <span className="text-xs font-medium text-text-muted">{tracks.length} tracks</span>
                            </div>
                            <div className="flex flex-col gap-2 overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-text-muted/30 hover:[&::-webkit-scrollbar-thumb]:bg-text-muted/50 pb-2 custom-scrollbar">
                                {tracks.map((track, idx) => (
                                    <div
                                        key={track.id}
                                        className={`flex cursor-pointer items-center gap-3 rounded-2xl p-2 transition-all border ${currentTrackIndex === idx ? 'bg-emerald-500/10 border-emerald-500/50' : 'border-transparent hover:bg-glass-hover'}`}
                                        onClick={() => {
                                            setCurrentTrackIndex(idx);
                                            setIsPlaying(true);
                                        }}
                                    >
                                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-sm">
                                            <img src={track.cover} className="h-full w-full object-cover" alt="playlist cover" />
                                            {currentTrackIndex === idx && isPlaying && (
                                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                                                    <Music2 size={16} className="text-emerald-500 animate-pulse" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-col overflow-hidden">
                                            <span className={`truncate text-sm font-bold ${currentTrackIndex === idx ? 'text-emerald-500' : 'text-text-main'}`}>{track.title}</span>
                                            <span className="truncate text-xs font-medium text-text-muted">{track.artist}</span>
                                        </div>
                                        {currentTrackIndex === idx && isPlaying && (
                                            <div className="ml-auto flex items-center gap-1 pr-2">
                                                <span className="h-2 w-1 animate-[bounce_1s_infinite] rounded-full bg-emerald-500"></span>
                                                <span className="h-3 w-1 animate-[bounce_1s_infinite_0.2s] rounded-full bg-emerald-500"></span>
                                                <span className="h-2 w-1 animate-[bounce_1s_infinite_0.4s] rounded-full bg-emerald-500"></span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
