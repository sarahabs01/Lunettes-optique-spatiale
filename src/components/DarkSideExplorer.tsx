import { useState } from 'react';
import { ShieldAlert, AlertTriangle, Info, ShieldCheck } from 'lucide-react';
import { DARK_SIDE_ISSUES } from '../data/presentationData';

export function DarkSideExplorer() {
  const [selectedId, setSelectedId] = useState<string>(DARK_SIDE_ISSUES[0].id);
  const activeIssue =
    DARK_SIDE_ISSUES.find((item) => item.id === selectedId) || DARK_SIDE_ISSUES[0];

  const renderRiskIndicator = (level: 'Critique' | 'Élevé' | 'Modéré') => {
    if (level === 'Critique') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412]">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          Risque {level}
        </span>
      );
    }
    if (level === 'Élevé') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
          <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          Risque {level}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#44403C]">
        <Info className="w-4 h-4" aria-hidden="true" />
        Risque {level}
      </span>
    );
  };

  return (
    <section
      id="cote-sombre"
      className="py-14 md:py-20 border-t border-[#D6CEBE] bg-[#F7F4EE]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-6 border-b border-[#D6CEBE] mb-8">
          <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium mb-2">
            Rubrique IV · Contre-enquête
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
            Le côté sombre : vie privée, reconnaissance faciale, addiction et prix
          </h2>
          <p className="text-base text-[#44403C] leading-relaxed mt-3 max-w-2xl">
            Porter une caméra et un écran à hauteur du regard bouleverse l’espace public.
            Voici les quatre zones de friction majeures documentées par notre rédaction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {DARK_SIDE_ISSUES.map((issue) => {
              const selected = issue.id === activeIssue.id;
              return (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setSelectedId(issue.id)}
                  className={`w-full text-left p-5 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    selected
                      ? 'bg-[#FBF9F5] border-[#1E3A8A]'
                      : 'bg-[#FBF9F5]/80 border-[#D6CEBE] hover:bg-[#FBF9F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] uppercase tracking-wider text-[#57534E] font-medium">
                      {issue.kicker}
                    </span>
                    {renderRiskIndicator(issue.riskLevel)}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                    {issue.title}
                  </h3>
                  <p className="text-sm text-[#44403C] mt-1.5 line-clamp-2">
                    {issue.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D6CEBE]">
              <span className="text-xs uppercase tracking-widest font-medium text-[#57534E]">
                {activeIssue.kicker}
              </span>
              {renderRiskIndicator(activeIssue.riskLevel)}
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] mt-5">
              {activeIssue.title}
            </h3>
            <p className="text-base text-[#292524] leading-relaxed mt-3">
              {activeIssue.summary}
            </p>

            <div className="mt-7 space-y-6 pt-6 border-t border-[#D6CEBE]">
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                  Cas concret sur le terrain
                </h4>
                <p className="text-sm text-[#44403C] leading-relaxed mt-1.5">
                  {activeIssue.concreteScenario}
                </p>
              </div>

              <div>
                <h4 className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#14532D]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Garde-fous techniques et juridiques envisagés
                </h4>
                <p className="text-sm text-[#44403C] leading-relaxed mt-1.5">
                  {activeIssue.safeguard}
                </p>
              </div>

              <div className="pt-5 border-t border-[#D6CEBE]">
                <p className="text-xs uppercase tracking-wider font-medium text-[#57534E]">
                  Question ouverte aux lecteurs
                </p>
                <p className="font-serif italic text-xl text-[#1C1917] mt-2">
                  « {activeIssue.openQuestion} »
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
