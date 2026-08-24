import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Steckbrief, ChoiceLog } from '@/lib/dilemmas'
import Image from 'next/image'
import { useRef, useState } from 'react'
import html2canvas from 'html2canvas'

type VerdictOverlayProps = {
  choice?: string | null
  steckbrief: Steckbrief | null
  generatedText?: string | null
  analyzing: boolean
  round: number
  onNext: () => void
  choices?: ChoiceLog[]
}

export function VerdictOverlay({
  choice,
  steckbrief,
  generatedText,
  analyzing,
  round,
  onNext,
  choices,
}: VerdictOverlayProps) {
  const posterRef = useRef<HTMLDivElement>(null)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="KI-Steckbrief"
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onNext} />

      <motion.div
        ref={posterRef}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative w-[95vw] max-w-3xl md:max-w-4xl lg:max-w-5xl max-h-[95vh] aspect-[1952/2048] overflow-hidden rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col justify-between bg-transparent"
      >
        {/* Wanted Background - fits full width/height without clipping sides */}
        <Image
          src="/templates/Wanted.jpg"
          alt="Wanted Poster"
          fill
          className="object-contain"
          priority
        />

        {/* Content Layer aligned to scroll inner region, overflow hidden, no scrollbar */}
        <div className="relative h-full w-full flex flex-col pt-[24%] sm:pt-[25%] md:pt-[26%] pb-[6%] px-[11%] sm:px-[13%] text-[#3d2b1f] overflow-hidden select-none">
          {analyzing || !steckbrief ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-12">
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="size-4 rounded-full bg-[#3d2b1f]"
                    animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
              <p className="font-serif text-2xl font-bold uppercase tracking-widest text-[#3d2b1f]">
                Analysiere Versagen...
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col h-full justify-between gap-1 sm:gap-2"
            >
              {/* Deckname / Subtitle Header - aligned just above the line */}
              <div className="flex items-center justify-center text-center px-4">
                <h2 className="w-full truncate whitespace-nowrap text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight uppercase leading-none text-[#2b180e] font-sans drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                  {steckbrief.deckname}
                </h2>
              </div>

              {/* Subpoints section - all three formatted identically, centered */}
              <div className="flex-1 flex flex-col justify-start gap-1 sm:gap-2 md:gap-3 mt-4 sm:mt-6">
                {/* Erscheinungsbild */}
                <div className="w-[80%] mx-auto">
                  <h3 className="font-serif font-extrabold text-sm sm:text-base md:text-lg lg:text-xl text-[#2b180e] underline decoration-2 underline-offset-2 mb-0.5 tracking-wide">
                    Erscheinungsbild:
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-[#2b180e] font-serif leading-tight font-medium italic">
                    {steckbrief.erscheinung}
                  </p>
                </div>

                {/* Eigenschaften */}
                <div className="w-[80%] mx-auto">
                  <h3 className="font-serif font-extrabold text-sm sm:text-base md:text-lg lg:text-xl text-[#2b180e] underline decoration-2 underline-offset-2 mb-0.5 tracking-wide">
                    Eigenschaften:
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-[#2b180e] font-serif leading-tight font-medium italic">
                    {steckbrief.eigenschaften}
                  </p>
                </div>

                {/* Zuletzt gesichtet bei */}
                <div className="w-[80%] mx-auto">
                  <h3 className="font-serif font-extrabold text-sm sm:text-base md:text-lg lg:text-xl text-[#2b180e] underline decoration-2 underline-offset-2 mb-0.5 tracking-wide">
                    Zuletzt gesichtet bei:
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-[#2b180e] font-serif leading-tight font-medium italic">
                    {steckbrief.sichtung}
                  </p>
                </div>
              </div>

              {/* Next / Back Button at bottom of poster */}
              <div className="pt-2 pb-1 text-center">
                <motion.button
                  type="button"
                  onClick={onNext}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-[#3d2b1f] text-[#f4e4bc] border-2 border-[#523a2a] px-8 py-2 md:py-2.5 rounded-md font-bold uppercase text-sm sm:text-base md:text-lg hover:bg-[#523a2a] shadow-md transition-colors"
                >
                  {choice ? 'Weiter' : 'Zurück'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
