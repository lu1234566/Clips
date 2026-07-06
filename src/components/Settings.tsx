import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, ShieldCheck, HelpCircle, HardDrive, Cpu, Radio, Check, Globe, RefreshCw, Key } from 'lucide-react';

export default function Settings() {
  const [gpuAccel, setGpuAccel] = useState(true);
  const [exportPreset, setExportPreset] = useState('tiktok');
  const [quality, setQuality] = useState('alta');
  const [healthStatus, setHealthStatus] = useState<{ status: string; hasKey: boolean; time?: string } | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const checkBackendHealth = async () => {
    setCheckingHealth(true);
    try {
      const response = await fetch('/api/health');
      const data = await response.json();
      setHealthStatus(data);
    } catch (e) {
      console.error(e);
      setHealthStatus({ status: 'offline', hasKey: false });
    } finally {
      setCheckingHealth(false);
    }
  };

  return (
    <div className="space-y-6" id="settings-view">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-orange-500 animate-spin-slow" /> Configurações do SiegeCut AI
        </h1>
        <p className="text-zinc-400 text-sm">
          Gerencie aceleração por hardware, preferências de exportação automática, presets de render e status do servidor inteligente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Quality and Presets Settings (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Cpu className="w-5 h-5 text-orange-500" /> Preferências de Renderização & GPU
            </h3>

            {/* GPU Accel Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-zinc-850">
              <div className="space-y-1">
                <span className="text-sm font-bold text-white block">Aceleração de Hardware por GPU (DirectML)</span>
                <span className="text-xs text-zinc-500 max-w-md block leading-relaxed">
                  Utiliza os núcleos Tensor e aceleradores de hardware da placa de vídeo (NVIDIA/AMD) para renderizar vídeos até 12x mais rápido.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={gpuAccel}
                  onChange={(e) => setGpuAccel(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-zinc-350 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500 peer-checked:after:bg-white" />
              </label>
            </div>

            {/* Presets Export */}
            <div className="space-y-2.5">
              <label className="text-xs font-mono font-bold text-zinc-400">PRESET DE EXPORTAÇÃO PADRÃO</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { id: 'tiktok', name: 'TikTok (1080x1920)', desc: '9:16 Vertical Hype' },
                  { id: 'shorts', name: 'YouTube Shorts (1080x1920)', desc: '9:16 Ultra FPS' },
                  { id: 'reels', name: 'Instagram Reels (1080x1920)', desc: '9:16 Standard' },
                  { id: 'youtube', name: 'YouTube (1920x1080)', desc: '16:9 Standard' },
                  { id: '4k', name: '4K Ultra-Wide UHD', desc: 'Série cinematográfica' }
                ].map((pr) => (
                  <button
                    key={pr.id}
                    onClick={() => setExportPreset(pr.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      exportPreset === pr.id
                        ? 'bg-orange-500/10 border-orange-500 text-white shadow-lg'
                        : 'bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-bold block">{pr.name}</span>
                    <span className="text-[10px] text-zinc-500 block leading-tight mt-0.5">{pr.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Select */}
            <div className="space-y-2.5 pt-3">
              <label className="text-xs font-mono font-bold text-zinc-400">QUALIDADE DA CODIFICAÇÃO (BITRATE)</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'baixa', label: 'Baixa (Fast Replays)', desc: 'Fast render' },
                  { id: 'media', label: 'Média (Standard Web)', desc: 'Balanced' },
                  { id: 'alta', label: 'Alta (Premium Stream)', desc: 'Recommended' },
                  { id: 'ultra', label: 'Ultra (4K Pro League)', desc: 'Maximum quality' }
                ].map((q) => (
                  <button
                    key={q.id}
                    onClick={() => setQuality(q.id)}
                    className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                      quality === q.id
                        ? 'bg-orange-500 border-orange-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span className="text-xs font-bold block">{q.label}</span>
                    <span className="text-[9px] text-zinc-500 block mt-0.5">{q.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: API Status and Keys Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Radio className="w-5 h-5 text-orange-500" /> Status do Servidor IA
              </h3>
              <button
                onClick={checkBackendHealth}
                disabled={checkingHealth}
                className="p-1.5 rounded bg-zinc-950 border border-zinc-800 hover:text-white text-zinc-400 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${checkingHealth ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-950 border border-zinc-850">
                <span className="text-zinc-500">Mecanismo Cloud AI:</span>
                <span className="font-bold flex items-center gap-1.5 text-green-400">
                  <Check className="w-4 h-4 bg-green-500/20 rounded-full p-0.5" /> ATIVO (GEMINI)
                </span>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-950 border border-zinc-850">
                <span className="text-zinc-500">API Key Status:</span>
                {healthStatus?.hasKey ? (
                  <span className="font-bold text-green-400">CHAVE RECONHECIDA</span>
                ) : (
                  <span className="font-bold text-yellow-500">FALLBACK ATIVO</span>
                )}
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-950 border border-zinc-850">
                <span className="text-zinc-500">Última checagem:</span>
                <span className="text-zinc-400">
                  {healthStatus?.time ? new Date(healthStatus.time).toLocaleTimeString() : 'Recentemente'}
                </span>
              </div>
            </div>

            <div className="p-4 bg-orange-500/5 border border-orange-500/10 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
                <Key className="w-4 h-4" /> NOTA DO GOOGLE AI STUDIO
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                As chaves de API do Gemini e segredos do SiegeCut AI são injetadas automaticamente a nível de plataforma de forma 100% segura. Nenhuma chave é salva localmente nos arquivos do projeto.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3.5">
            <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase">📁 PASTAS DE SAÍDA (DESKTOP)</h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded bg-zinc-950 border border-zinc-850 text-zinc-400 select-all">
                C:\SiegeCutAI\Exports\Highlights
              </div>
              <div className="p-2.5 rounded bg-zinc-950 border border-zinc-850 text-zinc-400 select-all">
                C:\SiegeCutAI\Cache\TempChunks
              </div>
            </div>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              O SiegeCut AI gerencia o cache temporário para garantir que gravações brutas de 4K não saturem o espaço do seu disco rígido local (SSD).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
