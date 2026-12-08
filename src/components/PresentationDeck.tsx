import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { HERO_METRICS, IMAGES } from '../data/presentationData';
import { ResilientImage } from './ResilientImage';
import { RealitySimulator } from './RealitySimulator';
import { EcosystemShowcase } from './EcosystemShowcase';
import { AiMlDossier } from './AiMlDossier';
import { SynergyPipeline } from './SynergyPipeline';
import { DarkSideExplorer } from './DarkSideExplorer';
import { Horizon2036 } from './Horizon2036';
import { ScannableQrImage } from './QrCodeEdition';

interface PresentationDeckProps {
  onClose: () => void;
  siteUrl: string;
}

const SLIDE_TITLES = [
  'À la une · 2 TNI',
  'TNI 1 · RA / RV / RM',
  'TNI 1 · Banc d’essai',
  'TNI 2 · IA & ML',
  'Quand la RA rencontre l’IA',
  'Le côté sombre',
  'Horizon 2036 & QR',
];

export function PresentationDeck({ onClose, siteUrl }: PresentationDeckProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => Math.min(SLIDE_TITLES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#FBF9F5] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mode lecture diaporama"
    >
      <div className="h-14 px-6 border-b border-[#D6CEBE] bg-[#F7F4EE] flex items-center justify-between gap-6 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-serif font-bold text-sm text-[#1C1917] whitespace-nowrap shrink-0">
            Le Courrier Numérique
          </span>
          <span className="text-[#A8A29E]" aria-hidden="true">
            /
          </span>
          <span className="text-xs font-medium text-[#57534E] truncate">
            {SLIDE_TITLES[slideIndex]}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono tabular-nums text-xs text-[#57534E]">
            0{slideIndex + 1} / 0{SLIDE_TITLES.length}
          </span>
          <button
            type="button"
            onClick={() => setSlideIndex((p) => Math.max(0, p - 1))}
            disabled={slideIndex === 0}
            aria-label="Page précédente"
            className="p-2 border border-[#D6CEBE] bg-white text-[#1C1917] hover:bg-[#EBE6DF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setSlideIndex((p) => Math.min(SLIDE_TITLES.length - 1, p + 1))
            }
            disabled={slideIndex === SLIDE_TITLES.length - 1}
            aria-label="Page suivante"
            className="p-2 border border-[#D6CEBE] bg-white text-[#1C1917] hover:bg-[#EBE6DF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1C1917] text-[#FBF9F5] text-xs font-semibold hover:bg-[#292524] cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            Retour au journal
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {slideIndex === 0 && (
          <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-16">
            <div className="flex items-center justify-between text-xs text-[#57534E] pb-4 mb-6 border-b border-[#D6CEBE]">
              <span className="uppercase tracking-widest text-[#9A3412] font-semibold">
                Dossier 2 TNI · RA/RV/RM & IA/Machine Learning
              </span>
              <span className="font-serif font-semibold text-[#1C1917]">
                Sarah, Samy et Rayan
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1 className="font-serif text-4xl lg:text-5xl font-semibold tracking-tight text-[#1C1917] text-balance leading-[1.08]">
                  RA / RV / RM et IA : les lunettes connectées vont-elles remplacer le
                  smartphone ?
                </h1>
                <p className="text-base md:text-lg text-[#44403C] leading-relaxed mt-5">
                  On passe des heures par jour la tête baissée sur notre téléphone. Et si
                  demain l’écran était directement devant nos yeux ? Ce numéro explore
                  deux technologies qui ne sont pas isolées : l’optique spatiale (RA, RV,
                  RM) et l’Intelligence Artificielle (Machine Learning).
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                  <ResilientImage
                    src={IMAGES.heroGlasses}
                    alt="Lunettes connectées posées à côté d'un smartphone"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {HERO_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#F7F4EE] border border-[#D6CEBE] p-5"
                >
                  <p className="font-mono tabular-nums text-2xl font-semibold text-[#1C1917]">
                    {item.value}
                  </p>
                  <p className="text-sm font-medium text-[#292524] mt-1">{item.label}</p>
                  <p className="text-xs text-[#57534E] mt-1">{item.context}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {slideIndex === 1 && <RealitySimulator />}
        {slideIndex === 2 && <EcosystemShowcase />}
        {slideIndex === 3 && <AiMlDossier />}
        {slideIndex === 4 && <SynergyPipeline />}
        {slideIndex === 5 && <DarkSideExplorer />}
        {slideIndex === 6 && (
          <div>
            <Horizon2036 />
            <div className="max-w-[1200px] mx-auto px-6 pb-8 flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="p-3 bg-white border border-[#D6CEBE]">
                <ScannableQrImage value={siteUrl} size={140} />
              </div>
              <div className="text-center sm:text-left max-w-sm">
                <p className="font-serif text-lg font-semibold text-[#1C1917]">
                  Scannez pour retrouver ce journal sur mobile
                </p>
                <p className="font-mono text-xs text-[#57534E] mt-1 break-all">
                  {siteUrl}
                </p>
              </div>
            </div>
            <div className="max-w-[1200px] mx-auto px-6 pb-8 text-right">
              <span className="font-serif text-sm font-semibold text-[#1C1917]">
                Sarah, Samy et Rayan
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-[#D6CEBE] bg-[#F7F4EE] px-6 py-2.5 flex items-center justify-center gap-2 overflow-x-auto shrink-0">
        {SLIDE_TITLES.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setSlideIndex(idx)}
            className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              idx === slideIndex
                ? 'bg-[#1E3A8A] text-[#FBF9F5]'
                : 'text-[#44403C] hover:bg-[#EBE6DF] hover:text-[#1C1917]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
