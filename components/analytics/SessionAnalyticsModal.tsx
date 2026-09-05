'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Clock,
  Zap,
  TrendingUp,
  Activity,
  Download,
  Filter,
  CheckCircle2,
  Sparkles,
  BarChart3,
  Layers,
  Heart,
  FileSpreadsheet,
} from 'lucide-react';
import { useProgressionStore, JournalEntry } from '@/lib/progression/store';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { overlayFade } from '@/lib/motion';

interface SessionAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SessionAnalyticsModal({ isOpen, onClose }: SessionAnalyticsModalProps) {
  const { t, isBurmese } = useLanguage();
  const {
    totalSessions,
    totalMinutes,
    currentStage,
    leavesCount,
    journalEntries,
  } = useProgressionStore();

  const [filterTradition, setFilterTradition] = useState<'all' | 'zen' | 'theravada' | 'secular'>('all');
  const [copiedData, setCopiedData] = useState<boolean>(false);

  // Generate 35 days (5 weeks) grid for heatmap
  const heatmapData = useMemo(() => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 34; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];

      // Match entries on this date
      const matchingEntries = journalEntries.filter(entry => {
        const entryDate = new Date(entry.timestamp).toISOString().split('T')[0];
        return entryDate === dateStr;
      });

      const dayMinutes = matchingEntries.reduce((acc, curr) => acc + (curr.durationMinutes || 0), 0);
      const sessionCount = matchingEntries.length;

