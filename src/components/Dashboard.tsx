import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Play, TrendingUp, Cpu, HardDrive, Clock, Swords, Crosshair, Sparkles } from 'lucide-react';
import { MatchScenario, Operator } from '../types';
import { MATCH_SCENARIOS, OPERATORS } from '../data';

interface DashboardProps {
  scenarios: MatchScenario[];
  onSelectScenario: (scenario: MatchScenario) => void;
  onNavigate: (view: string) => void;
}

export default function Dashboard({ scenarios, onSelectScenario, onNavigate }: DashboardProps) {
  // Compute global stats
  const totalMatches = scenarios.length || 1;
  const totalKills = scenarios.reduce((acc, m) => acc + m.totalKills, 0);
  const avgHeadshot = Math.round(scenarios.reduce((acc, m) => acc + m.headshotRate, 0) / totalMatches);
  const avgReactionTime = Math.round(scenarios.reduce((acc, m) => acc + m.avgReactionTimeMs, 0) / totalMatches);
  const totalClips = scenarios.reduce((acc, m) => acc + m.events.length, 0);
  const timeSavedHrs = (totalClips * 0.45).toFixed(1); // 27 minutes per clip manual editing

  // Charts Data
  const performanceData = scenarios.map((m) => ({
    name: m.map,
    kills: m.totalKills,
    hs: m.headshotRate,
    reaction: m.avgReactionTimeMs,
  }));

  const opData = Object.keys(OPERATORS).slice(0, 5).map((key) => {
    const op = OPERATORS[key];
    return {
      name: op.name,
      kills: op.totalKills,
      kd: op.kd,
    };
  });

  return (
    <div className="space-y-6" id="dashboard-view">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600/20 via-zinc-900 to-zinc-900 border border-orange-500/20 p-6 md:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10" />
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-mono text-orange-400">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            MOTOR IA R6 SIEGE ONLINE
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Transforme gameplays longas em <span className="text-orange-500">Highlights de Elite</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            O SiegeCut AI analisa automaticamente suas gravações brutas (1080p a 4K) usando visão computacional e áudio tático para cortar abates, clutches e jogadas épicas de Rainbow Six Siege prontas para redes sociais.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('import')}
              className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-colors cursor-pointer shadow-lg shadow-orange-500/20 flex items-center gap-2"
              id="btn-import-primary"
            >
              <Swords className="w-4 h-4" /> Importar Gameplay
            </button>
            <button
              onClick={() => onNavigate('highlights')}
              className="px-5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-medium text-sm transition-all cursor-pointer flex items-center gap-2"
              id="btn-highlights-primary"
            >
              <Cpu className="w-4 h-4" /> Gerar com IA
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4"
          id="stat-time-saved"
        >
          <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400 font-medium">Tempo Economizado</div>
            <div className="text-2xl font-bold text-white font-mono">{timeSavedHrs}h</div>
            <div className="text-[10px] text-green-400 font-mono mt-0.5">⏱️ IA vs Edição Manual</div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4"
          id="stat-highlights-generated"
        >
          <div className="p-3 rounded-lg bg-yellow-500/10 text-yellow-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400 font-medium">Highlights Gerados</div>
            <div className="text-2xl font-bold text-white font-mono">{totalClips}</div>
            <div className="text-[10px] text-zinc-500 font-mono mt-0.5">Clipes Verticais & Horizontais</div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4"
          id="stat-headshot-rate"
        >
          <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
            <Crosshair className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400 font-medium">Média de Headshots</div>
            <div className="text-2xl font-bold text-white font-mono">{avgHeadshot}%</div>
            <div className="text-[10px] text-blue-400 font-mono mt-0.5">Precisão R6 Pro League</div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4"
          id="stat-disk-usage"
        >
          <div className="p-3 rounded-lg bg-red-500/10 text-red-400">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400 font-medium">Espaço Otimizado</div>
            <div className="text-2xl font-bold text-white font-mono">1.2 TB</div>
            <div className="text-[10px] text-zinc-500 font-mono mt-0.5">Gravações brutas descartadas</div>
          </div>
        </motion.div>
      </div>

      {/* Main Grid Content: Scenario List + Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Recent gameplays list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Swords className="w-4 h-4 text-orange-500" /> Projetos de Gameplay Recentes
            </h2>
            <button
              onClick={() => onNavigate('import')}
              className="text-xs text-orange-400 hover:text-orange-300 font-mono cursor-pointer"
            >
              + IMPORTAR NOVO
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenarios.map((scenario) => (
              <div
                key={scenario.id}
                onClick={() => onSelectScenario(scenario)}
                className="group relative flex flex-col justify-between bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-orange-500/30 rounded-xl p-4 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500/40 group-hover:bg-orange-500 transition-colors" />

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60">
                      {scenario.map}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {scenario.date}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-white group-hover:text-orange-400 transition-colors line-clamp-1 mb-1">
                    {scenario.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-zinc-400 mt-2 font-mono">
                    <span className="flex items-center gap-1">
                      👤 {scenario.operatorUsed}
                    </span>
                    <span className="flex items-center gap-1">
                      ☠️ {scenario.totalKills} Kills
                    </span>
                    <span className="flex items-center gap-1">
                      🎯 {scenario.headshotRate}% HS
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-800/60">
                  <span className="text-[10px] text-zinc-500 font-mono">
                    Duração: {scenario.duration} | {scenario.size}
                  </span>
                  <span className="text-xs text-orange-500 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                    Editar <Play className="w-3 h-3 fill-current" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats: Headshot & Reaction Chart */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-orange-500" /> Histórico de Performance Recente (Visão Geral)
            </h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorKills" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorHS" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#71717a" fontSize={11} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    labelClassName="text-white font-semibold text-xs"
                    itemStyle={{ color: '#a1a1aa', fontSize: '11px' }}
                  />
                  <Area type="monotone" dataKey="kills" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorKills)" name="Abates" />
                  <Area type="monotone" dataKey="hs" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorHS)" name="Headshot %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Analytics & Operator Distribution */}
        <div className="space-y-6">
          {/* Operator Pick Rate & KD Tracker */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-1.5">
              🎖️ KD Médio por Operador (Top 5)
            </h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={opData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <XAxis dataKey="name" stroke="#71717a" fontSize={11} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#a1a1aa', fontSize: '11px' }}
                  />
                  <Bar dataKey="kd" radius={[4, 4, 0, 0]} name="K/D Ratio">
                    {opData.map((entry, index) => {
                      const colors = ['#f97316', '#eab308', '#3b82f6', '#10b981', '#a855f7'];
                      return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[11px] text-zinc-500 font-mono text-center mt-2">
              Os dados de K/D são coletados automaticamente da análise de vídeo.
            </div>
          </div>

          {/* AI Advice Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-500/5 rounded-full blur-xl" />
            <div className="flex items-center gap-2 text-yellow-500 text-xs font-mono font-bold">
              <Sparkles className="w-4 h-4 animate-spin-slow" /> CONSELHO DO ANALISTA IA
            </div>
            <h4 className="text-sm font-bold text-white">Domine os Clutches com Azami</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              &quot;Sua taxa de sucesso em clutches 1vX aumentou em <span className="text-green-400 font-bold">18%</span> quando você utilizou barreiras Kiba para bloquear a visão direta e forçar os atacantes a rushar em funis estreitos. Continue priorizando esse padrão no mapa Clubhouse.&quot;
            </p>
            <div className="pt-2 border-t border-zinc-800">
              <button
                onClick={() => onNavigate('coach')}
                className="w-full text-center text-xs text-orange-400 hover:text-orange-300 font-mono font-medium py-1.5 rounded bg-zinc-800 hover:bg-zinc-700/60 transition-colors cursor-pointer"
              >
                ACESSAR MODO TREINADOR →
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
