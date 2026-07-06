import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ToggleLeft, ToggleRight, Sparkles, AlertCircle, Crosshair, Trophy, Award, Trash, Edit3, Settings } from 'lucide-react';
import { OverlayConfig } from '../types';

export default function TemplatesOverlays() {
  const [overlays, setOverlays] = useState<OverlayConfig[]>([
    { id: 'ov-1', name: 'R6 Kill Counter', enabled: true, type: 'killCounter', text: 'KILLS: [X]', color: '#f97316', scale: 1.1, position: 'top-left' },
    { id: 'ov-2', name: 'Ace Alert Hype', enabled: true, type: 'aceAlert', text: '💥 ACE DETECTADO 💥', color: '#eab308', scale: 1.3, position: 'center' },
    { id: 'ov-3', name: 'Clutch Alarm', enabled: false, type: 'clutchAlert', text: '🏆 IMPOSSÍVEL CLUTCH 1vX 🏆', color: '#a855f7', scale: 1.2, position: 'center' },
    { id: 'ov-4', name: 'MVP Golden Badge', enabled: true, type: 'mvpBadge', text: '🏆 MVP DA RODADA 🏆', color: '#10b981', scale: 1.0, position: 'bottom-center' }
  ]);

  const [activeOverlayId, setActiveOverlayId] = useState<string>('ov-1');

  const toggleOverlay = (id: string) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, enabled: !o.enabled } : o));
  };

  const updateOverlayText = (id: string, text: string) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, text } : o));
  };

  const updateOverlayColor = (id: string, color: string) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, color } : o));
  };

  const updateOverlayScale = (id: string, scale: number) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, scale } : o));
  };

  const updateOverlayPosition = (id: string, position: OverlayConfig['position']) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, position } : o));
  };

  const activeOverlay = overlays.find(o => o.id === activeOverlayId);

  return (
    <div className="space-y-6" id="templates-overlays">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Award className="w-6 h-6 text-orange-500" /> Overlays & Alertas Gamer
        </h1>
        <p className="text-zinc-400 text-sm">
          Crie e gerencie overlays automáticos acionados pela inteligência artificial durante as suas eliminações e momentos de clutch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Overlays list & Customizer (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Settings className="w-4 h-4 text-orange-500" /> Seus Overlays Dinâmicos
            </h3>

            <div className="space-y-2.5">
              {overlays.map((ov) => (
                <div
                  key={ov.id}
                  onClick={() => setActiveOverlayId(ov.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    activeOverlayId === ov.id
                      ? 'bg-zinc-800/80 border-orange-500'
                      : 'bg-zinc-950 border-zinc-850 hover:border-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-zinc-900 text-zinc-400 border border-zinc-800">
                      {ov.type === 'killCounter' ? <Crosshair className="w-4 h-4 text-orange-400" /> :
                       ov.type === 'aceAlert' ? <Sparkles className="w-4 h-4 text-yellow-400" /> :
                       ov.type === 'clutchAlert' ? <Trophy className="w-4 h-4 text-purple-400" /> :
                       <Award className="w-4 h-4 text-green-400" />}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">{ov.name}</span>
                      <span className="text-[10px] text-zinc-500 font-mono">Posição: {ov.position}</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleOverlay(ov.id);
                    }}
                    className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {ov.enabled ? (
                      <ToggleRight className="w-7 h-7 text-green-500" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-zinc-600" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {activeOverlay && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-mono font-bold text-orange-400 uppercase tracking-widest">
                ⚙️ Customizar: {activeOverlay.name}
              </h4>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-zinc-400">TEXTO EXIBIDO NO VIDEO</label>
                  <input
                    type="text"
                    value={activeOverlay.text}
                    onChange={(e) => updateOverlayText(activeOverlay.id, e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-orange-500 focus:outline-none rounded-xl px-3 py-2 text-xs text-white font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-zinc-400">COR DO OVERLAY</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={activeOverlay.color}
                        onChange={(e) => updateOverlayColor(activeOverlay.id, e.target.value)}
                        className="w-8 h-8 rounded bg-zinc-950 border border-zinc-800 cursor-pointer"
                      />
                      <span className="text-xs font-mono text-zinc-300">{activeOverlay.color.toUpperCase()}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-zinc-400">ESCALA / TAMANHO</label>
                    <input
                      type="range"
                      min="0.5"
                      max="2.0"
                      step="0.1"
                      value={activeOverlay.scale}
                      onChange={(e) => updateOverlayScale(activeOverlay.id, Number(e.target.value))}
                      className="w-full accent-orange-500 bg-zinc-950"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-zinc-400">POSICIONAMENTO DA IA</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['top-left', 'top-right', 'center', 'bottom-center'] as OverlayConfig['position'][]).map((pos) => (
                      <button
                        key={pos}
                        onClick={() => updateOverlayPosition(activeOverlay.id, pos)}
                        className={`py-1 rounded font-mono text-[9px] uppercase border cursor-pointer text-center ${
                          activeOverlay.position === pos
                            ? 'bg-orange-500 border-orange-500 text-white'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {pos.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Visual Preview Stage (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 flex flex-col justify-between items-center min-h-[480px] relative overflow-hidden">
            
            {/* Simulation Header */}
            <div className="w-full flex items-center justify-between text-xs text-zinc-500 font-mono z-10 border-b border-zinc-900 pb-2.5">
              <span>CANVAS DE PREVIEW DE OVERLAYS</span>
              <span className="text-green-400 font-bold">● RENDERIZADOR DIRECTX ATIVO</span>
            </div>

            {/* Video Canvas Simulation */}
            <div className="relative w-72 h-[380px] bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col justify-between p-4 my-2">
              
              {/* Background gameplay representation */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center opacity-30 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-900/60 pointer-events-none" />

              {/* RENDER ACTIVE OVERLAYS IN REAL-TIME */}
              
              {/* Top-Left Position */}
              <div className="z-10 text-left">
                {overlays.filter(o => o.enabled && o.position === 'top-left').map(o => (
                  <div
                    key={o.id}
                    className="p-1.5 rounded bg-zinc-950/80 border border-zinc-800 inline-block text-[10px] font-bold font-mono transition-transform"
                    style={{ color: o.color, transform: `scale(${o.scale})`, transformOrigin: 'top left' }}
                  >
                    💀 {o.text.replace('[X]', '3')}
                  </div>
                ))}
              </div>

              {/* Top-Right Position */}
              <div className="z-10 text-right absolute top-4 right-4">
                {overlays.filter(o => o.enabled && o.position === 'top-right').map(o => (
                  <div
                    key={o.id}
                    className="p-1.5 rounded bg-zinc-950/80 border border-zinc-800 inline-block text-[10px] font-bold font-mono"
                    style={{ color: o.color, transform: `scale(${o.scale})`, transformOrigin: 'top right' }}
                  >
                    ⚡ {o.text}
                  </div>
                ))}
              </div>

              {/* Center Position (Hype alerts like Ace, Clutch) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pointer-events-none z-10">
                {overlays.filter(o => o.enabled && o.position === 'center').map(o => (
                  <motion.div
                    key={o.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: o.scale, opacity: 1 }}
                    transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
                    className="p-3 rounded-lg border text-center font-extrabold tracking-wider bg-zinc-950/90 border-yellow-500/40 drop-shadow-[0_0_15px_rgba(234,179,8,0.2)]"
                    style={{ color: o.color }}
                  >
                    <span className="block text-xs uppercase tracking-widest">SIEGECUT ALERT</span>
                    <span className="text-[13px] font-mono">{o.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Center Position */}
              <div className="z-10 text-center w-full flex justify-center pb-2">
                {overlays.filter(o => o.enabled && o.position === 'bottom-center').map(o => (
                  <div
                    key={o.id}
                    className="py-1 px-3 rounded bg-zinc-950/90 border border-zinc-800 text-[9px] font-bold tracking-widest font-mono"
                    style={{ color: o.color, transform: `scale(${o.scale})` }}
                  >
                    {o.text}
                  </div>
                ))}
              </div>

            </div>

            {/* Hint */}
            <div className="w-full p-3 bg-zinc-900 border border-zinc-850 rounded-lg text-xs text-zinc-400 font-mono flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>A renderização destes overlays é feita diretamente em tempo real durante a exportação do SiegeCut AI usando os filtros de overlays FFmpeg para garantir a melhor qualidade sem perda de FPS.</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
