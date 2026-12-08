import { useEffect, useState } from 'react';
import { RotateCcw, Check } from 'lucide-react';
import { HORIZON_SCENARIOS, type HorizonScenario } from '../data/presentationData';

type VoteCounts = Record<HorizonScenario['id'], number>;

const STORAGE_KEY = 'optique_spatiale_poll_2036';
const DEFAULT_VOTES: VoteCounts = {
  replace: 14,
  companion: 29,
  niche: 9,
};

export function Horizon2036() {
  const [votes, setVotes] = useState<VoteCounts>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<VoteCounts>;
        if (
          typeof parsed.replace === 'number' &&
          typeof parsed.companion === 'number' &&
          typeof parsed.niche === 'number'
        ) {
          return {
            replace: parsed.replace,
            companion: parsed.companion,
            niche: parsed.niche,
          };
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_VOTES;
  });

  const [userChoice, setUserChoice] = useState<HorizonScenario['id'] | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
    } catch {
      // Ignore storage write errors
    }
  }, [votes]);

  const totalVotes = votes.replace + votes.companion + votes.niche;

  const handleVote = (id: HorizonScenario['id']) => {
    setVotes((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
    setUserChoice(id);
  };

  const handleReset = () => {
    setVotes({ replace: 0, companion: 0, niche: 0 });
    setUserChoice(null);
  };

  return (
    <section
      id="horizon-2036"
      className="py-14 md:py-20 border-t border-[#D6CEBE] bg-[#FBF9F5]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D6CEBE] mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium mb-2">
              Rubrique V · Tribune & consultation des lecteurs
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
              Dans 10 ans, aura-t-on encore un smartphone dans la poche ?
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#44403C] shrink-0">
            <span className="font-mono tabular-nums">
              {totalVotes} vote{totalVotes > 1 ? 's' : ''} des lecteurs
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D6CEBE] bg-[#F7F4EE] hover:bg-[#EBE6DF] text-[#1C1917] font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Remettre à zéro
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HORIZON_SCENARIOS.map((scenario) => {
            const count = votes[scenario.id];
            const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
            const isChosen = userChoice === scenario.id;

            return (
              <div
                key={scenario.id}
                className={`bg-[#F7F4EE] border p-6 flex flex-col justify-between gap-6 transition-colors ${
                  isChosen ? 'border-[#1E3A8A]' : 'border-[#D6CEBE]'
                }`}
              >
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#57534E] font-medium">
                    {scenario.probabilityNote}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-1.5">
                    {scenario.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#1E3A8A] mt-1">
                    {scenario.subtitle}
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                    {scenario.summary}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#D6CEBE]">
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    <span className="font-semibold text-[#1C1917]">Conditions : </span>
                    {scenario.conditions}
                  </p>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-mono tabular-nums font-semibold text-[#1C1917]">
                        {pct} %
                      </span>
                      <span className="font-mono tabular-nums text-[#57534E]">
                        {count} voix
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[#EBE6DF] overflow-hidden">
                      <div
                        className="h-full bg-[#1E3A8A] transition-all duration-200"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleVote(scenario.id)}
                    className={`w-full py-2.5 px-4 text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      isChosen
                        ? 'bg-[#1E3A8A] text-[#FBF9F5]'
                        : 'bg-[#1C1917] text-[#FBF9F5] hover:bg-[#292524]'
                    }`}
                  >
                    {isChosen && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    {isChosen ? 'Avis enregistré · Voter encore' : 'Voter pour ce scénario'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
