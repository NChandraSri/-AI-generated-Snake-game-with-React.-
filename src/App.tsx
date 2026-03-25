import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Shield, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00ffff] font-sans selection:bg-[#ff00ff]/30 overflow-hidden relative">
      {/* Scanline Effect */}
      <div className="scanline" />
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-12">
        <header className="text-center space-y-6 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 border border-[#00ffff] text-[10px] font-pixel mb-4 glitch-border"
          >
            SYSTEM_STATUS: ONLINE // ENCRYPTED_LINK_ESTABLISHED
          </motion.div>
          
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl md:text-8xl font-pixel uppercase leading-tight glitch-text"
          >
            <span className="text-[#ff00ff]">NEON</span>
            <br />
            <span className="text-[#00ffff]">SNAKE</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-8 text-[10px] font-pixel"
          >
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#ff00ff]" />
              <span>[ PROTOCOL_01 ]</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#00ffff]" />
              <span>[ SIGNAL_STRENGTH: MAX ]</span>
            </div>
          </motion.div>
        </header>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-12 w-full max-w-7xl">
          {/* Left Panel: System Diagnostics */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden xl:flex flex-col gap-6 w-80"
          >
            <div className="p-6 border-2 border-[#ff00ff] bg-black/80 glitch-border">
              <h4 className="text-[#ff00ff] font-pixel text-[10px] mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4" /> CORE_INTEGRITY
              </h4>
              <div className="space-y-4 font-mono text-[11px]">
                <div className="flex justify-between items-center">
                  <span className="text-[#00ffff]/60 uppercase">Kernel_Link</span>
                  <span className="text-[#00ff00]">SECURE</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#00ffff]/60 uppercase">Data_Stream</span>
                  <span className="text-[#00ff00]">ACTIVE</span>
                </div>
                <div className="w-full bg-[#00ffff]/10 h-1 mt-2">
                  <motion.div 
                    className="bg-[#ff00ff] h-full"
                    animate={{ width: ["10%", "90%", "40%", "100%", "70%"] }}
                    transition={{ duration: 5, repeat: Infinity }}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-2 border-[#00ffff] bg-black/80">
              <h4 className="text-[#00ffff] font-pixel text-[10px] mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4" /> NEURAL_NET
              </h4>
              <div className="space-y-2 font-mono text-[10px] text-[#00ffff]/80">
                <p>&gt; INITIALIZING_NEON_DRIVE...</p>
                <p>&gt; LOADING_SYNTH_WAVEFORM...</p>
                <p>&gt; BYPASSING_FIREWALL...</p>
                <p className="animate-pulse text-[#ff00ff]">&gt; ACCESS_GRANTED</p>
              </div>
            </div>
          </motion.div>

          {/* Center: Main Interface */}
          <div className="flex flex-col gap-12 flex-1 items-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="p-4 border-4 border-[#00ffff] bg-black shadow-[0_0_20px_#00ffff]"
            >
              <SnakeGame />
            </motion.div>

            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="w-full max-w-md"
            >
              <MusicPlayer />
            </motion.div>
          </div>

          {/* Right Panel: Global Uplink */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden xl:flex flex-col gap-6 w-80"
          >
            <div className="p-6 border-2 border-[#00ffff] bg-black/80">
              <h4 className="text-[#00ffff] font-pixel text-[10px] mb-4 uppercase">Uplink_Nodes</h4>
              <div className="space-y-3 font-mono text-[11px]">
                {[
                  { name: "NODE_ALPHA", status: "STABLE", color: "text-[#00ff00]" },
                  { name: "NODE_BETA", status: "SYNCING", color: "text-[#ffff00]" },
                  { name: "NODE_GAMMA", status: "ERROR", color: "text-[#ff0000]" },
                ].map((node, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-[#00ffff]/20 pb-2">
                    <span className="text-white/60">{node.name}</span>
                    <span className={node.color}>{node.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-2 border-[#ff00ff] bg-black/80 glitch-border">
              <h4 className="text-[#ff00ff] font-pixel text-[10px] mb-4 uppercase tracking-tighter">Transmission_Log</h4>
              <div className="space-y-2 font-mono text-[9px] text-[#ff00ff]/60 max-h-32 overflow-hidden">
                <p>[04:57:55] RECV: 0x4A 0x2F 0x99</p>
                <p>[04:57:56] SEND: ACK_PROTOCOL_V2</p>
                <p>[04:57:57] WARN: BUFFER_OVERFLOW_DETECTED</p>
                <p>[04:57:58] RECV: 0xFF 0x00 0xAA</p>
                <p className="text-[#00ffff] animate-pulse">_AWAITING_INPUT_</p>
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="mt-auto py-8 text-center border-t border-[#00ffff]/20 w-full">
          <p className="text-[9px] font-pixel text-[#00ffff]/40 uppercase tracking-[0.5em]">
            &copy; 2026 // NEURAL_ARCADE_INTERFACE // NO_RIGHTS_RESERVED
          </p>
        </footer>
      </main>
    </div>
  );
}
