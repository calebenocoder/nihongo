import React from 'react';
import { motion } from 'motion/react';
import { Phrase } from '../data';
import { HoverText } from './HoverText';

interface PhraseCardProps {
  phrase: Phrase;
  index: number;
}

export function PhraseCard({ phrase, index }: PhraseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:z-50 transition-all duration-300 print:shadow-none print:border-b print:border-slate-200 print:rounded-none print:p-3"
    >
      {/* Decorative gradient background that appears on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none print:hidden" />
      
      <div className="relative z-10 flex flex-col gap-3">
        {/* Japanese Text */}
        <div className="text-3xl font-medium text-slate-800 tracking-wide font-sans">
          <HoverText 
            text={phrase.japanese} 
            fullTranslation={phrase.english} 
            className="group-hover:text-indigo-950 transition-colors duration-300"
          />
        </div>
        
        <div className="flex flex-col gap-1">
          {/* Romaji */}
          <div className="text-sm font-mono text-indigo-600/80 font-medium tracking-wider uppercase">
            <HoverText 
              text={phrase.romaji} 
              fullTranslation={phrase.english} 
            />
          </div>
          
          {/* English */}
          <div className="text-base text-slate-600 font-medium">
            <HoverText 
              text={phrase.english} 
              fullTranslation={phrase.romaji} 
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