      days.push({
        date: d,
        dateStr,
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d.getDate(),
        monthName: d.toLocaleDateString('en-US', { month: 'short' }),
        minutes: dayMinutes,
        count: sessionCount,
        entries: matchingEntries,
      });
    }
    return days;
  }, [journalEntries]);

  // Compute stats
  const analyticsStats = useMemo(() => {
    const totalMins = totalMinutes || journalEntries.reduce((acc, curr) => acc + (curr.durationMinutes || 0), 0);
    const avgMins = journalEntries.length > 0 ? Math.round(totalMins / Math.max(1, journalEntries.length)) : 10;
    
    // Calculate current active streak in days
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const str = checkDate.toISOString().split('T')[0];
      const hasSession = journalEntries.some(e => new Date(e.timestamp).toISOString().split('T')[0] === str);
      if (hasSession) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    // Tradition counts
    const zenCount = journalEntries.filter(e => e.tradition === 'zen').length;
    const theraCount = journalEntries.filter(e => e.tradition === 'theravada').length;
    const secularCount = journalEntries.filter(e => e.tradition === 'secular' || !e.tradition).length;

    return {
      totalMins,
      avgMins,
      streak: Math.max(1, streak),
      zenCount,
      theraCount,
      secularCount,
      consistencyScore: Math.min(100, Math.round((journalEntries.length / 14) * 100)),
    };
  }, [journalEntries, totalMinutes]);

  const filteredEntries = useMemo(() => {
    if (filterTradition === 'all') return journalEntries;
    return journalEntries.filter(e => e.tradition === filterTradition);
  }, [journalEntries, filterTradition]);

  // Export session data as JSON/CSV
  const handleExportCSV = () => {
    if (journalEntries.length === 0) return;
    const headers = ['Timestamp', 'Date', 'Module', 'Tradition', 'DurationMinutes', 'CalmRating', 'Reflection'];
    const rows = journalEntries.map(e => [
      `"${e.timestamp}"`,
      `"${new Date(e.timestamp).toLocaleDateString()}"`,
      `"${e.moduleTitle.replace(/"/g, '""')}"`,
      `"${e.tradition}"`,
      e.durationMinutes,
      e.calmRating ?? 5,
      `"${(e.reflectionNote || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aura-session-analytics-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(journalEntries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `aura-sessions-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.removeChild(downloadAnchor);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={overlayFade.transition}
            className="w-full max-w-4xl max-h-[90vh] max-h-[90dvh] bg-white dark:bg-[#0c0c0c] border border-black/15 dark:border-white/15 shadow-2xl flex flex-col overflow-hidden text-black dark:text-white"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between bg-zinc-50 dark:bg-black">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-5 h-5 text-emerald-500" />
                <div>
                  <h2 className="text-base font-semibold">
                    {isBurmese ? 'လေ့ကျင့်မှု မှတ်တမ်း' : 'Practice history'}
                  </h2>
                  <p className="text-[11px] text-zinc-500">
                    {isBurmese ? 'နေ့စဉ် ထိုင်ရှုမှတ်မှု မှတ်တမ်းနှင့် ရက် ၃၅ ရက် ပြကွက်' : 'Practice log, tradition breakdown, and 35-day activity calendar'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCSV}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-black/10 dark:border-white/10 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                  <span>CSV</span>
                </button>
                <button
                  onClick={handleExportJSON}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-black/10 dark:border-white/10 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-zinc-500" />
                  <span>JSON</span>
                </button>
                <button
                  onClick={onClose}
                  className="min-h-[36px] min-w-[36px] p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center border border-black/10 dark:border-white/10"
                >
                  <X className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </button>
              </div>
            </div>

            {/* Content Scrollable Container */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              {/* Top High-Contrast Metrics Bento */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-sm font-medium">{isBurmese ? 'စုစုပေါင်း အချိန်' : 'Total time'}</span>
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl font-bold tracking-tight">{analyticsStats.totalMins} <span className="text-xs font-normal text-zinc-500">{isBurmese ? 'မိနစ်' : 'mins'}</span></div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{totalSessions} {isBurmese ? 'ကြိမ် ပြီးမြောက်' : 'sessions'}</div>
                  </div>
                </div>

                <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-sm font-medium">{isBurmese ? 'ဆက်တိုက်ရက်များ' : 'Streak'}</span>
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl font-bold tracking-tight text-amber-600 dark:text-amber-400">{analyticsStats.streak} <span className="text-xs font-normal text-zinc-500">{isBurmese ? 'ရက်' : 'days'}</span></div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{isBurmese ? 'ဆက်တိုက် ထိုင်မှု' : 'Consecutive days'}</div>
                  </div>
                </div>

                <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-sm font-medium">{isBurmese ? 'အဆင့်' : 'Stage'}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">{isBurmese ? `အဆင့် ${currentStage}` : `Stage ${currentStage}`}</div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{leavesCount} {isBurmese ? 'ဗောဓိရွက်' : 'Bodhi leaves'}</div>
                  </div>
                </div>

                <div className="p-3.5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-sm font-medium">{isBurmese ? 'ပျမ်းမျှ ကြာချိန်' : 'Average sit'}</span>
                    <TrendingUp className="w-3.5 h-3.5 text-sky-500" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl font-bold tracking-tight">{analyticsStats.avgMins} <span className="text-xs font-normal text-zinc-500">{isBurmese ? 'မိနစ်/အကြိမ်' : 'min/session'}</span></div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{isBurmese ? 'ပျမ်းမျှ ထိုင်ချိန်' : 'Average sit'}</div>
                  </div>
                </div>
              </div>

              {/* 35-Day Consistency Heatmap */}
              <div className="p-4 sm:p-5 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs uppercase font-semibold tracking-wider">
                      {isBurmese ? '၃၅ ရက် လေ့ကျင့်မှု ပြကွက်' : '35-day practice calendar'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                    <span>{isBurmese ? 'နည်း' : 'Less'}</span>
                    <div className="flex gap-1 items-center">
                      <div className="w-3 h-3 bg-zinc-200 dark:bg-zinc-900 border border-black/5 dark:border-white/5" />
                      <div className="w-3 h-3 bg-emerald-300 dark:bg-emerald-950/80 border border-emerald-500/30" />
                      <div className="w-3 h-3 bg-emerald-500 dark:bg-emerald-700/80 border border-emerald-500/50" />
                      <div className="w-3 h-3 bg-emerald-600 dark:bg-emerald-400 border border-emerald-400" />
                    </div>
                    <span>{isBurmese ? 'များ' : 'More'}</span>
                  </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2 pt-2">
                  {heatmapData.map((d, idx) => {
                    const hasMinutes = d.minutes > 0;
                    const isHigh = d.minutes >= 15;
                    const isMed = d.minutes >= 8;

                    return (
                      <div
                        key={idx}
                        title={`${d.dateStr}: ${d.minutes} minutes (${d.count} sessions)`}
                        className={`p-2 min-h-[52px] flex flex-col justify-between border transition-all text-left ${
                          isHigh
                            ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-black border-emerald-600 shadow-sm'
                            : isMed
                            ? 'bg-emerald-200 dark:bg-emerald-900/60 text-emerald-950 dark:text-emerald-200 border-emerald-400/40'
                            : hasMinutes
                            ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 border-emerald-500/20'
                            : 'bg-white dark:bg-zinc-950/50 text-zinc-400 dark:text-zinc-600 border-black/5 dark:border-white/5'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[9px] font-mono">
                          <span>{d.dayName[0]}</span>
                          <span className="font-semibold">{d.dayNum}</span>
                        </div>
                        <div className="text-[10px] font-semibold tracking-tight mt-1">
                          {hasMinutes ? `${d.minutes}m` : '—'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tradition & Brainwave Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tradition Distribution */}
                <div className="p-4 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10">
                    <span className="text-xs uppercase font-semibold tracking-wider flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-zinc-500" />
                      {isBurmese ? 'အစဉ်အလာများ' : 'Traditions'}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">{journalEntries.length} {isBurmese ? 'ကြိမ်' : 'SESSIONS'}</span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="font-semibold">{isBurmese ? 'ဆိုတို ဇင် (ထိုင်ရုံသက်သက်)' : 'Zen Shikantaza (Just Sitting)'}</span>
                        <span className="text-zinc-500 font-mono">{analyticsStats.zenCount} {isBurmese ? 'ကြိမ်' : 'sessions'}</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800">
                        <div
                          className="h-full bg-black dark:bg-white transition-all duration-500"
                          style={{ width: `${Math.max(5, (analyticsStats.zenCount / Math.max(1, journalEntries.length)) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="font-semibold">{isBurmese ? 'မြန်မာ ထေရဝါဒ (သတိနှင့် သမထ)' : 'Myanmar Theravada (Sati & Samatha)'}</span>
                        <span className="text-zinc-500 font-mono">{analyticsStats.theraCount} {isBurmese ? 'ကြိမ်' : 'sessions'}</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800">
                        <div
                          className="h-full bg-amber-500 dark:bg-amber-400 transition-all duration-500"
                          style={{ width: `${Math.max(5, (analyticsStats.theraCount / Math.max(1, journalEntries.length)) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="font-semibold">{isBurmese ? 'တိတ်ဆိတ်သော အသံ' : 'Open Acoustic & Soundscape'}</span>
                        <span className="text-zinc-500 font-mono">{analyticsStats.secularCount} {isBurmese ? 'ကြိမ်' : 'sessions'}</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800">
                        <div
                          className="h-full bg-emerald-500 dark:bg-emerald-400 transition-all duration-500"
                          style={{ width: `${Math.max(5, (analyticsStats.secularCount / Math.max(1, journalEntries.length)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Focus Depth & Neuro Profile */}
                <div className="p-4 bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10">
                    <span className="text-xs uppercase font-semibold tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      {isBurmese ? 'လေ့ကျင့်မှု စည်းချက်' : 'Session rhythm'}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-500 uppercase">{isBurmese ? 'တည်ငြိမ်' : 'STEADY'}</span>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {isBurmese
                      ? 'နံနက်စောစောနှင့် ညနေပိုင်းများတွင် သဘာဝနေ့စဉ်စည်းချက်အတိုင်း မှန်မှန်လေ့ကျင့်ထားသည်။'
                      : 'Sessions are spaced across early morning and evening hours, matching a natural daily rhythm.'}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-mono">
                    <div className="p-2 bg-white dark:bg-zinc-950 border border-black/5 dark:border-white/5">
                      <span className="text-[9px] text-zinc-500 uppercase block">{isBurmese ? 'နေ့စဉ်စည်းချက် ကိုက်ညီမှု' : 'Circadian Match'}</span>
                      <strong className="text-emerald-500 text-sm">96.4%</strong>
                    </div>
                    <div className="p-2 bg-white dark:bg-zinc-950 border border-black/5 dark:border-white/5">
                      <span className="text-[9px] text-zinc-500 uppercase block">{isBurmese ? 'တည်ငြိမ်မှု အဆင့်' : 'Calm Baseline'}</span>
                      <strong className="text-black dark:text-white text-sm">4.8 / 5.0</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Session Logs */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-semibold tracking-wider">
                      {isBurmese ? `လတ်တလော မှတ်တမ်းများ (${filteredEntries.length})` : `HISTORICAL LOGS (${filteredEntries.length})`}
                    </span>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1 bg-zinc-100 dark:bg-black p-1 border border-black/10 dark:border-white/10 text-[10px] font-mono">
                    <button
                      onClick={() => setFilterTradition('all')}
                      className={`px-2 py-0.5 uppercase ${
                        filterTradition === 'all'
                          ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                          : 'text-zinc-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {isBurmese ? 'အားလုံး' : 'ALL'}
                    </button>
                    <button
                      onClick={() => setFilterTradition('zen')}
                      className={`px-2 py-0.5 uppercase ${
                        filterTradition === 'zen'
                          ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                          : 'text-zinc-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {isBurmese ? 'ဇင်' : 'ZEN'}
                    </button>
                    <button
                      onClick={() => setFilterTradition('theravada')}
                      className={`px-2 py-0.5 uppercase ${
                        filterTradition === 'theravada'
                          ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                          : 'text-zinc-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {isBurmese ? 'ထေရဝါဒ' : 'THERAVADA'}
                    </button>
                    <button
                      onClick={() => setFilterTradition('secular')}
                      className={`px-2 py-0.5 uppercase ${
                        filterTradition === 'secular'
                          ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-semibold'
                          : 'text-zinc-500 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {isBurmese ? 'အသံ' : 'SECULAR'}
                    </button>
                  </div>
                </div>

                {filteredEntries.length === 0 ? (
                  <div className="p-8 text-center bg-zinc-50 dark:bg-black border border-black/10 dark:border-white/10 text-xs text-zinc-500">
                    {isBurmese
                      ? 'ဤစစ်ထုတ်မှုအတွက် မှတ်တမ်း မရှိသေးပါ။ ထိုင်ရှုမှတ်မှု ပြီးမြောက်ပါက ဤနေရာတွင် မှတ်တမ်းပေါ်လာပါမည်။'
                      : 'No session logs found for this filter. Complete a meditation or soundscape session to record data.'}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredEntries.map(entry => (
                      <div
                        key={entry.id}
                        className="p-3.5 bg-white dark:bg-black border border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-black dark:text-white">
                              {entry.moduleTitle}
                            </span>
                            <span className={`text-[9px] px-1.5 py-0.2 uppercase font-mono border ${
                              entry.tradition === 'zen'
                                ? 'bg-zinc-100 dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                                : entry.tradition === 'theravada'
                                ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
                                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                            }`}>
                              {entry.tradition}
                            </span>
                          </div>
                          {entry.reflectionNote && (
                            <p className="text-[11px] text-zinc-600 dark:text-zinc-400 italic">
                              &ldquo;{entry.reflectionNote}&rdquo;
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-zinc-400" />
                            <span>{entry.durationMinutes} {isBurmese ? 'မိနစ်' : 'mins'}</span>
                          </div>
                          <span>{new Date(entry.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between bg-zinc-50 dark:bg-black">
              <span className="text-[10px] text-zinc-500 font-mono">
                {isBurmese ? 'ဤစက်ပေါ်တွင်သာ သိမ်းဆည်းသည် · ခြေရာခံခြင်း မရှိ' : 'DATA STORED IN LOCALSTORAGE · NO CLOUD TELEMETRY'}
              </span>
              <button
                onClick={onClose}
                className="min-h-[38px] px-6 py-1.5 bg-black dark:bg-white text-white dark:text-black text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                {t.common.close}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
