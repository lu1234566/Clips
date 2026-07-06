import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Link, Youtube, Twitch, Play, FileVideo, Video, FolderOpen, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { MatchScenario } from '../types';

interface VideoImporterProps {
  onImportSuccess: (newScenario: MatchScenario) => void;
}

export default function VideoImporter({ onImportSuccess }: VideoImporterProps) {
  const [importType, setImportType] = useState<'file' | 'url'>('file');
  const [url, setUrl] = useState('');
  const [platform, setPlatform] = useState<'twitch' | 'youtube' | 'kick' | 'obs'>('twitch');
  const [isDragActive, setIsDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string; type: string } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<MatchScenario | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeMB = (file.size / (1024 * 1024)).toFixed(0);
      setSelectedFile({
        name: file.name,
        size: `${sizeMB} MB`,
        type: file.type || 'video/mp4'
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeMB = (file.size / (1024 * 1024)).toFixed(0);
      setSelectedFile({
        name: file.name,
        size: `${sizeMB} MB`,
        type: file.type || 'video/mp4'
      });
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  // Simulates high-precision AI video analysis
  const handleStartAnalysis = () => {
    setIsProcessing(true);
    setProgress(0);
    setAnalysisResult(null);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setProgress(100);
        finishAnalysis();
      } else {
        setProgress(currentProgress);
      }
    }, 150);
  };

  const finishAnalysis = () => {
    setIsProcessing(false);

    // Pick random operator and map for a brand-new scenario
    const R6_MAPS = ['Oregon', 'Clubhouse', 'Consulate', 'Border', 'Chalet', 'Bank'];
    const R6_OPERATORS = ['Ash', 'Jäger', 'Doc', 'Bandit', 'Ace', 'Azami', 'Fenrir', 'Iana', 'Valkyrie'];
    const randomMap = R6_MAPS[Math.floor(Math.random() * R6_MAPS.length)];
    const randomOp = R6_OPERATORS[Math.floor(Math.random() * R6_OPERATORS.length)];
    const randomId = `imported-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;

    const newScenario: MatchScenario = {
      id: randomId,
      title: `${selectedFile?.name.split('.')[0] || 'Gameplay'} - Analisado por SiegeCut AI`,
      map: randomMap,
      date: new Date().toISOString().split('T')[0],
      duration: '03:45',
      size: selectedFile?.size || '420 MB',
      operatorUsed: randomOp,
      roundsPlayed: 6,
      totalKills: 5 + Math.floor(Math.random() * 6),
      headshotRate: 60 + Math.floor(Math.random() * 30),
      avgReactionTimeMs: 155 + Math.floor(Math.random() * 45),
      aggressivenessIndex: 40 + Math.floor(Math.random() * 55),
      audioWaveData: Array.from({ length: 60 }, () => Math.floor(Math.random() * 80) + 15),
      events: [
        {
          id: `ev-${randomId}-1`,
          timestamp: 32.0,
          type: 'Kill',
          importance: 'medium',
          probability: 92,
          operator: randomOp,
          description: `Abate tático preciso usando o operador ${randomOp}.`,
          duration: 7
        },
        {
          id: `ev-${randomId}-2`,
          timestamp: 88.5,
          type: Math.random() > 0.5 ? 'Double Kill' : 'Clutch',
          importance: 'high',
          probability: 96,
          operator: randomOp,
          description: 'Momento de extrema tensão detectado por análise espectral de áudio e inteligência visual.',
          duration: 10
        },
        {
          id: `ev-${randomId}-3`,
          timestamp: 145.2,
          type: 'Headshot',
          importance: 'medium',
          probability: 98,
          operator: randomOp,
          description: 'Headshot perfeito com alto tempo de reação registrado.',
          duration: 6
        }
      ]
    };

    setAnalysisResult(newScenario);
    onImportSuccess(newScenario);
  };

  return (
    <div className="space-y-6" id="video-importer">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Upload className="w-6 h-6 text-orange-500 animate-pulse" /> Importar Gameplay R6
          </h1>
          <p className="text-zinc-400 text-sm">
            Selecione suas gravações brutas do PC, OBS ou links das principais plataformas de streaming.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex rounded-lg bg-zinc-900 border border-zinc-800 p-1 self-start">
          <button
            onClick={() => { setImportType('file'); setAnalysisResult(null); }}
            className={`px-4 py-1.5 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
              importType === 'file' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            ARQUIVOS LOCAIS
          </button>
          <button
            onClick={() => { setImportType('url'); setAnalysisResult(null); }}
            className={`px-4 py-1.5 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
              importType === 'url' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            STREAMING (VOD)
          </button>
        </div>
      </div>

      {/* Main Import Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {importType === 'file' ? (
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center transition-all min-h-[340px] ${
                isDragActive
                  ? 'border-orange-500 bg-orange-500/5 scale-[1.01]'
                  : selectedFile
                  ? 'border-green-500/40 bg-zinc-900/60'
                  : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/40'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".mp4,.mkv,.mov,.avi"
                onChange={handleFileSelect}
              />

              {selectedFile ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-full bg-green-500/10 text-green-400 inline-block">
                    <FileVideo className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white max-w-md mx-auto truncate">
                      {selectedFile.name}
                    </h3>
                    <p className="text-xs text-zinc-500 font-mono mt-1">
                      Tamanho: {selectedFile.size} | Formato: {selectedFile.name.split('.').pop()?.toUpperCase()}
                    </p>
                  </div>
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={triggerUpload}
                      className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-mono font-bold text-zinc-300 transition-colors cursor-pointer"
                    >
                      Alterar Arquivo
                    </button>
                    <button
                      onClick={handleStartAnalysis}
                      disabled={isProcessing}
                      className="px-6 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-xs font-mono font-bold text-white transition-colors cursor-pointer flex items-center gap-1.5 shadow-lg shadow-orange-500/15"
                    >
                      {isProcessing ? 'Analisando...' : 'Iniciar Análise IA'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-full bg-orange-500/10 text-orange-400 inline-block">
                    <Upload className="w-12 h-12" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-white">
                      Arraste e solte o vídeo da sua partida de R6 aqui
                    </p>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto leading-relaxed">
                      Suporta formatos de gravação premium: <span className="text-orange-400 font-mono font-semibold">MP4, MKV, MOV e AVI</span> de alta qualidade (1080p, 1440p, 4K).
                    </p>
                  </div>
                  <button
                    onClick={triggerUpload}
                    className="px-6 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-xs font-mono font-bold text-white transition-all cursor-pointer shadow-lg shadow-orange-500/20"
                  >
                    PROCURAR ARQUIVO LOCAL
                  </button>
                </div>
              )}
            </div>
          ) : (
            // Stream URL Importer
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-zinc-400">SELECIONE A PLATAFORMA DE STREAMING</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button
                    onClick={() => setPlatform('twitch')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-bold transition-all text-sm cursor-pointer ${
                      platform === 'twitch' ? 'bg-purple-600/20 border-purple-500 text-purple-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Twitch className="w-4 h-4" /> Twitch VOD
                  </button>
                  <button
                    onClick={() => setPlatform('youtube')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-bold transition-all text-sm cursor-pointer ${
                      platform === 'youtube' ? 'bg-red-600/20 border-red-500 text-red-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Youtube className="w-4 h-4" /> YouTube
                  </button>
                  <button
                    onClick={() => setPlatform('kick')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-bold transition-all text-sm cursor-pointer ${
                      platform === 'kick' ? 'bg-green-600/20 border-green-500 text-green-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Video className="w-4 h-4" /> Kick Live
                  </button>
                  <button
                    onClick={() => setPlatform('obs')}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-bold transition-all text-sm cursor-pointer ${
                      platform === 'obs' ? 'bg-zinc-800 border-zinc-600 text-zinc-200' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <FolderOpen className="w-4 h-4" /> Captura OBS
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-bold text-zinc-400">URL DO VOD / LIVE OU PASTA OBS</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                      <Link className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder={
                        platform === 'obs'
                          ? 'C:\\Users\\User\\Videos\\OBS_Captures'
                          : `Cole o link da ${platform === 'twitch' ? 'Twitch' : platform === 'youtube' ? 'YouTube' : 'Kick'} aqui...`
                      }
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-zinc-950 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl text-white text-sm font-mono placeholder:text-zinc-600"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setSelectedFile({
                        name: platform === 'obs' ? 'Pasta_OBS_R6_Replay_Ranked.mp4' : `vod_${platform}_siege_match.mp4`,
                        size: '512 MB',
                        type: 'video/mp4'
                      });
                    }}
                    className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-mono font-bold text-xs transition-colors cursor-pointer"
                  >
                    Conectar
                  </button>
                </div>
              </div>

              {selectedFile && (
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
                      <FileVideo className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{selectedFile.name}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">Pronto para processamento via nuvem/local</p>
                    </div>
                  </div>
                  <button
                    onClick={handleStartAnalysis}
                    className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-xs font-mono font-bold text-white transition-colors cursor-pointer"
                  >
                    Analisar VOD
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Processing overlay */}
          {isProcessing && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                  <span className="text-xs font-mono font-bold text-zinc-300">ESCANEANDO ARQUIVO DE VÍDEO</span>
                </div>
                <span className="text-xs font-mono font-bold text-orange-400">{progress}%</span>
              </div>
              <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800">
                <div
                  className="bg-gradient-to-r from-orange-500 to-yellow-500 h-full transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-[11px] font-mono text-zinc-400">
                <div className="flex items-center gap-1.5 p-2 bg-zinc-950/40 border border-zinc-800/40 rounded">
                  <span className="text-orange-400">●</span> Visão Computacional: Detectando HUD
                </div>
                <div className="flex items-center gap-1.5 p-2 bg-zinc-950/40 border border-zinc-800/40 rounded">
                  <span className={progress > 40 ? 'text-orange-400' : 'text-zinc-600'}>●</span> Áudio: Buscando gritos de reação e C4s
                </div>
                <div className="flex items-center gap-1.5 p-2 bg-zinc-950/40 border border-zinc-800/40 rounded">
                  <span className={progress > 75 ? 'text-orange-400' : 'text-zinc-600'}>●</span> IA: Mapeando operadores & abates
                </div>
              </div>
            </div>
          )}

          {/* Analysis Results Preview */}
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 border border-green-500/20 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-green-400 font-mono text-xs font-bold">
                <Check className="w-4 h-4 bg-green-500/20 rounded-full p-0.5" /> JOGO ANALISADO COM SUCESSO!
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-zinc-950 border border-zinc-800/80">
                <div>
                  <h3 className="text-sm font-bold text-white">{analysisResult.title}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400 mt-1 font-mono">
                    <span>Mapa: <strong className="text-white">{analysisResult.map}</strong></span>
                    <span>Operador Principal: <strong className="text-orange-400">{analysisResult.operatorUsed}</strong></span>
                    <span>Abates Detectados: <strong className="text-white">{analysisResult.totalKills}</strong></span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded">
                  {analysisResult.events.length} clipes gerados
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-zinc-400">CRONOGRAMA DE EVENTOS DETECTADOS</h4>
                <div className="space-y-2">
                  {analysisResult.events.map((ev, i) => (
                    <div key={ev.id} className="flex items-center justify-between p-3 rounded-lg bg-zinc-950/50 border border-zinc-800/60 hover:border-zinc-700/60 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-orange-500 w-12">{ev.timestamp.toFixed(1)}s</span>
                        <div>
                          <span className="text-xs font-bold text-white bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700 mr-2">{ev.type}</span>
                          <span className="text-xs text-zinc-400">{ev.operator}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500">Confiança IA: {ev.probability}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Sidebar: GPU and File Specs info */}
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" /> Acelerador de Ingestão AI
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              O motor local do SiegeCut utiliza hardware de ponta para processamento rápido.
            </p>

            <div className="space-y-2 pt-2 border-t border-zinc-800/60">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">Plataforma Ativa:</span>
                <span className="font-mono text-zinc-300 font-bold">FFmpeg + ONNX GPU</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">GPU Detectada:</span>
                <span className="font-mono text-green-400 font-bold">NVIDIA RTX DirectML</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">Codec Suportados:</span>
                <span className="font-mono text-zinc-300">NVENC / AMF / AV1</span>
              </div>
            </div>

            <div className="p-3 bg-orange-500/5 rounded-lg border border-orange-500/10 text-[11px] text-orange-300/80 leading-relaxed">
              <strong>Nota do Streamer:</strong> Para melhores resultados com gravações OBS, configure o perfil de saída para <strong>CQP 20</strong> no codec H.264 ou AV1.
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-mono font-bold text-zinc-400">EVENTOS R6 DETECTADOS</h4>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400">
              <div className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-center">☠️ Kills</div>
              <div className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-center">🎯 Headshots</div>
              <div className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-center">🧱 Wallbangs</div>
              <div className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-center">🏆 Ace Alert</div>
              <div className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-center">🔥 Clutch 1vX</div>
              <div className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 rounded text-center">💣 Plant / Defuse</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
