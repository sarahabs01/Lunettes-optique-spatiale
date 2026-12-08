import { useState } from 'react';
import { QrCode, Presentation, CheckCircle2 } from 'lucide-react';
import { HERO_METRICS, IMAGES, VERIFIED_SOURCES } from './data/presentationData';
import { ResilientImage } from './components/ResilientImage';
import { RealitySimulator } from './components/RealitySimulator';
import { EcosystemShowcase } from './components/EcosystemShowcase';
import { AiMlDossier } from './components/AiMlDossier';
import { SynergyPipeline } from './components/SynergyPipeline';
import { DarkSideExplorer } from './components/DarkSideExplorer';
import { Horizon2036 } from './components/Horizon2036';
import { QrEditionSection, QrPressSidebarCard } from './components/QrCodeEdition';
import { PresentationDeck } from './components/PresentationDeck';

const FALLBACK_SHARED_URL =
  'https://ais-pre-s7bo734xntdyhlop57l2u6-466650555074.europe-west3.run.app';

function computeSharedAppUrl(): { sharedUrl: string; currentBrowserUrl: string } {
  if (typeof window === 'undefined') {
    return { sharedUrl: FALLBACK_SHARED_URL, currentBrowserUrl: FALLBACK_SHARED_URL };
  }
  const cleanCurrent = window.location.origin + window.location.pathname;
  if (window.location.hostname.startsWith('ais-dev-')) {
    const publicHost = window.location.hostname.replace(/^ais-dev-/, 'ais-pre-');
    return {
      sharedUrl: `${window.location.protocol}//${publicHost}${window.location.pathname}`,
      currentBrowserUrl: cleanCurrent,
    };
  }
  return {
    sharedUrl: cleanCurrent,
    currentBrowserUrl: cleanCurrent,
  };
}

