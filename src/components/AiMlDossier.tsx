import { useState } from 'react';
import { BrainCircuit, Mic, Languages, Image as ImageIcon, Sparkles, ArrowRight } from 'lucide-react';
import { AI_ML_EXAMPLES, AI_VS_ML_COMPARISON } from '../data/presentationData';

const ICON_MAP: Record<string, typeof Mic> = {
  'voice-assistants': Mic,
  'live-translation': Languages,
  'image-recognition': ImageIcon,
  recommendations: Sparkles,
};

export function AiMlDossier() {
  const [selectedExampleId, setSelectedExampleId] = useState<string>(AI_ML_EXAMPLES[0].id);
  const [conceptView, setConceptView] = useState<'schema' | 'table'>('schema');

  const activeExample =
    AI_ML_EXAMPLES.find((ex) => ex.id === selectedExampleId) || AI_ML_EXAMPLES[0];

  return (
    <section
      id="ia-ml"
      className="py-14 md:py-20 border-t border-[#D6CEBE] bg-[#F7F4EE]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D6CEBE] mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-2">
              TNI 2 · Intelligence Artificielle & Machine Learning
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
              Comprendre l’IA et le Machine Learning sans jargon
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE] self-start md:self-auto"
            role="tablist"
            aria-label="Affichage du comparatif IA et Machine Learning"
          >
            <button
              type="button"
              role="tab"
              aria-selected={conceptView === 'schema'}
              onClick={() => setConceptView('schema')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                conceptView === 'schema'
                  ? 'bg-[#1C1917] text-[#FBF9F5]'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              Schéma d’emboîtement
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={conceptView === 'table'}
              onClick={() => setConceptView('table')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                conceptView === 'table'
                  ? 'bg-[#1C1917] text-[#FBF9F5]'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              Tableau comparatif
            </button>
          </div>
        </div>

        {/* Part 1: Simple Definition & Difference between AI and Machine Learning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#D6CEBE] p-6 md:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#1E3A8A] pb-3 border-b border-[#D6CEBE]">
                <BrainCircuit className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  Définition simple
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-4">
                Qu’est-ce que l’Intelligence Artificielle ?
              </h3>
              <p className="text-sm text-[#292524] leading-relaxed mt-2">
                L’<strong>intelligence artificielle (IA)</strong> désigne l’ensemble des
                programmes informatiques capables d’accomplir des tâches qui demandent
                habituellement une intelligence humaine : comprendre une phrase, reconnaître
                un visage, traduire une langue ou prendre une décision.
              </p>

              <div className="mt-5 pt-5 border-t border-[#D6CEBE]">
                <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Et le Machine Learning alors ?
                </h4>
                <p className="text-sm text-[#44403C] leading-relaxed mt-2">
                  Au lieu qu’un développeur écrive chaque règle à la main (ce qui est
                  impossible pour reconnaître un chat ou comprendre une voix), le{' '}
                  <strong>Machine Learning (apprentissage automatique)</strong> laisse
                  l’ordinateur observer des millions d’exemples pour trouver lui-même la
                  logique.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#57534E] pt-4 border-t border-[#D6CEBE] font-serif italic">
              En une phrase : l’IA est la grande famille, le Machine Learning est la
              méthode d’apprentissage par l’exemple qui la rend performante aujourd’hui.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] p-6 md:p-7 flex flex-col justify-between">
            {conceptView === 'schema' ? (
              <div>
                <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium mb-4">
                  Différence visuelle · Trois cercles emboîtés
                </p>

                {/* Clean Editorial Concentric Hierarchy Diagram */}
                <div className="border border-[#1C1917] bg-[#F7F4EE] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <span className="font-serif text-lg font-semibold text-[#1C1917]">
                      1. Intelligence Artificielle (IA)
                    </span>
                    <span className="text-xs text-[#57534E]">
                      L’objectif global · Années 1950 à aujourd’hui
                    </span>
                  </div>
                  <p className="text-xs text-[#44403C] mb-4">
                    Tout système imitant une capacité cognitive (règles logiques fixes,
                    jeux d’échecs, moteurs de recherche ou modèles appris).
                  </p>

                  <div className="border border-[#1E3A8A] bg-[#FBF9F5] p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <span className="font-serif text-lg font-semibold text-[#1E3A8A]">
                        2. Machine Learning (Apprentissage automatique)
                      </span>
                      <span className="text-xs text-[#57534E]">
                        La méthode par les données
                      </span>
                    </div>
                    <p className="text-xs text-[#44403C] mb-4">
                      L’algorithme s’ajuste seul en analysant des milliers de cas réels
                      (ex. recommandations Spotify, filtre anti-spam, prévision météo).
                    </p>

                    <div className="border border-[#9A3412] bg-[#F7F4EE] p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <span className="font-serif text-base font-semibold text-[#9A3412]">
                          3. Deep Learning (Réseaux de neurones profonds)
                        </span>
                        <span className="text-xs text-[#57534E]">
                          Vision, voix & LLM
                        </span>
                      </div>
                      <p className="text-xs text-[#44403C]">
                        Sous-partie du Machine Learning capable de traiter des données
                        complexes comme la vidéo, la parole en direct et le texte.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium mb-4">
                  Comparatif direct · IA vs Machine Learning
                </p>
                <div className="overflow-x-auto border border-[#D6CEBE]">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-[#EBE6DF]/70 border-b border-[#D6CEBE] text-xs uppercase tracking-wider text-[#292524]">
                        <th className="py-3 px-4">Critère</th>
                        <th className="py-3 px-4">Intelligence Artificielle</th>
                        <th className="py-3 px-4">Machine Learning</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D6CEBE]">
                      {AI_VS_ML_COMPARISON.map((row) => (
                        <tr key={row.criterion}>
                          <td className="py-3.5 px-4 font-serif font-semibold text-[#1C1917] align-top">
                            {row.criterion}
                          </td>
                          <td className="py-3.5 px-4 text-[#44403C] align-top leading-relaxed">
                            {row.ai}
                          </td>
                          <td className="py-3.5 px-4 text-[#44403C] align-top leading-relaxed">
                            {row.ml}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Part 2: 4 Concrete Daily Examples of AI & ML */}
        <div>
          <div className="mb-5">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium">
              Exemples concrets du quotidien
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
              Où utilise-t-on déjà l’IA et le Machine Learning tous les jours ?
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {AI_ML_EXAMPLES.map((item) => {
              const Icon = ICON_MAP[item.id] || BrainCircuit;
              const isSelected = item.id === activeExample.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedExampleId(item.id)}
                  className={`text-left p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    isSelected
                      ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                      : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:bg-[#EBE6DF]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Icon
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#93C5FD]' : 'text-[#1E3A8A]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-[11px] font-mono ${
                          isSelected ? 'text-stone-300' : 'text-[#57534E]'
                        }`}
                      >
                        {item.brands.split(' · ')[0]}
                      </span>
                    </div>
                    <h4 className="font-serif text-lg font-semibold leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-stone-300' : 'text-[#57534E]'
                    }`}
                  >
                    {item.brands}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Example Breakdown + Data-to-Output Trace */}
          <div className="bg-[#FBF9F5] border border-[#D6CEBE] p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#1E3A8A] font-semibold">
                    Cas pratique · {activeExample.brands}
                  </p>
                  <h4 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                    {activeExample.title}
                  </h4>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                    Ce que vous voyez
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-1">
                    {activeExample.userExperience}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                    Ce que fait le Machine Learning en coulisses
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-1">
                    {activeExample.mlMechanism}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D6CEBE]">
                  <p className="text-xs text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">
                      Données d’entraînement :{' '}
                    </span>
                    {activeExample.trainingData}
                  </p>
                </div>
              </div>

              {/* Step-by-step Concrete Simulation Box */}
              <div className="lg:col-span-6 bg-[#F7F4EE] border border-[#D6CEBE] p-5 md:p-6 space-y-4">
                <p className="text-xs uppercase tracking-widest font-semibold text-[#57534E]">
                  Simulation du traitement · De l’entrée au résultat
                </p>

                <div className="bg-white border border-[#D6CEBE] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#57534E] font-medium">
                    1. {activeExample.interactiveSample.inputLabel}
                  </p>
                  <p className="text-sm font-medium text-[#1C1917] mt-1">
                    {activeExample.interactiveSample.inputValue}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#1E3A8A] px-2">
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{activeExample.interactiveSample.modelStep}</span>
                </div>

                <div className="bg-[#1C1917] text-[#FBF9F5] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#93C5FD] font-medium">
                    2. {activeExample.interactiveSample.outputLabel}
                  </p>
                  <p className="text-sm font-medium mt-1">
                    {activeExample.interactiveSample.outputValue}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
