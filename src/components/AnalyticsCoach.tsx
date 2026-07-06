import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Crosshair, Award, Zap, Activity, Clock, BarChart2, CheckCircle2, ChevronRight, HelpCircle, Loader2, Sparkles, Swords } from 'lucide-react';
import { MatchScenario, CoachReport } from '../types';

interface AnalyticsCoachProps {
  selectedScenario: MatchScenario | null;
  scenarios: MatchScenario[];
  onSelectScenario: (scenario: MatchScenario) => void;
}

export default function AnalyticsCoach({
  selectedScenario,
  scenarios,
  onSelectScenario,
}: AnalyticsCoachProps) {
  const [report, setReport] = useState<CoachReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedScenario) {
      loadCoachReport();
    }
  }, [selectedScenario]);

  const loadCoachReport = async () => {
    if (!selectedScenario) return;
    setIsLoading(true);
    setReport(null);

    try {
      const response = await fetch('/api/analyze-gameplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedScenario)
      });
      const data = await response.json();
      if (data) {
        setReport({
          overallScore: data.overallScore,
          aimAccuracyScore: data.aimAccuracyScore,
          positioningScore: data.positioningScore,
          reactionTimeMs: data.reactionTimeMs || selectedScenario.avgReactionTimeMs,
          errorsDetected: data.errorsDetected || [],
          suggestions: data.suggestions || [],
          aggressivenessAnalysis: data.aggressivenessAnalysis || '',
          tacticalSummary: data.analystSummary || '',
        });
      }
    } catch (error) {
      console.error('Failed to parse coach analysis:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="analytics-coach">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-500 animate-pulse" /> Modo Analista & Treinador IA
          </h1>
          <p className="text-zinc-400 text-sm">
            Relatórios táticos avançados de R6 baseados em posicionamento, agressividade e tempo de reação mecânica.
          </p>
        </div>

        {/* Match selector */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono font-bold text-zinc-500">SELECIONE A PARTIDA:</span>
          <select
            className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-orange-500"
            value={selectedScenario?.id || ''}
            onChange={(e) => {
              const sc = scenarios.find(s => s.id === e.target.value);
              if (sc) onSelectScenario(sc);
            }}
          >
            {scenarios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.map} - {s.operatorUsed} ({s.date})
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] bg-zinc-950 border border-zinc-850 rounded-2xl p-10 text-center space-y-4">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          <div>
            <p className="text-sm font-bold text-white">Análise Tática Inteligente em Andamento...</p>
            <p className="text-xs text-zinc-500 font-mono mt-1">Mapeando telemetria visual, precisão do retículo e posicionamento de soft walls.</p>
          </div>
        </div>
      ) : (
        selectedScenario && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Side: Advanced Match Metrics (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Core Analyst selection insight */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 md:p-6 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl" />
                
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-orange-400">
                  <Sparkles className="w-4 h-4 animate-spin-slow" /> MODO ANALISTA COORDENADO
                </div>

                <h3 className="text-lg font-extrabold text-white">Por que este Highlight foi Selecionado?</h3>
                
                <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-950/60 p-4 rounded-xl border border-zinc-850/80 font-mono">
                  &quot;{report?.tacticalSummary || `Este trecho de gameplay contendo o operador ${selectedScenario.operatorUsed} foi selecionado por demonstrar alto grau de controle tático sob o bomb site. Foi registrado um tempo de reação mecânico excepcional de ${selectedScenario.avgReactionTimeMs}ms e eliminação com alto nível de significância.`}&quot;
                </p>

                {/* Score meters */}
                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850 text-center">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Mira & Recuo</span>
                    <div className="text-xl font-black text-white font-mono mt-1">{report?.aimAccuracyScore || 85}%</div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden mt-2">
                      <div className="bg-orange-500 h-full" style={{ width: `${report?.aimAccuracyScore || 85}%` }} />
                    </div>
                  </div>

                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850 text-center">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Posicionamento</span>
                    <div className="text-xl font-black text-white font-mono mt-1">{report?.positioningScore || 75}%</div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden mt-2">
                      <div className="bg-blue-500 h-full" style={{ width: `${report?.positioningScore || 75}%` }} />
                    </div>
                  </div>

                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850 text-center">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Score Geral R6</span>
                    <div className="text-xl font-black text-yellow-500 font-mono mt-1">{report?.overallScore || 80}/100</div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden mt-2">
                      <div className="bg-yellow-500 h-full" style={{ width: `${report?.overallScore || 80}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced statistics blocks */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-orange-500" /> Estatísticas Avançadas da Partida
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-850">
                    <span className="text-[10px] font-mono text-zinc-500 block">KILLS TOTALS</span>
                    <span className="text-lg font-black text-white font-mono">{selectedScenario.totalKills}</span>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-850">
                    <span className="text-[10px] font-mono text-zinc-500 block">HEADSHOT RATE</span>
                    <span className="text-lg font-black text-orange-400 font-mono">{selectedScenario.headshotRate}%</span>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-850">
                    <span className="text-[10px] font-mono text-zinc-500 block">KD ESTIMADO</span>
                    <span className="text-lg font-black text-green-400 font-mono">{(selectedScenario.totalKills / (selectedScenario.roundsPlayed || 1)).toFixed(2)}</span>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-850">
                    <span className="text-[10px] font-mono text-zinc-500 block">REACTION TIME</span>
                    <span className="text-lg font-black text-white font-mono">{selectedScenario.avgReactionTimeMs}ms</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-850/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 block uppercase">Operador mais usado</span>
                      <span className="text-sm font-bold text-white">{selectedScenario.operatorUsed}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded">
                      MAIN R6
                    </span>
                  </div>

                  <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-850/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 block uppercase">Nível Agressividade</span>
                      <span className="text-sm font-bold text-white">{selectedScenario.aggressivenessIndex}%</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded">
                      {selectedScenario.aggressivenessIndex > 80 ? 'RUSH FORCE' : 'STRATEGIC'}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Coach Report / Erros & Dicas (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-orange-500" /> MODO TREINADOR (Erros Detectados)
                </h3>

                <div className="space-y-3">
                  {(report?.errorsDetected && report.errorsDetected.length > 0) ? (
                    report.errorsDetected.map((err, idx) => (
                      <div key={idx} className="flex gap-2.5 p-3 rounded-lg bg-red-500/5 border border-red-500/25 text-xs text-red-300">
                        <span className="text-red-500 shrink-0 font-bold font-mono">⚠️ [0{idx + 1}]</span>
                        <p className="leading-normal">{err}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-zinc-500 text-xs">
                      Nenhum erro grave detectado nesta partida! Ótimo trabalho mecânico.
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Dicas de Posicionamento & Setup
                </h3>

                <div className="space-y-3">
                  {(report?.suggestions && report.suggestions.length > 0) ? (
                    report.suggestions.map((sug, idx) => (
                      <div key={idx} className="flex gap-2.5 p-3 rounded-lg bg-green-500/5 border border-green-500/25 text-xs text-green-300">
                        <span className="text-green-500 shrink-0 font-bold font-mono">✔ [0{idx + 1}]</span>
                        <p className="leading-normal">{sug}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-zinc-500 text-xs">
                      Carregando sugestões personalizadas de operadores...
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-xs space-y-1.5 text-zinc-400 font-mono">
                <span className="text-yellow-400 font-bold block">💡 ANÁLISE DE AGRESSIVIDADE:</span>
                <p className="leading-relaxed">
                  {report?.aggressivenessAnalysis || `Seu índice de agressividade de ${selectedScenario.aggressivenessIndex}% está adequado para a função de duelista/suporte do operador ${selectedScenario.operatorUsed}.`}
                </p>
              </div>
            </div>

          </div>
        )
      )}
    </div>
  );
}