export default function App() {
  const { sharedUrl, currentBrowserUrl } = computeSharedAppUrl();
  const [siteUrl, setSiteUrl] = useState<string>(sharedUrl);
  const [presentationOpen, setPresentationOpen] = useState(false);

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#D6CEBE]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#une"
            className="font-serif text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            Le Courrier Numérique
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#44403C]"
            aria-label="Rubriques du journal"
          >
            <a
              href="#ra-rv-rm"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              TNI 1 · RA/RV/RM
            </a>
            <a
              href="#ecosysteme"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Banc d’essai
            </a>
            <a
              href="#ia-ml"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              TNI 2 · IA & ML
            </a>
            <a
              href="#synergie-ia"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              RA + IA
            </a>
            <a
              href="#cote-sombre"
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              Éthique & 2036
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#qr-edition"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#1E3A8A] hover:bg-[#172554] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
              QR du journal
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Authentic Broadsheet Newspaper Masthead */}
        <section id="une" className="bg-[#FBF9F5] pt-8 pb-14 md:pb-18">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="border-b-2 border-[#1C1917] pb-6 mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pb-3 border-b border-[#D6CEBE]">
                <span className="capitalize">{formattedDate}</span>
                <span className="font-semibold text-[#1C1917]">
                  Sarah, Samy et Rayan
                </span>
                <span>
                  Édition Double TNI · RA/RV/RM + IA & Machine Learning · N° 42
                </span>
              </div>

              <div className="pt-5 text-center">
                <p className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1C1917]">
                  LE COURRIER NUMÉRIQUE
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-[#57534E] mt-2">
                  Technologies numériques innovantes · Enquêtes · Décryptages visuels
                </p>
              </div>
            </div>

            {/* Front-Page Editorial Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <article className="lg:col-span-8">
                <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-3">
                  À la une · Dossier 2 TNI (RA/RV/RM & IA/ML)
                </p>

                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#1C1917] text-balance leading-[1.08]">
                  RA / RV / RM et IA : les lunettes connectées vont-elles remplacer le
                  smartphone ?
                </h1>

                <p className="font-serif italic text-lg md:text-xl text-[#44403C] leading-relaxed mt-4">
                  Ces technologies ne sont pas isolées : lorsque l’optique spatiale rencontre
                  le Machine Learning, l’écran quitte la poche pour se placer devant nos yeux.
                </p>

                <figure className="mt-6">
                  <div className="aspect-[16/9] overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                    <ResilientImage
                      src={IMAGES.heroGlasses}
                      alt="Paire de lunettes connectées posée sur un bureau en pierre claire à côté d'un smartphone retourné"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="font-serif italic text-xs text-[#57534E] mt-2">
                    Fig. 1 — Monture optique connectée et smartphone face cachée : le passage
                    d’un écran consulté tête baissée à une information affichée à hauteur
                    du regard.
                  </figcaption>
                </figure>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-[15px] text-[#292524] leading-[1.75]">
                  <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1C1917]">
                    On passe des heures par jour la tête baissée sur notre téléphone. Et si
                    demain l’écran était directement devant nos yeux ? Des lunettes qui
                    traduisent un interlocuteur en direct, projettent un itinéraire sur la
                    route ou te rappellent le nom de la personne en face de toi.
                  </p>
                  <div className="space-y-4">
                    <p>
                      Pour comprendre cette bascule, ce numéro spécial décortique deux TNI
                      complémentaires : la <strong>RA / RV / RM</strong> (TNI 1) qui affiche
                      l’information dans l’espace, et l’<strong>IA & le Machine Learning</strong>{' '}
                      (TNI 2) qui comprennent ce que vous regardez et entendez.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href="#ra-rv-rm"
                        className="inline-flex items-center px-4 py-2 bg-[#1C1917] text-[#FBF9F5] text-xs font-semibold hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
                      >
                        Explorer les 2 TNI
                      </a>
                      <button
                        type="button"
                        onClick={() => setPresentationOpen(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D6CEBE] bg-[#F7F4EE] text-[#1C1917] text-xs font-semibold hover:bg-[#EBE6DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                        Vue diaporama
                      </button>
                    </div>
                  </div>
                </div>
              </article>

              {/* Right Broadsheet Margin Column */}
              <div className="lg:col-span-4 space-y-6 lg:border-l lg:border-[#D6CEBE] lg:pl-8">
                <QrPressSidebarCard siteUrl={siteUrl} />

                <aside className="bg-[#FBF9F5] border border-[#D6CEBE] p-5">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-[#1C1917] pb-3 border-b border-[#D6CEBE]">
                    En chiffres · Sources vérifiées
                  </h2>
                  <dl className="divide-y divide-[#D6CEBE]">
                    {HERO_METRICS.map((metric) => (
                      <div key={metric.label} className="py-3.5 first:pt-3 last:pb-0">
                        <dt className="font-mono tabular-nums text-xl font-semibold text-[#1E3A8A]">
                          {metric.value}
                        </dt>
                        <dd className="text-xs font-semibold text-[#1C1917] mt-0.5">
                          {metric.label}
                        </dd>
                        <dd className="text-[11px] text-[#57534E] mt-0.5">
                          {metric.context}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>

                <aside className="border-t border-[#D6CEBE] pt-4">
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#57534E] mb-3">
                    Sommaire de l’édition
                  </p>
                  <ol className="space-y-2 text-xs text-[#292524]">
                    <li>
                      <a href="#ra-rv-rm" className="hover:text-[#1E3A8A] hover:underline">
                        01. TNI 1 : RA, RV, RM en 30 secondes
                      </a>
                    </li>
                    <li>
                      <a href="#ecosysteme" className="hover:text-[#1E3A8A] hover:underline">
                        02. TNI 1 : À quoi sert chaque casque ?
                      </a>
                    </li>
                    <li>
                      <a href="#ia-ml" className="hover:text-[#1E3A8A] hover:underline">
                        03. TNI 2 : IA & Machine Learning en clair
                      </a>
                    </li>
                    <li>
                      <a href="#synergie-ia" className="hover:text-[#1E3A8A] hover:underline">
                        04. Quand la RA rencontre l’IA
                      </a>
                    </li>
                    <li>
                      <a href="#cote-sombre" className="hover:text-[#1E3A8A] hover:underline">
                        05. Le côté sombre : vie privée & coût
                      </a>
                    </li>
                    <li>
                      <a href="#horizon-2036" className="hover:text-[#1E3A8A] hover:underline">
                        06. Dans 10 ans : fin du smartphone ?
                      </a>
                    </li>
                  </ol>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* TNI 1 : RA / RV / RM en 30 secondes */}
        <RealitySimulator />

        {/* TNI 1 : Ce qui existe déjà & à quoi sert chaque casque */}
        <EcosystemShowcase />

        {/* TNI 2 : IA & Machine Learning */}
        <AiMlDossier />

        {/* Convergence : Quand la RA rencontre l'IA */}
        <SynergyPipeline />

        {/* Contre-enquête : Le côté sombre */}
        <DarkSideExplorer />

        {/* Tribune : Ouverture 2036 */}
        <Horizon2036 />

        {/* Sources & Vérification des faits */}
        <section
          id="sources-verifiees"
          className="py-12 md:py-16 border-t border-[#D6CEBE] bg-[#F7F4EE]"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex items-center gap-2 text-[#14532D] mb-2">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <p className="text-xs uppercase tracking-widest font-semibold">
                Vérification des faits · Sources documentaires
              </p>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] pb-5 border-b border-[#D6CEBE]">
              D’où viennent les chiffres et exemples cités dans ce journal ?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
              {VERIFIED_SOURCES.map((item) => (
                <div
                  key={item.claim}
                  className="bg-[#FBF9F5] border border-[#D6CEBE] p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-serif font-semibold text-base text-[#1C1917]">
                      {item.claim}
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed mt-2">
                      {item.detail}
                    </p>
                  </div>
                  <p className="text-[11px] font-medium text-[#1E3A8A] pt-3 border-t border-[#D6CEBE]">
                    {item.source}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section dédiée QR Code */}
        <QrEditionSection
          sharedUrl={sharedUrl}
          currentBrowserUrl={currentBrowserUrl}
          siteUrl={siteUrl}
          onSiteUrlChange={setSiteUrl}
        />
      </main>

      <footer className="border-t-2 border-[#1C1917] bg-[#FBF9F5] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E]">
          <p className="font-serif text-[#1C1917]">
            Le Courrier Numérique · Édition 2 TNI : RA/RV/RM & IA/Machine Learning
          </p>
          <div className="flex flex-wrap items-center justify-end gap-6">
            <a href="#une" className="hover:text-[#1C1917] transition-colors">
              Revenir à la une
            </a>
            <a href="#qr-edition" className="hover:text-[#1C1917] transition-colors">
              Code QR du site
            </a>
            <button
              type="button"
              onClick={() => setPresentationOpen(true)}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              Mode diaporama
            </button>
            <span className="font-serif font-semibold text-[#1C1917] pl-4 border-l border-[#D6CEBE]">
              Sarah, Samy et Rayan
            </span>
          </div>
        </div>
      </footer>

      {presentationOpen && (
        <PresentationDeck
          siteUrl={siteUrl}
          onClose={() => setPresentationOpen(false)}
        />
      )}
    </div>
  );
}
