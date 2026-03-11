import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { dictionary } from '../data';
import { cn } from '../lib/utils';

interface HoverTextProps {
  text: string;
  fullTranslation: string;
  className?: string;
}

export function HoverText({ text, fullTranslation, className }: HoverTextProps) {
  // Split text into words, keeping punctuation attached for display but stripping for lookup
  const words = text.split(/(\s+)/);

  return (
    <span className={cn("relative inline-block", className)}>
      {words.map((word, index) => {
        if (!word.trim()) {
          return <span key={index}>{word}</span>;
        }

        const cleanWord = word.toLowerCase().replace(/[.,!?()]/g, '');
        const translation = dictionary[cleanWord] || fullTranslation;

        return (
          <WordWithTooltip
            key={index}
            word={word}
            translation={translation}
            isFullPhrase={!dictionary[cleanWord]}
          />
        );
      })}
    </span>
  );
}

function WordWithTooltip({ word, translation, isFullPhrase }: { word: string, translation: string, isFullPhrase: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      className="relative inline-block group cursor-help"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="transition-colors duration-200 group-hover:text-indigo-600 group-hover:bg-indigo-50 rounded px-0.5">
        {word}
      </span>
      
      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs font-medium text-white bg-slate-800 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none",
              isFullPhrase ? "bg-slate-700" : "bg-indigo-600"
            )}
          >
            {translation}
            <span className={cn(
              "absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800",
              isFullPhrase ? "border-t-slate-700" : "border-t-indigo-600"
            )} />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
