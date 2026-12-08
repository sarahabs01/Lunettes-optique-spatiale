import { useState } from 'react';
import { Eye, Layers, Box, Navigation, Languages, RotateCcw } from 'lucide-react';
import {
  IMAGES,
  REALITY_SPECS,
  type RealityMode,
} from '../data/presentationData';
import { ResilientImage } from './ResilientImage';

export function RealitySimulator() {
  const [mode, setMode] = useState<RealityMode>('ra');
  const [virtualOpacity, setVirtualOpacity] = useState<number>(35);
  const [showHudGuides, setShowHudGuides] = useState<boolean>(true);
  const [mixedObjectPos, setMixedObjectPos] = useState<'center' | 'terrace'>('center');

  const spec = REALITY_SPECS[mode];

  const handleModeChange = (nextMode: RealityMode) => {
    setMode(nextMode);
    setVirtualOpacity(REALITY_SPECS[nextMode].defaultOpacity);
  };

  const handleReset = () => {
    setMode('ra');
    setVirtualOpacity(REALITY_SPECS.ra.defaultOpacity);
    setShowHudGuides(true);
    setMixedObjectPos('center');
  };

  const vrBackdropAlpha = mode === 'rv' ? Math.max(0.15, virtualOpacity / 100) : 0;

  return (
    <section
      id="ra-rv-rm"
      className="py-14 md:py-20 border-t border-[#D6CEBE] bg-[#F7F4EE]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D6CEBE] mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold mb-2">
              TNI 1 · RA / RV / RM : la différence en 30 secondes
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
              RA, RV, RM : la différence expliquée par l’image
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE] self-start md:self-auto"
            role="tablist"
            aria-label="Sélecteur de mode optique"
          >
            {(['ra', 'rv', 'rm'] as RealityMode[]).map((item) => {
              const active = mode === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleModeChange(item)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    active
                      ? 'bg-[#1C1917] text-[#FBF9F5]'
                      : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  {REALITY_SPECS[item].shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-zone Editorial Infographic Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#D6CEBE] bg-[#1C1917]">
              <ResilientImage
                src={IMAGES.povStreet}
                alt="Vue subjective d'une rue piétonne européenne utilisée comme scène réelle"
                className="w-full h-full object-cover"
              />

              {/* RV Full Virtual Environment Layer */}
              {mode === 'rv' && (
                <div
                  className="absolute inset-0 transition-opacity duration-200"
                  style={{
                    opacity: vrBackdropAlpha,
                    background:
                      'linear-gradient(180deg, #0B1120 0%, #172554 55%, #0F172A 100%)',
                  }}
                >
                  <svg viewBox="0 0 800 450" className="w-full h-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="vrHorizon" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                    <line
                      x1="0"
                      y1="230"
                      x2="800"
                      y2="230"
                      stroke="#93C5FD"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    {[-360, -240, -140, -60, 0, 60, 140, 240, 360].map((dx, i) => (
                      <line
                        key={i}
                        x1={400 + dx * 0.22}
                        y1="230"
                        x2={400 + dx * 1.45}
                        y2="450"
                        stroke="#93C5FD"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                      />
                    ))}
                    {[250, 278, 315, 365, 425].map((y, i) => (
                      <line
                        key={i}
                        x1="0"
                        y1={y}
                        x2="800"
                        y2={y}
                        stroke="#93C5FD"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                      />
                    ))}
                    <polygon
                      points="310,230 400,135 490,230"
                      fill="url(#vrHorizon)"
                      stroke="#BFDBFE"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="540"
                      y="170"
                      width="115"
                      height="60"
                      fill="#0F172A"
                      fillOpacity="0.75"
                      stroke="#93C5FD"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="597"
                      y="204"
                      textAnchor="middle"
                      fill="#EFF6FF"
                      fontSize="12"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Monde 3D isolé
                    </text>
                  </svg>
                </div>
              )}

              {/* RA Lightweight HUD Overlay */}
              {mode === 'ra' && showHudGuides && (
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                  style={{ opacity: Math.max(0.25, virtualOpacity / 100 + 0.3) }}
                >
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#1C1917]/65 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2.5 bg-[#1C1917]/80 backdrop-blur-sm border border-white/25 px-3 py-1.5">
                      <Navigation className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                      <span className="text-xs font-medium">
                        Tout droit · 120 m vers Place Saint-Pierre
                      </span>
                    </div>
                    <div className="font-mono text-xs tabular-nums bg-[#1C1917]/80 backdrop-blur-sm border border-white/25 px-3 py-1.5">
                      18 °C · 08:42
                    </div>
                  </div>

                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <svg
                      width="148"
                      height="72"
                      viewBox="0 0 150 74"
                      className="drop-shadow-md"
                      aria-hidden="true"
                    >
                      <polygon
                        points="75,6 130,54 98,54 98,70 52,70 52,54 20,54"
                        fill="#1E3A8A"
                        fillOpacity="0.72"
                        stroke="#DBEAFE"
                        strokeWidth="2"
                      />
                    </svg>
                    <span className="mt-1 bg-[#1C1917]/85 text-white text-xs font-mono tabular-nums px-2.5 py-1 border border-white/20">
                      Itinéraire projeté sur la chaussée
                    </span>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 absolute top-[34%] right-6 bg-[#1C1917]/85 backdrop-blur-sm text-white border border-white/25 px-3 py-2 max-w-[230px]">
                    <Languages className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                    <div className="text-xs leading-snug">
                      <span className="text-stone-300 block">Terrasse détectée</span>
                      <span className="font-medium">Café du Soleil · Ouvert</span>
                    </div>
                  </div>
                </div>
              )}

              {/* RM Spatial Anchored Interactive Object */}
              {mode === 'rm' && (
                <div
                  className="absolute inset-0 transition-opacity duration-200"
                  style={{ opacity: Math.max(0.3, virtualOpacity / 100 + 0.25) }}
                >
                  <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none bg-gradient-to-t from-[#1C1917]/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 bg-[#1C1917]/85 backdrop-blur-sm text-white border border-white/25 px-3 py-1.5 text-xs flex items-center gap-2">
                    <Box className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                    <span>
                      Objet 3D ancré sur le sol réel · Cliquez sur la borne pour la déplacer
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setMixedObjectPos((prev) =>
                        prev === 'center' ? 'terrace' : 'center'
                      )
                    }
                    className={`absolute bottom-10 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD] ${
                      mixedObjectPos === 'center' ? 'left-[42%]' : 'left-[63%]'
                    } -translate-x-1/2`}
                    title="Cliquer pour déplacer l'objet spatial sur le pavé"
                  >
                    <div className="w-40 h-5 mx-auto rounded-full bg-black/55 blur-md translate-y-2" />
                    <div className="relative bg-[#1C1917]/92 backdrop-blur-md border border-[#93C5FD]/70 text-white p-3.5 w-48 shadow-xl text-left">
                      <p className="font-mono text-[11px] text-[#BFDBFE] tabular-nums">
                        Ancrage sol · 2,4 m
                      </p>
                      <p className="text-xs font-semibold mt-0.5">
                        Borne architecturale 3D
                      </p>
                      <p className="text-[11px] text-stone-300 mt-1">
                        {mixedObjectPos === 'center'
                          ? 'Posée au centre · Cliquer pour déplacer à droite'
                          : 'Posée près de la terrasse · Cliquer pour recentrer'}
                      </p>
                    </div>
                  </button>
                </div>
              )}

              <div className="absolute bottom-3 left-3 bg-[#1C1917]/80 text-stone-200 text-xs px-2.5 py-1 font-mono tabular-nums pointer-events-none">
                {spec.realWorldRatio}
              </div>
            </div>

            <p className="font-serif italic text-xs text-[#57534E] mt-2">
              Fig. 2 — Simulation interactive de perception optique selon le mode choisi
              ({spec.title}).
            </p>
          </div>

          {/* Editorial Control & Definition Note */}
          <div className="lg:col-span-4 bg-[#FBF9F5] border border-[#D6CEBE] p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#D6CEBE]">
                <div className="flex items-center gap-2 text-[#1E3A8A]">
                  {mode === 'ra' && <Eye className="w-4 h-4" aria-hidden="true" />}
                  {mode === 'rv' && <Layers className="w-4 h-4" aria-hidden="true" />}
                  {mode === 'rm' && <Box className="w-4 h-4" aria-hidden="true" />}
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {spec.immersionLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-[#57534E] hover:text-[#1C1917] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Réinitialiser
                </button>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-4">
                {spec.title}
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed mt-2">
                {spec.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#D6CEBE] space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#292524] mb-2">
                    <label htmlFor="opacity-slider">Intensité de la couche virtuelle</label>
                    <span className="font-mono tabular-nums text-[#1C1917] font-semibold">
                      {virtualOpacity} %
                    </span>
                  </div>
                  <input
                    id="opacity-slider"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={virtualOpacity}
                    onChange={(e) => setVirtualOpacity(Number(e.target.value))}
                    className="w-full optical-slider"
                  />
                </div>

                {mode === 'ra' && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-medium text-[#292524]">
                      Repères visuels dans le verre
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowHudGuides((v) => !v)}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        showHudGuides
                          ? 'bg-[#1E3A8A] text-[#FBF9F5] border-[#1E3A8A]'
                          : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:bg-[#EBE6DF]'
                      }`}
                    >
                      {showHudGuides ? 'HUD actif' : 'Verre nu'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#D6CEBE] space-y-3 text-xs">
              <div>
                <p className="font-semibold text-[#1C1917] uppercase tracking-wider">
                  Matériel typique
                </p>
                <p className="text-[#44403C] mt-0.5">{spec.hardware}</p>
              </div>
              <div>
                <p className="font-semibold text-[#1C1917] uppercase tracking-wider">
                  Principe clé
                </p>
                <p className="text-[#44403C] mt-0.5">{spec.keyMechanism}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newspaper Comparative Table */}
        <div className="mt-10 bg-[#FBF9F5] border border-[#D6CEBE] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D6CEBE] bg-[#EBE6DF]/60 text-xs uppercase tracking-wider font-semibold text-[#292524]">
                  <th className="py-3.5 px-5">Technologie</th>
                  <th className="py-3.5 px-5">Ce que voit le lecteur</th>
                  <th className="py-3.5 px-5">Matériel type</th>
                  <th className="py-3.5 px-5">Cas d’usage concret</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6CEBE] text-sm">
                {(['ra', 'rv', 'rm'] as RealityMode[]).map((key) => {
                  const row = REALITY_SPECS[key];
                  const isSelected = mode === key;
                  return (
                    <tr
                      key={key}
                      onClick={() => handleModeChange(key)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#1E3A8A]/8' : 'hover:bg-[#F7F4EE]'
                      }`}
                    >
                      <td className="py-4 px-5 font-serif font-semibold text-[#1C1917] whitespace-nowrap">
                        {row.title}
                      </td>
                      <td className="py-4 px-5 text-[#44403C]">{row.immersionLabel}</td>
                      <td className="py-4 px-5 text-[#44403C]">{row.hardware}</td>
                      <td className="py-4 px-5 text-[#44403C]">{row.examples}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
