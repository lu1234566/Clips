import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, FastForward, Scissors, Trash2, ZoomIn, ZoomOut, Maximize2, Sparkles, Sliders, Music, Video, Subtitles, RefreshCw } from 'lucide-react';
import { MatchScenario } from '../types';

interface ManualEditorProps {
  selectedScenario: MatchScenario | null;
}

export interface TimelineClip {
  id: string;
  type: 'video' | 'audio' | 'subtitle' | 'effect';
  start: number; // percent
  width: number; // percent
  color: string;
  name: string;
}

export default function ManualEditor({ selectedScenario }: ManualEditorProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timelineZoom, setTimelineZoom] = useState(100);
  const [currentTimePercent, setCurrentTimePercent] = useState(35);
  
  // Custom video properties state
  const [speedRamp, setSpeedRamp] = useState(1.0); // 0.25x to 4x
  const [motionBlur, setMotionBlur] = useState(true);
  const [colorTemp, setColorTemp] = useState(50); // slider 0-100
  const [contrast, setContrast] = useState(60); // slider 0-100
  const [saturation, setSaturation] = useState(70); // slider 0-100

  // Standard interactive track lists
  const [clips, setClips] = useState<TimelineClip[]>([
    { id: '1', type: 'video', start: 0, width: 45, color: 'bg-orange-600/40 border-orange-500', name: 'Ash_Entry_Oregon.mp4' },
    { id: '2', type: 'video', start: 45, width: 35, color: 'bg-orange-600/40 border-orange-500', name: 'Ash_Kill_Laundry.mp4' },
    { id: '3', type: 'video', start: 80, width: 20, color: 'bg-orange-600/40 border-orange-500', name: 'Ash_Ace_Flick.mp4' },
    
    { id: '4', type: 'audio', start: 0, width: 100, color: 'bg-purple-600/40 border-purple-500', name: 'Neon_Breach_Soundtrack.mp3' },
    
    { id: '5', type: 'subtitle', start: 10, width: 20, color: 'bg-blue-600/40 border-blue-500', name: '"WHAT WAS THAT?!"' },
    { id: '6', type: 'subtitle', start: 45, width: 15, color: 'bg-blue-600/40 border-blue-500', name: '"OMG HE IS INSANE"' },
    { id: '7', type: 'subtitle', start: 82, width: 18, color: 'bg-blue-600/40 border-blue-500', name: '"ACE COMPLETO! 🔥"' },
    
    { id: '8', type: 'effect', start: 42, width: 8, color: 'bg-yellow-600/40 border-yellow-500', name: 'Zoom_Impact_Beat' },
    { id: '9', type: 'effect', start: 80, width: 6, color: 'bg-red-600/40 border-red-500', name: 'Glow_Red_Ace' },
  ]);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.round((x / rect.width) * 100);
    setCurrentTimePercent(pct);
  };

  const handleSplit = () => {
    alert(`Corte efetuado no ponto ${currentTimePercent}% da timeline! O SiegeCut AI separou o clipe em duas trilhas.`);
  };

  const handleTrim = () => {
    alert('Ajuste fino (Trim) do clipe ativo efetuado com sucesso.');
  };

  const handleRippleDelete = () => {
    alert('Ripple Delete executado! Espaços vazios removidos e sincronia de trilhas reestabelecida.');
  };

  const resetFilters = () => {
    setSpeedRamp(1.0);
    setMotionBlur(true);
    setColorTemp(50);
    setContrast(50);
    setSaturation(50);
  };

  return (
    <div className="space-y-6" id="manual-editor">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Sliders className="w-6 h-6 text-orange-500" /> Editor Manual Avançado
          </h1>
          <p className="text-zinc-400 text-sm">
            Ajuste fino com múltiplas trilhas, rampa de velocidade (Speed Ramp), efeitos visuais e correção de cor.
          </p>
        </div>

        {/* Top controls */}
        <div className="flex gap-2">
          <button
            onClick={resetFilters}
            className="px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-850 text-xs font-mono flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> RESETAR CORES
          </button>
        </div>
      </div>

      {/* Grid Layout: Video Stage + Filter Control */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Video Preview Canvas (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[380px] overflow-hidden">
            
            {/* Visual simulation of color corrected video */}
            <div className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-40 filter transition-all"
                 style={{
                   backgroundImage: `url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200')`,
                   filter: `contrast(${contrast + 50}%) saturate(${saturation + 50}%) brightness(${100}%)`,
                 }}
            />

            {/* Dark contrast layer */}
            <div className="absolute inset-0 bg-zinc-950/60" />

            {/* Simulated HUD layout */}
            <div className="absolute top-4 left-4 right-4 flex justify-between text-[11px] font-mono text-zinc-400 z-10 pointer-events-none">
              <span className="bg-orange-500 text-white font-bold px-2 py-0.5 rounded">MODO MANUAL</span>
              <span>MAPA: {selectedScenario?.map || 'OREGON'}</span>
            </div>

            {/* Main Interactive Playback state */}
            <div className="z-10 text-center space-y-3 p-6 bg-zinc-950/70 border border-zinc-800/80 rounded-xl backdrop-blur max-w-md">
              <div className="text-sm font-mono text-orange-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4 text-yellow-400" /> TIMELINE REPRODUÇÃO R6
              </div>
              <h3 className="text-white font-bold text-base leading-snug">
                {selectedScenario?.title || 'Selecione uma gameplay na aba Highlights ou no Dashboard'}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                Speed Ramp: <strong className="text-white">{speedRamp}x</strong> | Motion Blur: <strong className="text-green-400">{motionBlur ? 'ATIVO' : 'DESATIVO'}</strong>
              </p>
            </div>

            {/* Audio Wave representation synchronized with current percent */}
            <div className="absolute bottom-4 left-4 right-4 h-12 flex items-end gap-0.5 pointer-events-none opacity-20">
              {Array.from({ length: 120 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-t transition-all ${
                    i < currentTimePercent * 1.2 ? 'bg-orange-500' : 'bg-zinc-700'
                  }`}
                  style={{ height: `${Math.abs(Math.sin(i * 0.15)) * 100}%` }}
                />
              ))}
            </div>
          </div>

          {/* Player controls */}
          <div className="bg-zinc-900 border border-zinc-850 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                {isPlaying ? 'PAUSAR' : 'REPRODUZIR'}
              </button>
              <button
                onClick={() => setCurrentTimePercent(0)}
                className="p-2 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white rounded-lg cursor-pointer"
              >
                ⏮
              </button>
            </div>

            {/* Cutting Tools */}
            <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-850 p-1 rounded-lg">
              <button
                onClick={handleSplit}
                className="px-3 py-1.5 hover:bg-zinc-900 text-zinc-300 hover:text-white rounded text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                title="Split clipe selecionado"
              >
                <Scissors className="w-3.5 h-3.5 text-orange-400" /> CORTAR (C)
              </button>
              <button
                onClick={handleTrim}
                className="px-3 py-1.5 hover:bg-zinc-900 text-zinc-300 hover:text-white rounded text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                title="Trim clipes"
              >
                🔧 TRIM
              </button>
              <button
                onClick={handleRippleDelete}
                className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> RIPPLE DELETE
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Professional Video Filters & Tweaks (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-5">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5 border-b border-zinc-800 pb-3">
              🎨 Color Correction & Speed Ramp
            </h3>

            {/* Speed ramp control */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-400 font-bold">Rampa de Velocidade</span>
                <span className="text-orange-400 font-bold">{speedRamp}x</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[0.25, 1.0, 2.0, 4.0].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeedRamp(s)}
                    className={`py-1.5 px-2 rounded font-mono text-xs text-center border cursor-pointer transition-all ${
                      speedRamp === s
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            {/* Motion Blur Toggle */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800">
              <div>
                <span className="text-xs font-bold text-white block">AI Motion Blur</span>
                <span className="text-[10px] text-zinc-500 font-mono">Simulação de desfoque cinematográfico</span>
              </div>
              <input
                type="checkbox"
                checked={motionBlur}
                onChange={(e) => setMotionBlur(e.target.checked)}
                className="w-4 h-4 accent-orange-500 cursor-pointer"
              />
            </div>

            {/* Sliders */}
            <div className="space-y-4 pt-2">
              {/* Temperature */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500">Temperatura de Cor</span>
                  <span className="text-zinc-300">{colorTemp}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={colorTemp}
                  onChange={(e) => setColorTemp(Number(e.target.value))}
                  className="w-full accent-orange-500 bg-zinc-950"
                />
              </div>

              {/* Contrast */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500">Contraste</span>
                  <span className="text-zinc-300">{contrast}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full accent-orange-500 bg-zinc-950"
                />
              </div>

              {/* Saturation */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500">Saturação</span>
                  <span className="text-zinc-300">{saturation}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full accent-orange-500 bg-zinc-950"
                />
              </div>
            </div>

            <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-850 text-[10px] text-zinc-500 font-mono leading-relaxed">
              ⭐ <strong>Dica SiegeCut:</strong> Aumente o contraste para destacar as miras holográficas (1.5x zoom) e use o desfoque de movimento em rampas rápidas.
            </div>
          </div>
        </div>
      </div>

      {/* Multitrack Timeline UI (Full-width detailed visual segment editor) */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-4">
        
        {/* Timeline Header & Zoom bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 text-xs font-mono">
          <div className="flex items-center gap-4">
            <span className="text-white font-bold">MULTITRACK TIMELINE</span>
            <span className="text-zinc-500">Resolução: 1080p / 60 FPS</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTimelineZoom(prev => Math.max(50, prev - 10))}
              className="p-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-zinc-300">{timelineZoom}%</span>
            <button
              onClick={() => setTimelineZoom(prev => Math.min(200, prev + 10))}
              className="p-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tracks Grid */}
        <div className="space-y-2 relative bg-zinc-950 rounded-xl p-2.5 border border-zinc-850 overflow-x-auto min-w-[600px]">
          
          {/* Playback Cursor Line */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-orange-500 z-20 cursor-pointer"
            style={{ left: `${currentTimePercent}%` }}
          >
            <div className="w-3 h-3 bg-orange-500 rounded-full -ml-[5px] -mt-1 shadow shadow-orange-500/50" />
          </div>

          {/* Visual Time Indicators */}
          <div className="h-6 border-b border-zinc-850/60 relative flex items-center pointer-events-none text-[9px] text-zinc-600 font-mono select-none">
            {Array.from({ length: 11 }).map((_, i) => (
              <span key={i} className="absolute" style={{ left: `${i * 10}%` }}>
                00:{(i * 3).toString().padStart(2, '0')}
              </span>
            ))}
          </div>

          {/* Track 1: VIDEO */}
          <div className="flex items-center gap-2 h-10 group">
            <div className="w-24 text-[10px] font-mono font-bold text-zinc-500 uppercase flex items-center gap-1">
              <Video className="w-3.5 h-3.5 text-orange-400" /> VÍDEO
            </div>
            <div className="flex-1 bg-zinc-900/60 border border-zinc-850/40 rounded-lg relative h-full overflow-hidden" onClick={handleTimelineClick}>
              {clips.filter(c => c.type === 'video').map((c) => (
                <div
                  key={c.id}
                  className={`absolute top-0.5 bottom-0.5 rounded-md border p-1 text-[9px] font-mono text-zinc-200 select-none cursor-pointer flex items-center truncate ${c.color}`}
                  style={{ left: `${c.start}%`, width: `${c.width}%` }}
                >
                  📺 {c.name}
                </div>
              ))}
            </div>
          </div>

          {/* Track 2: AUDIO */}
          <div className="flex items-center gap-2 h-10 group">
            <div className="w-24 text-[10px] font-mono font-bold text-zinc-500 uppercase flex items-center gap-1">
              <Music className="w-3.5 h-3.5 text-purple-400" /> ÁUDIO
            </div>
            <div className="flex-1 bg-zinc-900/60 border border-zinc-850/40 rounded-lg relative h-full overflow-hidden" onClick={handleTimelineClick}>
              {clips.filter(c => c.type === 'audio').map((c) => (
                <div
                  key={c.id}
                  className={`absolute top-0.5 bottom-0.5 rounded-md border p-1 text-[9px] font-mono text-zinc-200 select-none cursor-pointer flex items-center truncate ${c.color}`}
                  style={{ left: `${c.start}%`, width: `${c.width}%` }}
                >
                  🎵 {c.name}
                </div>
              ))}
            </div>
          </div>

          {/* Track 3: LEGENDAS */}
          <div className="flex items-center gap-2 h-10 group">
            <div className="w-24 text-[10px] font-mono font-bold text-zinc-500 uppercase flex items-center gap-1">
              <Subtitles className="w-3.5 h-3.5 text-blue-400" /> LEGENDAS
            </div>
            <div className="flex-1 bg-zinc-900/60 border border-zinc-850/40 rounded-lg relative h-full overflow-hidden" onClick={handleTimelineClick}>
              {clips.filter(c => c.type === 'subtitle').map((c) => (
                <div
                  key={c.id}
                  className={`absolute top-0.5 bottom-0.5 rounded-md border p-1 text-[9px] font-mono text-zinc-200 select-none cursor-pointer flex items-center truncate ${c.color}`}
                  style={{ left: `${c.start}%`, width: `${c.width}%` }}
                >
                  💬 {c.name}
                </div>
              ))}
            </div>
          </div>

          {/* Track 4: EFEITOS IA */}
          <div className="flex items-center gap-2 h-10 group">
            <div className="w-24 text-[10px] font-mono font-bold text-zinc-500 uppercase flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" /> EFEITOS IA
            </div>
            <div className="flex-1 bg-zinc-900/60 border border-zinc-850/40 rounded-lg relative h-full overflow-hidden" onClick={handleTimelineClick}>
              {clips.filter(c => c.type === 'effect').map((c) => (
                <div
                  key={c.id}
                  className={`absolute top-0.5 bottom-0.5 rounded-md border p-1 text-[9px] font-mono text-zinc-200 select-none cursor-pointer flex items-center truncate ${c.color}`}
                  style={{ left: `${c.start}%`, width: `${c.width}%` }}
                >
                  ✨ {c.name}
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="flex justify-between text-[11px] text-zinc-500 font-mono pt-1">
          <span>Clique em qualquer track para mover a agulha de reprodução instantaneamente</span>
          <span className="text-orange-500 font-bold">● SiegeCut Multi-threading habilitado</span>
        </div>
      </div>
    </div>
  );
}
