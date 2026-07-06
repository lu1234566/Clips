import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Subtitles, Sparkles, Image, Check, AlertCircle, RefreshCw, Send, HelpCircle, Download, FileText, Wand2, Type } from 'lucide-react';
import { Subtitle, ThumbnailConfig } from '../types';
import { MOCK_TITLES } from '../data';

export default function SubtitlesTitles() {
  const [activeTab, setActiveTab] = useState<'subtitles' | 'titles' | 'thumbnails'>('subtitles');
  
  // Subtitles States
  const [subStyle, setSubStyle] = useState<'tiktok' | 'shorts' | 'beast' | 'minimal'>('tiktok');
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [subtitlesList, setSubtitlesList] = useState<Subtitle[]>([
    { id: 'sub-1', timeStart: 1.2, timeEnd: 3.5, text: 'WHAT WAS THAT SHOT?! 😱', style: 'tiktok', animation: 'bounce', color: '#facc15' },
    { id: 'sub-2', timeStart: 4.0, timeEnd: 6.8, text: 'ELE TENTOU ME DAR SPAWN PEEK! 💀', style: 'tiktok', animation: 'scale', color: '#ffffff' },
    { id: 'sub-3', timeStart: 8.5, timeEnd: 11.2, text: 'ACE COMPLETO! 🥇🔥 #rainbow6', style: 'tiktok', animation: 'fade', color: '#f97316' }
  ]);

  // Title Generator States
  const [keyword, setKeyword] = useState('Ash R4-C Ace');
  const [operator, setOperator] = useState('Ash');
  const [styleMode, setStyleMode] = useState('tiktok');
  const [generatedTitles, setGeneratedTitles] = useState<string[]>(MOCK_TITLES.tiktok);
  const [isGeneratingTitles, setIsGeneratingTitles] = useState(false);

  // Thumbnail Generator States
  const [thumbConfig, setThumbConfig] = useState<ThumbnailConfig>({
    background: 'oregon_sunset',
    operatorId: 'Ash',
    showExplosions: true,
    glowColor: '#f97316',
    titleText: 'THIS RUSH SHOULD BE',
    subtitleText: 'ILLEGAL! 💀',
    playerCutoutUrl: 'Ash',
    textSize: 32,
    textX: 50,
    textY: 45,
    operatorX: 70,
    operatorY: 50,
    operatorScale: 1.0,
  });

  const [isGeneratingThumb, setIsGeneratingThumb] = useState(false);
  const [generatedThumbData, setGeneratedThumbData] = useState<any>(null);

  // Subtitle transcribing simulation
  const handleStartTranscription = () => {
    setIsTranscribing(true);
    setTimeout(() => {
      setIsTranscribing(false);
      alert('Áudio transcrito e sincronizado automaticamente! Novas legendas geradas com estilo TikTok.');
    }, 2000);
  };

  // Title generation calling API
  const handleGenerateTitles = async () => {
    setIsGeneratingTitles(true);
    try {
      const response = await fetch('/api/generate-titles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, style: styleMode, operatorName: operator })
      });
      const data = await response.json();
      if (data.titles) {
        setGeneratedTitles(data.titles);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingTitles(false);
    }
  };

  // Thumbnail generation calling API
  const handleGenerateThumb = async () => {
    setIsGeneratingThumb(true);
    try {
      const response = await fetch('/api/generate-thumbnail-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operator: thumbConfig.operatorId, map: thumbConfig.background })
      });
      const data = await response.json();
      setGeneratedThumbData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingThumb(false);
    }
  };

  return (
    <div className="space-y-6" id="subtitles-titles">
      {/* Tab Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-orange-500" /> Legendas & Thumbnails IA
          </h1>
          <p className="text-zinc-400 text-sm">
            Legendas automatizadas, criador de títulos clickbait premium e gerador de miniaturas táticas de R6.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('subtitles')}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
              activeTab === 'subtitles' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            💬 LEGENDAS IA
          </button>
          <button
            onClick={() => setActiveTab('titles')}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
              activeTab === 'titles' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            ✍️ TÍTULOS COORDENADOS
          </button>
          <button
            onClick={() => setActiveTab('thumbnails')}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
              activeTab === 'thumbnails' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            🖼️ THUMBNAILS IA
          </button>
        </div>
      </div>

      {/* Tab Content 1: SUBTITLES */}
      {activeTab === 'subtitles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Subtitles controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                💎 Estilo das Legendas Automáticas
              </h3>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'tiktok', name: 'Estilo TikTok', desc: 'Legendas amarelas, fonte de alta retenção' },
                  { id: 'shorts', name: 'Estilo Shorts', desc: 'Legendas centralizadas com bordas pretas' },
                  { id: 'beast', name: 'MrBeast Style', desc: 'Cores alternadas rápidas e animação' },
                  { id: 'minimal', name: 'Minimalist Clean', desc: 'Fonte fina e discreta ao rodapé' }
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setSubStyle(st.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      subStyle === st.id
                        ? 'bg-orange-500/10 border-orange-500 text-white shadow-lg'
                        : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-bold block">{st.name}</span>
                    <span className="text-[9px] text-zinc-500 block leading-tight mt-0.5">{st.desc}</span>
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-zinc-800/60">
                <button
                  onClick={handleStartTranscription}
                  disabled={isTranscribing}
                  className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-mono font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTranscribing ? 'animate-spin' : ''}`} />
                  {isTranscribing ? 'Transcrevendo Voz da Gameplay...' : 'TRANSCREVER & TRADUZIR COM IA'}
                </button>
              </div>
            </div>

            {/* List of generated subtitles */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-mono font-bold text-zinc-400">LEGENDA DO TIMELINE</h4>
                <span className="text-[10px] text-zinc-500 font-mono">3 Segmentos Detectados</span>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {subtitlesList.map((sub) => (
                  <div key={sub.id} className="p-3 bg-zinc-950 border border-zinc-850 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>Início: {sub.timeStart}s | Fim: {sub.timeEnd}s</span>
                      <span className="text-orange-400">Estilo {subStyle.toUpperCase()}</span>
                    </div>
                    <input
                      type="text"
                      value={sub.text}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSubtitlesList(prev => prev.map(s => s.id === sub.id ? { ...s, text: val } : s));
                      }}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-orange-500 font-sans"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Subtitle Preview Stage */}
          <div className="lg:col-span-7 bg-zinc-950 border border-zinc-850 rounded-2xl p-6 flex flex-col justify-between items-center min-h-[420px]">
            <div className="w-full text-xs text-zinc-500 font-mono border-b border-zinc-900 pb-2 flex justify-between">
              <span>PREVIEW EM TEMPO REAL DAS LEGENDAS</span>
              <span className="text-orange-500 font-bold">ESTILO {subStyle.toUpperCase()}</span>
            </div>

            {/* Video preview simulation */}
            <div className="relative w-64 h-[340px] bg-zinc-900 rounded-xl border border-zinc-850 shadow-2xl overflow-hidden flex flex-col justify-end p-6 my-2">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />

              {/* Center crosshair */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-white rounded-full" />
                </div>
              </div>

              {/* RENDER ACTIVE SUBTITLE WITH STYLING */}
              <div className="z-10 text-center space-y-4">
                <div className="inline-block p-1 bg-zinc-950/80 border border-zinc-800 text-[9px] font-mono text-zinc-400 rounded">
                  🗣️ Áudio Original: PT-BR (Auto)
                </div>

                {subStyle === 'tiktok' && (
                  <motion.div
                    animate={{ scale: [0.95, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-yellow-400 font-extrabold text-base uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-wide bg-zinc-950/60 py-1.5 px-3 rounded-lg border border-yellow-500/20"
                  >
                    WHAT WAS THAT SHOT?! 😱
                  </motion.div>
                )}

                {subStyle === 'shorts' && (
                  <div className="text-white font-black text-sm tracking-wider uppercase drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.8)] border-b-2 border-orange-500 inline-block px-1">
                    WHAT WAS THAT SHOT?! 😱
                  </div>
                )}

                {subStyle === 'beast' && (
                  <div className="text-green-400 font-extrabold text-lg tracking-widest uppercase rotate-2 transform drop-shadow-[0_4px_0_rgba(0,0,0,1)]">
                    WHAT WAS <span className="text-yellow-300">THAT SHOT?!</span> 😱
                  </div>
                )}

                {subStyle === 'minimal' && (
                  <div className="text-zinc-200 font-medium text-xs tracking-normal bg-zinc-950/90 py-1 px-3.5 rounded border border-zinc-800">
                    What was that shot?! 😱
                  </div>
                )}
              </div>
            </div>

            <div className="w-full text-center text-[10px] text-zinc-500 font-mono">
              Legendas renderizadas automaticamente por áudio/vídeo sincronizado.
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: TITLE GENERATOR */}
      {activeTab === 'titles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              ✍️ Gerador de Títulos Inteligentes
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400">MOMENTO DO HIGHLIGHT</label>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Ex: Ace de Ash, Clutch 1v3, Wallbang"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-orange-500 focus:outline-none rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-400">OPERADOR</label>
                  <input
                    type="text"
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                    placeholder="Ash, Azami, etc"
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-orange-500 focus:outline-none rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-400">ESTILO DO CONTEÚDO</label>
                  <select
                    value={styleMode}
                    onChange={(e) => setStyleMode(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-orange-500 focus:outline-none rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="tiktok">TikTok Hype</option>
                    <option value="youtube">YouTube Clickbait</option>
                    <option value="shorts">YouTube Shorts</option>
                    <option value="funny">Engraçado</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerateTitles}
                disabled={isGeneratingTitles}
                className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-mono font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                {isGeneratingTitles ? 'Gerando Ideias...' : 'GERAR TÍTULOS COM IA'}
              </button>
            </div>
          </div>

          {/* Output titles list */}
          <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              🔥 Títulos Sugeridos para Alta Conversão (CTR)
            </h3>

            <div className="space-y-3">
              {generatedTitles.map((title, i) => (
                <div
                  key={i}
                  className="p-3 bg-zinc-950 border border-zinc-850 hover:border-orange-500/30 rounded-xl flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-orange-500 bg-orange-500/10 px-2.5 py-1 rounded">
                      #{i + 1}
                    </span>
                    <p className="text-xs font-semibold text-white group-hover:text-orange-400 transition-colors">
                      {title}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(title);
                      alert('Título copiado para a área de transferência!');
                    }}
                    className="opacity-0 group-hover:opacity-100 px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-[10px] text-zinc-300 font-mono rounded cursor-pointer transition-all"
                  >
                    COPIAR
                  </button>
                </div>
              ))}
            </div>

            <div className="p-3 bg-zinc-950/80 rounded-lg border border-zinc-850 text-[10px] text-zinc-500 leading-relaxed font-mono">
              💡 Os títulos recomendados pela IA utilizam as métricas de trending das redes sociais e hashtags virais de R6 do momento.
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 3: THUMBNAILS */}
      {activeTab === 'thumbnails' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              🖼️ Gerador de Thumbnail Automática
            </h3>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400">PLANO DE FUNDO (MAPA)</label>
                <select
                  value={thumbConfig.background}
                  onChange={(e) => setThumbConfig({ ...thumbConfig, background: e.target.value as any })}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                >
                  <option value="oregon_sunset">Oregon Sunset (Warm Dusk)</option>
                  <option value="clubhouse_bar">Clubhouse Bar (Neon Cyan)</option>
                  <option value="border_valley">Border Valley (Desert Daylight)</option>
                  <option value="neon_accent">Neon Accent Blue/Magenta</option>
                  <option value="consulate_garage">Consulate Garage (Cold Steel)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400">OPERADOR RECORTE</label>
                <input
                  type="text"
                  value={thumbConfig.operatorId}
                  onChange={(e) => setThumbConfig({ ...thumbConfig, operatorId: e.target.value })}
                  placeholder="Ash, Jäger, Doc"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-400">TEXTO PRINCIPAL</label>
                  <input
                    type="text"
                    value={thumbConfig.titleText}
                    onChange={(e) => setThumbConfig({ ...thumbConfig, titleText: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-400">TEXTO COMPLEMENTAR</label>
                  <input
                    type="text"
                    value={thumbConfig.subtitleText}
                    onChange={(e) => setThumbConfig({ ...thumbConfig, subtitleText: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-850">
                <div>
                  <span className="text-xs font-bold text-white block">Inserir Explosões</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Efeito de ação dramático</span>
                </div>
                <input
                  type="checkbox"
                  checked={thumbConfig.showExplosions}
                  onChange={(e) => setThumbConfig({ ...thumbConfig, showExplosions: e.target.checked })}
                  className="w-4 h-4 accent-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500">Tamanho Fonte ({thumbConfig.textSize}px)</span>
                  <input
                    type="range"
                    min="16"
                    max="48"
                    value={thumbConfig.textSize}
                    onChange={(e) => setThumbConfig({ ...thumbConfig, textSize: Number(e.target.value) })}
                    className="w-full accent-orange-500 bg-zinc-950"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500">Glow Operador</span>
                  <input
                    type="color"
                    value={thumbConfig.glowColor}
                    onChange={(e) => setThumbConfig({ ...thumbConfig, glowColor: e.target.value })}
                    className="w-full h-8 bg-zinc-950 border border-zinc-800 rounded cursor-pointer"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerateThumb}
                disabled={isGeneratingThumb}
                className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-mono font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Image className="w-4 h-4" />
                {isGeneratingThumb ? 'Gerando Idéia Thumbnail...' : 'PLANEJAR DESIGN COMPLETO'}
              </button>
            </div>
          </div>

          {/* Preview Thumbnail */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-zinc-950 border border-zinc-850 rounded-2xl p-6 flex flex-col justify-between items-center min-h-[420px] relative">
              <div className="w-full text-xs text-zinc-500 font-mono border-b border-zinc-900 pb-2.5 flex justify-between">
                <span>PREVIEW DA MINIATURA DO VÍDEO (16:9)</span>
                <span className="text-orange-400 font-bold">1920x1080 PRESSED</span>
              </div>

              {/* Real Thumbnail Render Canvas */}
              <div className="relative w-full max-w-md aspect-video bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl overflow-hidden flex items-center justify-between p-6 my-4">
                
                {/* Background color based on selection */}
                <div className={`absolute inset-0 opacity-40 ${
                  thumbConfig.background === 'oregon_sunset' ? 'bg-gradient-to-r from-red-800 via-orange-900 to-amber-900' :
                  thumbConfig.background === 'clubhouse_bar' ? 'bg-gradient-to-r from-cyan-900 via-zinc-950 to-blue-900' :
                  thumbConfig.background === 'border_valley' ? 'bg-gradient-to-r from-yellow-800 via-zinc-900 to-amber-700' :
                  thumbConfig.background === 'neon_accent' ? 'bg-gradient-to-r from-indigo-900 via-zinc-950 to-pink-900' :
                  'bg-gradient-to-r from-slate-900 via-zinc-950 to-emerald-950'
                }`} />

                {/* Explosion particle render overlay if enabled */}
                {thumbConfig.showExplosions && (
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center mix-blend-screen opacity-30" />
                )}

                {/* Slogan Text Render Left */}
                <div className="z-10 max-w-[65%] space-y-1 transform -rotate-3 select-none">
                  <div
                    className="font-black text-white uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,1)] tracking-wider"
                    style={{ fontSize: `${thumbConfig.textSize}px` }}
                  >
                    {thumbConfig.titleText}
                  </div>
                  <div
                    className="font-black uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,1)] tracking-wider"
                    style={{ fontSize: `${thumbConfig.textSize + 4}px`, color: thumbConfig.glowColor }}
                  >
                    {thumbConfig.subtitleText}
                  </div>
                </div>

                {/* Operator character cutout avatar Right */}
                <div className="absolute right-4 bottom-0 z-10 w-36 h-36 flex items-end justify-center">
                  <div
                    className="text-center font-black text-6xl text-white tracking-tighter filter drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] opacity-90"
                    style={{ textShadow: `0 0 15px ${thumbConfig.glowColor}` }}
                  >
                    {thumbConfig.operatorId.toUpperCase().slice(0, 3)}
                  </div>
                </div>

                {/* Border frames */}
                <div className="absolute inset-0 border border-orange-500/10 pointer-events-none" />
              </div>

              {/* Render AI generated design logic */}
              {generatedThumbData && (
                <div className="w-full bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-xs space-y-2">
                  <p className="text-yellow-400 font-bold font-mono">💡 RECOMENDAÇÃO DE COMPOSIÇÃO DA IA:</p>
                  <p className="text-zinc-300 leading-relaxed"><strong className="text-white">Fundamento:</strong> {generatedThumbData.backgroundDesc}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {generatedThumbData.effects.map((ef: string, i: number) => (
                      <span key={i} className="px-2 py-1 bg-zinc-950 border border-zinc-850 text-zinc-400 rounded text-[10px] font-mono">
                        ✨ {ef}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => alert('Parabéns! Sua Thumbnail tática foi renderizada em 4K e salva junto com o clipe.')}
                className="w-full py-2.5 rounded-lg bg-green-500 hover:bg-green-600 text-white font-mono font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> BAIXAR THUMBNAIL (PNG/4K)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
