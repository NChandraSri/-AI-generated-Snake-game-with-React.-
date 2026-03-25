import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Direction, Point } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black border-4 border-[#00ffff] shadow-[0_0_30px_#00ffff] glitch-border">
      <div className="flex justify-between w-full items-center px-4">
        <div className="text-[#00ffff] font-pixel text-xl tracking-tighter uppercase">
          DATA_SCORE: <span className="text-[#ff00ff]">{score}</span>
        </div>
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="text-[10px] font-pixel text-[#00ffff] hover:text-[#ff00ff] transition-colors uppercase border-2 border-[#00ffff] px-4 py-2 bg-black"
        >
          {isPaused ? 'EXECUTE_PLAY' : 'HALT_PROCESS'}
        </button>
      </div>

      <div 
        className="relative bg-black border-4 border-[#ff00ff] overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} 
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ 
              gridColumnStart: segment.x + 1, 
              gridRowStart: segment.y + 1 
            }}
            className={`shadow-[0_0_5px_#00ffff] ${i === 0 ? 'bg-[#00ffff] z-10' : 'bg-[#00ffff]/60'}`}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
            gridColumnStart: food.x + 1, 
            gridRowStart: food.y + 1 
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]"
        />

        {/* Overlays */}
        <AnimatePresence>
          {gameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center z-20"
            >
              <h2 className="text-4xl font-pixel text-[#ff00ff] mb-8 glitch-text">FATAL_ERROR</h2>
              <p className="text-[#00ffff] mb-10 font-pixel text-xs uppercase">FINAL_SCORE: {score}</p>
              <button 
                onClick={resetGame}
                className="px-8 py-4 border-4 border-[#00ffff] text-[#00ffff] text-lg font-pixel hover:bg-[#00ffff] hover:text-black transition-all shadow-[0_0_20px_#00ffff] uppercase"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
          
          {isPaused && !gameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/60 flex items-center justify-center z-10"
            >
              <div className="text-[#00ffff] text-lg font-pixel animate-pulse">_STANDBY_</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="text-[8px] text-[#00ffff]/60 font-pixel uppercase leading-relaxed">
          &gt; INPUT: ARROW_KEYS<br/>
          &gt; AVOID: BOUNDARY_COLLISION
        </div>
        <div className="text-[8px] text-[#ff00ff]/60 font-pixel uppercase text-right leading-relaxed">
          &gt; TARGET: NEON_ORBS<br/>
          &gt; STATUS: ENCRYPTED
        </div>
      </div>
    </div>
  );
};
