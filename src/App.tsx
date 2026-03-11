import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Sparkles, Printer, MessageCircle, Activity, Hash, Palette } from 'lucide-react';
import { phrases, verbs, numbers, adjectives } from './data';
import { PhraseCard } from './components/PhraseCard';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'phrases' | 'verbs' | 'numbers' | 'adjectives'>('phrases');

  const tabs = [
    { id: 'phrases', label: 'Phrases', icon: MessageCircle, data: phrases },
    { id: 'verbs', label: 'Verbs', icon: Activity, data: verbs },
    { id: 'numbers', label: 'Numbers', icon: Hash, data: numbers },
    { id: 'adjectives', label: 'Adjectives', icon: Palette, data: adjectives },
  ] as const;

  // Group phrases by category
  const groupedPhrases = useMemo(() => {
    const currentData = tabs.find(t => t.id === activeTab)?.data || phrases;
    const groups: Record<string, typeof phrases> = {};
    currentData.forEach(phrase => {
      if (!groups[phrase.category]) {
        groups[phrase.category] = [];
      }
      groups[phrase.category].push(phrase);
    });
    return groups;
  }, [activeTab]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0 print:px-0 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="max-w-[210mm] mx-auto bg-white shadow-2xl rounded-3xl print:shadow-none print:rounded-none">
        
        {/* Header Section */}
        <header className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 px-8 py-16 text-center text-white overflow-hidden rounded-t-3xl print:bg-none print:text-black print:py-8 print:border-b-2 print:border-black print:rounded-none">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none print:hidden">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl mix-blend-overlay" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-fuchsia-400/20 rounded-full blur-2xl mix-blend-overlay" />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-md rounded-2xl shadow-inner print:hidden">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Japanese Phrasebook
            </h1>
            <p className="text-indigo-100 max-w-md mx-auto text-lg font-medium print:text-slate-600">
              Hover over words to reveal translations. Print this guide for your travels.
            </p>
          </motion.div>

          <button 
            onClick={handlePrint}
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-colors print:hidden"
            title="Print Phrasebook"
          >
            <Printer className="w-5 h-5 text-white" />
          </button>
        </header>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 p-4 bg-white border-b border-slate-100 print:hidden">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200",
                  activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Section */}
        <main className="p-8 md:p-12 space-y-16 print:p-0 print:space-y-8 print:mt-8">
          {Object.entries(groupedPhrases).map(([category, categoryPhrases], groupIndex) => (
            <section key={category} className="space-y-6 print:break-inside-avoid">
              
              {/* Category Header */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full font-semibold text-sm tracking-wide uppercase print:bg-transparent print:px-0 print:text-black print:border-b print:border-black print:rounded-none">
                  <Sparkles className="w-4 h-4 print:hidden" />
                  {category}
                </div>
                <div className="flex-1 h-px bg-slate-100 print:hidden" />
              </motion.div>

              {/* Phrases Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4">
                {categoryPhrases.map((phrase, index) => (
                  <PhraseCard 
                    key={phrase.japanese} 
                    phrase={phrase} 
                    index={index} 
                  />
                ))}
              </div>
            </section>
          ))}
        </main>
        
        {/* Footer */}
        <footer className="bg-slate-50 py-8 text-center text-slate-400 text-sm font-medium print:hidden rounded-b-3xl">
          <p>Designed for learning and travel.</p>
        </footer>
      </div>
    </div>
  );
}
