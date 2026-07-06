import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  UploadCloud,
  Sparkles,
  Sliders,
  Award,
  Type,
  Zap,
  Settings as SettingsIcon,
  ShieldAlert,
  FolderOpen,
  Menu,
  X,
  Dribbble,
  Radio,
  Clock,
  LogOut,
  ChevronRight
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import VideoImporter from './components/VideoImporter';
import HighlightsGenerator from './components/HighlightsGenerator';
import ManualEditor from './components/ManualEditor';
import TemplatesOverlays from './components/TemplatesOverlays';
import SubtitlesTitles from './components/SubtitlesTitles';
import AnalyticsCoach from './components/AnalyticsCoach';
import Settings from './components/Settings';

import { MATCH_SCENARIOS } from './data';
import { MatchScenario } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [scenarios, setScenarios] = useState<MatchScenario[]>(MATCH_SCENARIOS);
  const [selectedScenario, setSelectedScenario] = useState<MatchScenario | null>(MATCH_SCENARIOS[0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Nav items matching user requests exactly
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'import', label: 'Importar Gameplay', icon: UploadCloud },
    { id: 'highlights', label: 'Highlights IA', icon: Sparkles },
    { id: 'editor', label: 'Editor Manual', icon: Sliders },
    { id: 'overlays', label: 'Templates & Overlays', icon: Award },
    { id: 'subtitles', label: 'Legendas & Títulos', icon: Type },
    { id: 'analytics', label: 'Modo Analista & Treinador', icon: Zap },
    { id: 'settings', label: 'Configurações', icon: SettingsIcon },
  ];

  const handleImportSuccess = (newScenario: MatchScenario) => {
    setScenarios((prev) => [newScenario, ...prev]);
    setSelectedScenario(newScenario);
    // Transition smoothly to highlights tab
    setActiveTab('highlights');
  };

  const activeScenarioSelect = (scenario: MatchScenario) => {
    setSelectedScenario(scenario);
    setActiveTab('editor'); // move directly to editor for fine adjustments
  };

  const handleNavigate = (view: string) => {
    setActiveTab(view);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col md:flex-row antialiased font-sans">
      
      {/* Mobile Top Header */}
      <header className="md:hidden w-full bg-zinc-900 border-b border-zinc-800 p-4 flex items-center justify-between z-40 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-black text-white text-base tracking-tighter">
            SC
          </div>
          <span className="font-extrabold tracking-wider text-sm text-white">SIEGECUT AI</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1.5 rounded-lg bg-zinc-850 hover:bg-zinc-800 text-zinc-300 transition-colors cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Desktop Sidebar Sidebar & Navigation */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-zinc-900 border-r border-zinc-800/80 p-5 flex flex-col justify-between z-30 transition-transform duration-300 md:translate-x-0 md:static md:h-screen ${
        isMobileMenuOpen ? 'translate-x-0 pt-20' : '-translate-x-full'
      }`}>
        
        <div className="space-y-6">
          {/* Logo Brand Segment */}
          <div className="hidden md:flex items-center gap-2.5 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-black text-white text-lg tracking-tighter shadow-lg shadow-orange-500/20">
              SC
            </div>
            <div>
              <span className="font-black tracking-widest text-sm text-white block">SIEGECUT AI</span>
              <span className="text-[10px] font-mono text-zinc-500 block">R6 EDITOR ENGINE</span>
            </div>
          </div>

          {/* Connected Device / User details bar */}
          <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <div>
                <span className="text-[10px] font-mono font-bold text-zinc-400 block uppercase">MOTOR LOCAL</span>
                <span className="text-[11px] text-zinc-500 block truncate max-w-[140px]">barcelar34@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Nav Items List */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-mono font-bold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/10'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-850'
                  }`}
                  id={`nav-${item.id}`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-80" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer credit panel */}
        <div className="pt-4 border-t border-zinc-800/60 text-center space-y-1">
          <p className="text-[10px] font-mono text-zinc-500">SiegeCut AI Desktop v2.4.1</p>
          <p className="text-[9px] text-zinc-600">FFmpeg ONNX Acceleration active</p>
        </div>
      </aside>

      {/* Main content body panel */}
      <main className="flex-1 min-w-0 bg-zinc-950 p-6 md:p-8 overflow-y-auto max-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="max-w-7xl mx-auto"
          >
            {activeTab === 'dashboard' && (
              <Dashboard
                scenarios={scenarios}
                onSelectScenario={activeScenarioSelect}
                onNavigate={handleNavigate}
              />
            )}

            {activeTab === 'import' && (
              <VideoImporter onImportSuccess={handleImportSuccess} />
            )}

            {activeTab === 'highlights' && (
              <HighlightsGenerator
                scenarios={scenarios}
                selectedScenario={selectedScenario}
                onSelectScenario={setSelectedScenario}
              />
            )}

            {activeTab === 'editor' && (
              <ManualEditor selectedScenario={selectedScenario} />
            )}

            {activeTab === 'overlays' && (
              <TemplatesOverlays />
            )}

            {activeTab === 'subtitles' && (
              <SubtitlesTitles />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsCoach
                selectedScenario={selectedScenario}
                scenarios={scenarios}
                onSelectScenario={setSelectedScenario}
              />
            )}

            {activeTab === 'settings' && (
              <Settings />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
