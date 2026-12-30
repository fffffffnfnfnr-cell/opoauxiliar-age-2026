import React, { useEffect, useState } from 'react';
import { Coffee, Pause, Play, RotateCcw, Timer, Volume2, VolumeX } from 'lucide-react';

interface PomodoroWidgetProps {
  onLogMinutes: (minutes: number) => void;
}

function playGentleChime(kind: 'focusEnd' | 'breakEnd') {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = kind === 'focusEnd' ? [523.25, 659.25, 783.99] : [659.25, 523.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export const PomodoroWidget: React.FC<PomodoroWidgetProps> = ({ onLogMinutes }) => {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [focusLength, setFocusLength] = useState<25 | 50>(50);
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [elapsedFocusSec, setElapsedFocusSec] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === 'focus') {
            if (soundOn) playGentleChime('focusEnd');
            setMode('break');
            return focusLength === 25 ? 5 * 60 : 10 * 60;
          } else {
            if (soundOn) playGentleChime('breakEnd');
            setMode('focus');
            return focusLength * 60;
          }
        }
        return prev - 1;
      });
      if (mode === 'focus') {
        setElapsedFocusSec((sec) => {
          const next = sec + 1;
          if (next >= 60) {
            onLogMinutes(1);
            return 0;
          }
          return next;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, focusLength, soundOn, onLogMinutes]);

  const toggleLength = () => {
    const next = focusLength === 25 ? 50 : 25;
    setFocusLength(next);
    setRunning(false);
    setMode('focus');
    setSecondsLeft(next * 60);
    setElapsedFocusSec(0);
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(mode === 'focus' ? focusLength * 60 : focusLength === 25 ? 5 * 60 : 10 * 60);
    setElapsedFocusSec(0);
  };

  const switchMode = () => {
    setRunning(false);
    if (mode === 'focus') {
      setMode('break');
      setSecondsLeft(focusLength === 25 ? 5 * 60 : 10 * 60);
    } else {
      setMode('focus');
      setSecondsLeft(focusLength * 60);
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 shadow-xs dark:border-slate-700 dark:bg-slate-800">
      <button
        type="button"
        onClick={switchMode}
        title="Cambiar entre Enfoque y Descanso"
        className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold transition ${
          mode === 'focus'
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
        }`}
      >
        {mode === 'focus' ? <Timer className="h-3.5 w-3.5" /> : <Coffee className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{mode === 'focus' ? 'Estudio' : 'Pausa'}</span>
      </button>

      <span className="font-mono text-sm font-bold tabular-nums text-slate-800 dark:text-slate-100">
        {mins}:{secs}
      </span>

      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        title={running ? 'Pausar Pomodoro' : 'Iniciar Pomodoro'}
        className="rounded-lg bg-emerald-600 p-1.5 text-white transition hover:bg-emerald-700"
      >
        {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>

      <button
        type="button"
        onClick={reset}
        title="Reiniciar temporizador"
        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-stone-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => {
          const next = !soundOn;
          setSoundOn(next);
          if (next) playGentleChime('focusEnd');
        }}
        title={soundOn ? 'Silenciar aviso sonoro' : 'Activar aviso sonoro (probar tono)'}
        className="hidden rounded-lg p-1.5 text-slate-500 transition hover:bg-stone-100 hover:text-emerald-700 sm:inline-flex dark:text-slate-400 dark:hover:bg-slate-700"
      >
        {soundOn ? <Volume2 className="h-3.5 w-3.5 text-emerald-600" /> : <VolumeX className="h-3.5 w-3.5" />}
      </button>

      <button
        type="button"
        onClick={toggleLength}
        title="Alternar bloque 50/10 o 25/5 min"
        className="hidden rounded-md border border-stone-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-stone-100 sm:inline-block dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
      >
        {focusLength}m
      </button>
    </div>
  );
};
