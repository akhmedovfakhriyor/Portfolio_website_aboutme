import { useState, useEffect, useRef } from 'react';
import { SPORTS_DATA } from '../data/portfolioData';
import { Play, Pause, Shuffle } from 'lucide-react';

export function RubiksCubeWidget() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [scramble, setScramble] = useState("R U R' U' D2 F' L B2 R2 D' F2 U2 R2 B2");
  const [solved, setSolved] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scramblesList = [
    "R U R' U' D2 F' L B2 R2 D' F2 U2 R2 B2",
    "F2 D' R2 U B2 R2 D' L2 B2 U2 F' L U' R2 B' F D'",
    "U2 R2 B2 D2 B2 F2 R' B2 L2 F2 U' B D' F' L' U B2",
    "B2 L2 D2 R2 B' U2 F' D2 L2 F' R2 D' L' U R2 F' D2",
  ];

  const handleGenerateScramble = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const next = scramblesList[Math.floor(Math.random() * scramblesList.length)];
    setScramble(next);
    setSolved(false);
    setElapsedTime(0);
    setIsRunning(false);
  };

  const toggleTimer = () => {
    if (isRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      setIsRunning(false);
      setSolved(true);
    } else {
      setElapsedTime(0);
      setSolved(false);
      setIsRunning(true);
      const start = Date.now();
      timerRef.current = setInterval(() => {
        setElapsedTime(Date.now() - start);
      }, 10);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTimer = (ms: number) => {
    const totalSec = ms / 1000;
    return totalSec.toFixed(2) + 's';
  };

  return <div className="solve">
    <code>{scramble}</code>
    <output>{formatTimer(elapsedTime)}</output>
    <small>{isRunning ? 'Timing' : solved ? 'Solved!' : 'Ready'}</small>
    <div className="actions">
      <button className="primary" id="rubiks-toggle-timer-btn" onClick={toggleTimer}>
        {isRunning ? <Pause size={15}/> : <Play size={15}/>}
        {isRunning ? 'Stop timer' : 'Start solve'}
      </button>
      <button id="rubiks-scramble-btn" onClick={handleGenerateScramble}><Shuffle size={16}/> Scramble</button>
    </div>
  </div>;
}
