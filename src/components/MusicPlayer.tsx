import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Activity, Volume2 } from 'lucide-react';
import { Track } from '../types';
import { motion } from 'motion/react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/synth/400/400'
  },
  {
    id: '2',
    title: 'Cyber City Nights',
    artist: 'Digital Dreamer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400'
  },
  {
    id: '3',
    title: 'Electric Pulse',
    artist: 'Neural Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/pulse/400/400'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-[#ff00ff] p-8 shadow-[0_0_30px_#ff00ff] glitch-border">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-6 mb-8">
        <motion.div 
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="relative w-24 h-24 border-4 border-[#00ffff] shadow-[0_0_15px_#00ffff]"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-black border-2 border-[#ff00ff]" />
          </div>
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <h3 className="text-lg font-pixel text-[#00ffff] truncate glitch-text">
            {currentTrack.title}
          </h3>
          <p className="text-[#ff00ff] font-pixel text-[10px] uppercase tracking-tighter mt-1">
            &gt; ARTIST: {currentTrack.artist}
          </p>
          <div className="flex items-center gap-2 mt-4 text-[#00ffff]/60">
            <Activity size={12} />
            <span className="text-[8px] font-pixel uppercase tracking-widest">WAVEFORM_SYNCED</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="relative h-4 bg-[#00ffff]/10 border-2 border-[#00ffff] overflow-hidden group cursor-pointer">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[8px] font-pixel text-white mix-blend-difference">
            {Math.floor(progress)}%_COMPLETE
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#00ffff]/40">
            <Volume2 size={16} />
            <div className="w-12 h-2 border border-[#00ffff]/40">
              <div className="w-2/3 h-full bg-[#00ffff]/40" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={skipBack}
              className="text-[#ff00ff] hover:text-[#00ffff] transition-colors"
            >
              <SkipBack size={24} fill="currentColor" />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center border-4 border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-all shadow-[0_0_15px_#ff00ff]"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>

            <button 
              onClick={skipForward}
              className="text-[#ff00ff] hover:text-[#00ffff] transition-colors"
            >
              <SkipForward size={24} fill="currentColor" />
            </button>
          </div>

          <div className="text-[8px] font-pixel text-[#ff00ff]/50 uppercase">
            TRACK_0{currentTrackIndex + 1}/03
          </div>
        </div>
      </div>
    </div>
  );
};
