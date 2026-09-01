import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Steckbrief, ChoiceLog } from '@/lib/dilemmas'
import Image from 'next/image'
import { useRef, useState } from 'react'
import html2canvas from 'html2canvas'

type VerdictOverlayProps = {
  choice?: string | null
  steckbrief: Steckbrief | null
  analyzing: boolean
  round: number
  onNext: () => void
  choices?: ChoiceLog[]
}

export function VerdictOverlay({
  choice,
  steckbrief,
  analyzing,
  round,
  onNext,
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
        className="relative w-[95vw] max-w-5xl md:max-w-6xl lg:max-w-7xl h-[92vh] aspect-[1952/2048] overflow-visible rounded-2xl shadow-[0_0_150px_rgba(0,0,0,0.95)] flex flex-col justify-between bg-transparent"
      >
        {/* Wanted Background - fits full width/height without clipping sides */}
        <Image
          src="/templates/new_steckbrief.png"
          alt="Wanted Poster"
          fill
          className="object-contain"
          priority
        />

        {/* Content Layer aligned to parchment region */}
        <div className="relative h-full w-full flex flex-col pt-[15%] pb-[15%] px-[32%] text-[#3d2b1f] overflow-visible select-none steckbrief-container">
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
              className="flex flex-col h-full justify-between gap-2"
            >
              {/* Deckname / Subtitle Header */}
              <div className="flex items-center justify-center text-center pb-4">
                <h2 className="w-full truncate text-lg md:text-xl font-black uppercase leading-none text-[#2b180e] font-sans drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                  {steckbrief.deckname}
                </h2>
              </div>

              {/* Subpoints section - constrained to ensure no overflow */}
              <div className="flex-1 flex flex-col justify-start gap-4 overflow-hidden">
                {/* Erscheinungsbild */}
                <div>
                  <h3 className="font-serif font-extrabold text-sm md:text-base text-[#2b180e] underline decoration-1 mb-1 tracking-wide">
                    Erscheinungsbild:
                  </h3>
                  <p className="text-sm md:text-base text-[#2b180e] font-serif leading-tight font-medium italic whitespace-normal">
                    {steckbrief.erscheinung}
                  </p>
                </div>

                {/* Eigenschaften */}
                <div>
                  <h3 className="font-serif font-extrabold text-sm md:text-base text-[#2b180e] underline decoration-1 mb-1 tracking-wide">
                    Eigenschaften:
                  </h3>
                  <p className="text-sm md:text-base text-[#2b180e] font-serif leading-tight font-medium italic whitespace-normal">
                    {steckbrief.eigenschaften}
                  </p>
                </div>

                {/* Zuletzt gesichtet bei */}
                <div>
                  <h3 className="font-serif font-extrabold text-sm md:text-base text-[#2b180e] underline decoration-1 mb-1 tracking-wide">
                    Zuletzt gesichtet bei:
                  </h3>
                  <p className="text-sm md:text-base text-[#2b180e] font-serif leading-tight font-medium italic whitespace-normal">
                    {steckbrief.sichtung}
                  </p>
                </div>
              </div>

              {/* Next / Back Button fixed at bottom */}
              <div className="absolute bottom-[8%] left-0 right-0 flex justify-center">
                <motion.button
                  type="button"
                  onClick={onNext}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-[#3d2b1f] text-[#f4e4bc] border border-[#523a2a] px-8 py-3 rounded font-bold uppercase text-sm md:text-base shadow-md transition-colors"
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
