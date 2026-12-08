import { useState } from 'react';
import { ScanEye, Cpu, Glasses, Smartphone, Clock } from 'lucide-react';
import { IMAGES, SYNERGY_SCENARIOS } from '../data/presentationData';
import { ResilientImage } from './ResilientImage';

export function SynergyPipeline() {
  const [activeId, setActiveId] = useState<string>(SYNERGY_SCENARIOS[0].id);
  const [comparisonMode, setComparisonMode] = useState<'glasses' | 'phone'>('glasses');

  const scenario =
    SYNERGY_SCENARIOS.find((s) => s.id === activeId) || SYNERGY_SCENARIOS[0];

  return (
    <section
      id="synergie-ia"
      className="py-14 md:py-20 border-t border-[#D6CEBE] bg-[#FBF9F5]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-6 border-b border-[#D6CEBE] mb-8">
          <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-2">
            Convergence TNI 1 + TNI 2 · Ces technologies ne sont pas isolées
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
            Quand la RA rencontre l’IA dans les lunettes connectées
          </h2>
          <p className="text-base text-[#44403C] leading-relaxed mt-3 max-w-3xl">
            La réalité augmentée seule affiche des pixels devant vos yeux. L’IA et le
            Machine Learning seuls analysent des données sur un serveur. Ensemble, la RA
            affiche et l’IA comprend ce que vous regardez — traduction en direct,
            reconnaissance d’objets et assistant mains libres.
          </p>
        </div>

        {/* Scenario Selector Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Scénarios quand la RA rencontre l'IA"
        >
          {SYNERGY_SCENARIOS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#F7F4EE] text-[#292524] border-[#D6CEBE] hover:bg-[#EBE6DF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Pipeline + Live HUD Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-[#F7F4EE] border border-[#D6CEBE] p-6 md:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="pb-4 border-b border-[#D6CEBE]">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {scenario.contextTitle}
                </h3>
              </div>

              {/* Explicit Dual-TNI Breakdown */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#FBF9F5] border border-[#D6CEBE] p-3.5">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
                    Apport TNI 1 · RA
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed mt-1">
                    {scenario.raRole}
                  </p>
                </div>
                <div className="bg-[#FBF9F5] border border-[#1E3A8A]/35 p-3.5">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#1E3A8A]">
                    Apport TNI 2 · IA & ML
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed mt-1">
                    {scenario.aiRole}
                  </p>
                </div>
              </div>

              <ol className="mt-5 space-y-4 pt-4 border-t border-[#D6CEBE]">
                <li className="flex items-start gap-3.5">
                  <div className="w-8 h-8 bg-[#EBE6DF] border border-[#D6CEBE] flex items-center justify-center shrink-0 text-[#1C1917]">
                    <ScanEye className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      1. Capture optique (RA)
                    </p>
                    <p className="text-sm text-[#44403C] mt-0.5 leading-relaxed">
                      {scenario.sensorInput}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-8 h-8 bg-[#1E3A8A]/10 border border-[#1E3A8A]/30 flex items-center justify-center shrink-0 text-[#1E3A8A]">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      2. Compréhension sémantique (IA & ML)
                    </p>
                    <p className="text-sm text-[#44403C] mt-0.5 leading-relaxed">
                      {scenario.aiProcessing}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-8 h-8 bg-[#EBE6DF] border border-[#D6CEBE] flex items-center justify-center shrink-0 text-[#1C1917]">
                    <Glasses className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                      3. Restitution dans le verre (RA)
                    </p>
                    <p className="text-sm text-[#44403C] mt-0.5 leading-relaxed">
                      {scenario.hudOutput}
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="pt-5 border-t border-[#D6CEBE]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                  Comparatif d’usage
                </span>
                <div className="inline-flex items-center gap-1 p-0.5 bg-[#EBE6DF] border border-[#D6CEBE]">
                  <button
                    type="button"
                    onClick={() => setComparisonMode('glasses')}
                    className={`px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      comparisonMode === 'glasses'
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    Lunettes RA + IA
                  </button>
                  <button
                    type="button"
                    onClick={() => setComparisonMode('phone')}
                    className={`px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      comparisonMode === 'phone'
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    Smartphone
                  </button>
                </div>
              </div>

              {comparisonMode === 'glasses' ? (
                <div className="flex items-center justify-between gap-4 bg-[#FBF9F5] border border-[#1E3A8A]/30 p-4">
                  <div className="flex items-center gap-3">
                    <Glasses className="w-5 h-5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                    <div className="text-xs text-[#292524] leading-snug">
                      <p className="font-semibold text-[#1C1917]">
                        Mains libres · Regard maintenu
                      </p>
                      <p className="mt-0.5">
                        Aucune manipulation physique : la réponse apparaît sans baisser la
                        tête.
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono tabular-nums text-lg font-semibold text-[#1E3A8A]">
                      {scenario.glassesSeconds}
                    </span>
                    <span className="block text-[11px] text-[#57534E]">Latence</span>
                  </div>
                </div>
              ) : (
                <div className="bg-[#FBF9F5] border border-[#D6CEBE] p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                      <Smartphone className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                      3 gestes avant d’obtenir l’information
                    </span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#1C1917] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                      {scenario.smartphoneSeconds}
                    </span>
                  </div>
                  <ol className="space-y-1 text-xs text-[#44403C]">
                    {scenario.smartphoneSteps.map((step, i) => (
                      <li key={i}>
                        {i + 1}. {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] overflow-hidden border border-[#D6CEBE] bg-[#1C1917]">
              <ResilientImage
                src={IMAGES.povStreet}
                alt="Simulation en champ de vision des lunettes RA reliées à l'IA"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-[#1C1917]/35" />

              <div className="absolute inset-4 border border-white/25 pointer-events-none flex flex-col justify-between p-4">
                <div className="flex items-center justify-between text-xs text-white">
                  <span className="font-mono bg-[#1C1917]/80 px-2.5 py-1 border border-white/15">
                    {scenario.hudTag}
                  </span>
                  <span className="font-mono tabular-nums bg-[#1C1917]/80 px-2.5 py-1 border border-white/15">
                    {comparisonMode === 'glasses'
                      ? `Réponse ${scenario.glassesSeconds}`
                      : `Mobile ${scenario.smartphoneSeconds}`}
                  </span>
                </div>

                <div className="max-w-md mx-auto w-full bg-[#1C1917]/88 backdrop-blur-md border border-[#93C5FD]/50 p-4 text-white shadow-lg">
                  <p className="text-xs text-[#BFDBFE] font-medium uppercase tracking-wider">
                    Affichage optique contextuel (RA + IA)
                  </p>
                  <p className="text-sm md:text-base font-medium mt-1 leading-snug">
                    {scenario.hudPrimary}
                  </p>
                  <p className="font-mono text-xs text-stone-300 mt-2">
                    {scenario.hudSecondary}
                  </p>
                </div>
              </div>
            </div>
            <p className="font-serif italic text-xs text-[#57534E] mt-2">
              Fig. 7 — Quand la RA rencontre l’IA : « {scenario.label} ».
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
