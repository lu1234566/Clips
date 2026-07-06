import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RefreshCw, Music, Sparkles, AlertTriangle, Eye, Video, Scissors, FileVideo, Radio, Download, Send, Check } from 'lucide-react';
import { MatchScenario, EditMode } from '../types';
import { MOCK_MUSIC_TRACKS } from '../data';

const MAP_BG_IMAGES: Record<string, string> = {
  Oregon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
  Clubhouse: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
  Consulate: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=800',
  Border: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800'
};

const OPERATOR_COLORS: Record<string, { color: string; bg: string; border: string; weapon: string }> = {
  Ash: { color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30', weapon: 'R4-C' },
  Jäger: { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', weapon: '416-C Carbine' },
  Doc: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', weapon: 'MP5' },
  Bandit: { color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', weapon: 'MP7' },
  Thermite: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', weapon: '556XI' },
  Ace: { color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30', weapon: 'AK-12' },
  Azami: { color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/30', weapon: '9x19VSN' },
  Kaid: { color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', weapon: 'AUG A3' },
};

interface HighlightsGeneratorProps {
  scenarios: MatchScenario[];
  selectedScenario: MatchScenario | null;
  onSelectScenario: (scenario: MatchScenario) => void;
}

export default function HighlightsGenerator({
  scenarios,
  selectedScenario,
  onSelectScenario,
}: HighlightsGeneratorProps) {
  const [editMode, setEditMode] = useState<EditMode>('tiktok');
  const [musicTrack, setMusicTrack] = useState<string>('synthwave-siege');
  const [selectedEventId, setSelectedEventId] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(15); // simulated clip length
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [generatedVideo, setGeneratedVideo] = useState<{
    url: string;
    title: string;
    size: string;
    ratio: '9:16' | '16:9';
    mode: EditMode;
    soundtrack: string;
  } | null>(null);

  // Set first scenario if none selected
  useEffect(() => {
    if (!selectedScenario && scenarios.length > 0) {
      onSelectScenario(scenarios[0]);
    }
  }, [scenarios, selectedScenario, onSelectScenario]);

  // Set first event if scenario selected
  useEffect(() => {
    if (selectedScenario && selectedScenario.events.length > 0) {
      setSelectedEventId(selectedScenario.events[0].id);
      setDuration(selectedScenario.events[0].duration);
    }
  }, [selectedScenario]);

  // Timeline playback simulation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            return 0; // loop
          }
          return prev + 0.5;
        });
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, duration]);

  const activeEvent = selectedScenario?.events.find(e => e.id === selectedEventId);

  const startAutomaticGeneration = () => {
    if (!selectedScenario) return;
    setIsGenerating(true);
    setGenerationProgress(0);
    setLogs([]);
    setGeneratedVideo(null);

    const stages = [
      { p: 10, msg: 'Analisando picos de áudio e espectro de frequências de tiros...' },
      { p: 25, msg: 'Analisando feed de eliminações por visão computacional...' },
      { p: 40, msg: `Identificando operador (${selectedScenario.operatorUsed}) e sincronizando HUD...` },
      { p: 55, msg: `Aplicando corte inteligente ao redor de: ${activeEvent?.type || 'Highlights'}...` },
      { p: 70, msg: 'Sincronizando as batidas do áudio com o tempo de abate...' },
      { p: 85, msg: `Convertendo para o modo ${editMode.toUpperCase()} (${editMode === 'youtube' ? '16:9' : '9:16'})...` },
      { p: 95, msg: 'Inserindo overlays automáticos de abates e badges...' },
      { p: 100, msg: 'Compilação de vídeo concluída via FFmpeg!' }
    ];

    let currentStageIndex = 0;
    const interval = setInterval(() => {
      if (currentStageIndex < stages.length) {
        const stage = stages[currentStageIndex];
        setGenerationProgress(stage.p);
        setLogs(prev => [...prev, stage.msg]);
        currentStageIndex++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);

        // Generate mock final output clip metadata
        const isVertical = editMode !== 'youtube';
        setGeneratedVideo({
          url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
          title: `SiegeCut_${selectedScenario.operatorUsed}_${editMode}_Highlight.mp4`,
          size: isVertical ? '14.2 MB' : '38.5 MB',
          ratio: isVertical ? '9:16' : '16:9',
          mode: editMode,
          soundtrack: MOCK_MUSIC_TRACKS.find(t => t.id === musicTrack)?.name || 'Sem som'
        });
      }
    }, 800);
  };

  return (
    <div className="space-y-6" id="highlights-generator">
      {/* Top Banner */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-orange-500 animate-spin-slow" /> Highlights Inteligentes (Auto-Cut)
        </h1>
        <p className="text-zinc-400 text-sm">
          Acelere seu fluxo de edição. Nosso algoritmo inteligente extrai os melhores momentos de R6 instantaneamente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Control Panel - Form (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Scissors className="w-4 h-4 text-orange-500" /> 1. Escolha a Gameplay
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-zinc-500">PROJETO DE ORIGEM</label>
              <select
                className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-3 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                value={selectedScenario?.id || ''}
                onChange={(e) => {
                  const sc = scenarios.find(s => s.id === e.target.value);
                  if (sc) onSelectScenario(sc);
                }}
              >
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    [{s.map}] {s.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedScenario && (
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-zinc-500">EVENTO DE FOCO DA IA</label>
                <div className="grid grid-cols-1 gap-2 max-h-44 overflow-y-auto pr-1">
                  {selectedScenario.events.map((ev) => (
                    <button
                      key={ev.id}
                      onClick={() => {
                        setSelectedEventId(ev.id);
                        setDuration(ev.duration);
                        setCurrentTime(0);
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        selectedEventId === ev.id
                          ? 'bg-orange-500/10 border-orange-500 text-white'
                          : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-zinc-400'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold font-mono text-white block">
                          {ev.type}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          Operador: {ev.operator} | Temp: {ev.timestamp}s
                        </span>
                      </div>
                      <span className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono px-1.5 py-0.5 rounded">
                        {ev.duration}s
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-orange-500" /> 2. Modo e Trilha Sonora
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-zinc-500">MODO DE EDIÇÃO IA</label>
              <div className="grid grid-cols-2 gap-2">
                {(['tiktok', 'shorts', 'youtube', 'montage', 'funny'] as EditMode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setEditMode(mode)}
                    className={`py-2 px-3 rounded-lg border text-xs font-mono font-bold capitalize transition-all cursor-pointer ${
                      editMode === mode
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {mode === 'tiktok' ? 'TikTok (9:16)' : mode === 'shorts' ? 'Shorts (9:16)' : mode === 'youtube' ? 'YouTube (16:9)' : mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-zinc-500">MÚSICA (SINCRONIA AUTOMÁTICA)</label>
              <div className="space-y-2">
                {MOCK_MUSIC_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    onClick={() => setMusicTrack(track.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg border text-left transition-colors cursor-pointer text-xs ${
                      musicTrack === track.id
                        ? 'bg-orange-500/10 border-orange-500/40 text-orange-400'
                        : 'bg-zinc-950 border-zinc-850 hover:border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Music className="w-3.5 h-3.5" />
                      <span className="font-semibold text-zinc-200 truncate">{track.name}</span>
                    </div>
                    <span className="text-[9px] font-mono bg-zinc-900 px-1 py-0.5 rounded text-zinc-500">
                      {track.bpm} BPM
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800/60">
              <label className="text-xs font-mono font-bold text-zinc-500">COMENTÁRIOS / AJUSTE PERSONALIZADO DA IA</label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Ex: 'Adicione zoom dramático no abate, sincronize o drop da música com o tiro de C4, use câmera lenta...'"
                rows={2}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs focus:border-orange-500 focus:outline-none text-white placeholder:text-zinc-600 font-mono"
              />
            </div>

            <button
              onClick={startAutomaticGeneration}
              disabled={isGenerating || !selectedScenario}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-mono font-bold text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
            >
              <Sparkles className="w-4 h-4 animate-pulse" /> GERAR MELHOR VÍDEO
            </button>
          </div>
        </div>

        {/* Right Preview Panel - Interactive Video Simulator (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-zinc-950 border border-zinc-850 rounded-2xl p-4 md:p-6">
            
            {/* Real-time Video Simulator Frame */}
            <div className="md:col-span-7 flex flex-col items-center justify-center bg-zinc-900 border border-zinc-800 rounded-xl p-4 min-h-[420px] relative overflow-hidden">
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-950/80 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                PREVIEW {editMode.toUpperCase()}
              </div>

              {/* Layout simulation: Vertical 9:16 or Horizontal 16:9 */}
              <div
                className={`relative bg-zinc-950 border border-zinc-800 shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  editMode === 'youtube'
                    ? 'w-full aspect-video max-w-xl'
                    : 'w-64 h-[400px] rounded-xl'
                }`}
              >
                {/* Simulated Game Footage (High precision game UI render) */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                  style={{ backgroundImage: `url('${selectedScenario ? MAP_BG_IMAGES[selectedScenario.map] : MAP_BG_IMAGES.Oregon}')` }}
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/80 pointer-events-none" />

                {/* Grid Scanline effect for video aesthetics */}
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.06),_rgba(0,255,0,0.02),_rgba(0,0,255,0.06))] bg-[size:100%_4px,_6px_100%]" />

                {/* Dynamic Operator Badge watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                  <div className={`text-center font-black uppercase text-4xl tracking-widest select-none ${(selectedScenario && OPERATOR_COLORS[selectedScenario.operatorUsed]) ? OPERATOR_COLORS[selectedScenario.operatorUsed].color : 'text-orange-500'}`}>
                    {selectedScenario?.operatorUsed || 'R6'}
                  </div>
                </div>

                {/* HUD Elements */}
                <div className="p-3 z-10 flex items-center justify-between text-white font-mono text-[10px] pointer-events-none bg-gradient-to-b from-black/80 to-transparent">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    <span className="bg-red-600 px-1 py-0.5 rounded text-[8px] text-white font-extrabold uppercase tracking-wider">● REC</span>
                    <span>ROUND 3</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <span className="text-[9px] bg-zinc-900/80 px-1.5 py-0.5 rounded border border-zinc-700/50">14ms</span>
                    <span>{selectedScenario?.map.toUpperCase()}</span>
                  </div>
                </div>

                {/* Center visual: FPS Target indicator or Weapon Crosshair */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    {/* Outer circle with ticks */}
                    <div className="absolute inset-0 border border-orange-500/30 rounded-full animate-spin-slow" />
                    {/* Inner tactical reticle */}
                    <div className="w-6 h-6 border-2 border-dashed border-orange-500 rounded-full flex items-center justify-center opacity-80">
                      <div className="w-1 h-1 bg-red-500 rounded-full shadow-glow" />
                    </div>
                    {/* Crosshair guidelines */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-[1px] h-3 bg-orange-500/60 top-0" />
                    <div className="absolute left-1/2 -translate-x-1/2 w-[1px] h-3 bg-orange-500/60 bottom-0" />
                    <div className="absolute top-1/2 -translate-y-1/2 h-[1px] w-3 bg-orange-500/60 left-0" />
                    <div className="absolute top-1/2 -translate-y-1/2 h-[1px] w-3 bg-orange-500/60 right-0" />
                  </div>
                </div>

                {/* Interactive Killfeed / Tactical overlays / Subtitles */}
                <div className="p-3 z-10 space-y-2 pointer-events-none bg-gradient-to-t from-black/90 via-black/20 to-transparent">
                  {isPlaying && activeEvent && currentTime > 3 && (
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="p-2.5 rounded bg-zinc-950/90 border border-orange-500/60 backdrop-blur-md max-w-[200px] shadow-lg shadow-black/50 animate-pulse"
                    >
                      <span className="text-[9px] font-mono font-bold text-orange-400 block uppercase tracking-wider flex items-center gap-1">
                        💥 {activeEvent.type} REGISTRADO
                      </span>
                      <p className="text-[10px] text-zinc-100 leading-tight font-sans font-medium">
                        {activeEvent.description}
                      </p>
                    </motion.div>
                  )}

                  {/* Weapon Status HUD & Subtitles Overlay */}
                  <div className="space-y-1.5">
                    {/* Subtitles when playing */}
                    {isPlaying && (
                      <div className="text-center">
                        <span className="text-xs font-bold text-yellow-400 tracking-wide uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] bg-black/55 px-2 py-0.5 rounded inline-block text-center max-w-[90%]">
                          &quot;WHAT A CRAZY SHOT! 🔥&quot;
                        </span>
                      </div>
                    )}

                    {/* Bottom HUD Bar */}
                    <div className="flex items-end justify-between text-white font-mono text-[9px] pt-1 border-t border-white/10">
                      {/* Health Gauges */}
                      <div className="flex flex-col gap-0.5 w-1/2">
                        <div className="flex justify-between items-center text-[8px] text-zinc-400 font-bold uppercase">
                          <span>HP</span>
                          <span className="text-white">100 / 100</span>
                        </div>
                        <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full w-full" />
                        </div>
                      </div>

                      {/* Ammo & Gun */}
                      <div className="text-right">
                        <span className="text-zinc-400 block text-[7px] uppercase font-bold tracking-wider">
                          {(selectedScenario && OPERATOR_COLORS[selectedScenario.operatorUsed]) ? OPERATOR_COLORS[selectedScenario.operatorUsed].weapon : 'G36C'}
                        </span>
                        <span className="text-white font-black text-xs">30</span>
                        <span className="text-zinc-400 text-[10px]"> / 120</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline control */}
              <div className="w-full mt-4 space-y-2 z-10">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="text-orange-400">🔥 Corte: {activeEvent?.type || 'Sem evento'}</span>
                  <span>{currentTime.toFixed(1)}s / {duration}s</span>
                </div>
                <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-orange-500 h-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                <div className="flex justify-center gap-4 pt-1">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <button
                    onClick={() => { setCurrentTime(0); setIsPlaying(true); }}
                    className="p-2 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right side within card: Generation logs & Output results (5 cols) */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-4">
              <div className="bg-zinc-900 border border-zinc-850 rounded-xl p-4 flex-1 flex flex-col justify-between min-h-[220px]">
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-400 mb-3 flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-orange-500 animate-pulse" /> MOTOR DE COMPILAÇÃO IA
                  </h4>

                  {!isGenerating && !generatedVideo && (
                    <div className="text-xs text-zinc-500 flex flex-col items-center justify-center h-44 text-center space-y-2">
                      <FileVideo className="w-8 h-8 text-zinc-600" />
                      <p>Nenhum vídeo compilado ainda.<br />Selecione os parâmetros e clique em <strong>Gerar Melhor Vídeo</strong>.</p>
                    </div>
                  )}

                  {isGenerating && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-orange-400 font-bold">Compilando render...</span>
                        <span className="text-white">{generationProgress}%</span>
                      </div>
                      <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-orange-500 h-full transition-all duration-300"
                          style={{ width: `${generationProgress}%` }}
                        />
                      </div>
                      <div className="bg-zinc-950 rounded-lg p-2 max-h-36 overflow-y-auto font-mono text-[9px] text-zinc-500 space-y-1">
                        {logs.map((log, i) => (
                          <div key={i} className="flex gap-1.5">
                            <span className="text-orange-500">▶</span>
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {generatedVideo && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-3"
                    >
                      <div className="p-2.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-1.5 text-xs font-bold font-mono">
                        <Check className="w-4 h-4 bg-green-500/20 rounded-full p-0.5" /> VÍDEO CONCLUÍDO!
                      </div>
                      <div className="space-y-2 bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-[11px] font-mono">
                        <div>
                          <span className="text-zinc-500 block">Nome do arquivo:</span>
                          <span className="text-white font-bold break-all">{generatedVideo.title}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Formato / Proporção:</span>
                          <span className="text-orange-400 font-bold">{generatedVideo.mode.toUpperCase()} ({generatedVideo.ratio})</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Tamanho de arquivo:</span>
                          <span className="text-zinc-300 font-semibold">{generatedVideo.size}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block">Trilha de Sincronia:</span>
                          <span className="text-yellow-400">{generatedVideo.soundtrack}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => alert('Vídeo renderizado com sucesso para a pasta de exportação local do SiegeCut AI!')}
                          className="flex-1 py-2 px-3 bg-green-500 hover:bg-green-600 text-white font-bold font-mono text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-green-500/10"
                        >
                          <Download className="w-3.5 h-3.5" /> Baixar MP4
                        </button>
                        <button
                          onClick={() => alert('Integração com mídias sociais: clipe enviado para rascunhos do seu TikTok/YouTube!')}
                          className="py-2 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 rounded-lg transition-colors cursor-pointer"
                          title="Publicar direto"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="p-3 bg-zinc-950/80 rounded-lg border border-zinc-850 text-[10px] text-zinc-500 leading-relaxed font-mono">
                  💡 <strong>Dica da IA:</strong> Vídeos verticais de R6 Siege com legendas dinâmicas e transições rápidas têm <strong>3x mais retenção</strong> no TikTok.
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
