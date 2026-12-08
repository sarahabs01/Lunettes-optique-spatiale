import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_DEVICES, type EcosystemDevice } from '../data/presentationData';
import { ResilientImage } from './ResilientImage';

type FilterType = 'all' | 'consumer' | 'spatial' | 'professional';

export function EcosystemShowcase() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedId, setSelectedId] = useState<string>(ECOSYSTEM_DEVICES[0].id);

  const visibleDevices =
    filter === 'all'
      ? ECOSYSTEM_DEVICES
      : ECOSYSTEM_DEVICES.filter((d) => d.category === filter);

  const activeDevice: EcosystemDevice =
    visibleDevices.find((d) => d.id === selectedId) || visibleDevices[0];

  const handleFilterChange = (next: FilterType) => {
    setFilter(next);
    const matches =
      next === 'all'
        ? ECOSYSTEM_DEVICES
        : ECOSYSTEM_DEVICES.filter((d) => d.category === next);
    if (matches.length > 0 && !matches.some((m) => m.id === selectedId)) {
      setSelectedId(matches[0].id);
    }
  };

  return (
    <section
      id="ecosysteme"
      className="py-14 md:py-20 border-t border-[#D6CEBE] bg-[#FBF9F5]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D6CEBE] mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium mb-2">
              Rubrique II · Ce qui existe déjà & à quoi ça sert
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
              Banc d’essai : lunettes grand public, spatial, chirurgie et aviation
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE] self-start md:self-auto overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filtrer les appareils"
          >
            {[
              { id: 'all', label: 'Tous (4)' },
              { id: 'consumer', label: 'Grand public' },
              { id: 'spatial', label: 'Spatial / RM' },
              { id: 'professional', label: 'Chirurgie & Aviation' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id as FilterType)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-[#FBF9F5]'
                      : 'text-[#44403C] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Device Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleDevices.map((device, index) => {
            const isSelected = activeDevice.id === device.id;
            return (
              <button
                key={device.id}
                type="button"
                onClick={() => setSelectedId(device.id)}
                className={`text-left border transition-colors overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  isSelected
                    ? 'border-[#1E3A8A] bg-[#F7F4EE]'
                    : 'border-[#D6CEBE] bg-[#FBF9F5] hover:bg-[#F7F4EE]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF] border-b border-[#D6CEBE]">
                  <ResilientImage
                    src={device.image}
                    alt={device.name}
                    fallbackTitle={device.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#57534E] font-medium">
                      Fig. {index + 3} · {device.categoryLabel}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-[#1C1917] mt-1.5 leading-snug">
                      {device.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#1E3A8A] mt-2">
                      À quoi ça sert :
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed mt-1">
                      {device.purpose}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D6CEBE] flex items-center justify-between text-[11px]">
                    <span className="font-mono tabular-nums text-[#292524] truncate pr-2">
                      {device.price}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] shrink-0">
                      Détails
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Device Technical & Purpose Inspection Panel */}
        <div className="mt-8 bg-[#F7F4EE] border border-[#D6CEBE] p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium">
                Cahier technique · {activeDevice.categoryLabel}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                {activeDevice.name}
              </h3>

              <div className="mt-4 pt-4 border-t border-[#D6CEBE]">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#1E3A8A]">
                  À quoi sert ce casque concrètement ?
                </p>
                <p className="text-sm text-[#1C1917] font-medium leading-relaxed mt-1">
                  {activeDevice.purpose}
                </p>
              </div>

              <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                {activeDevice.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#D6CEBE] text-xs">
                <div>
                  <dt className="text-[#57534E] uppercase tracking-wider">Prix indicatif</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#1C1917] mt-1">
                    {activeDevice.price}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#57534E] uppercase tracking-wider">Masse</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#1C1917] mt-1">
                    {activeDevice.weight}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[#57534E] uppercase tracking-wider">
                    Architecture optique
                  </dt>
                  <dd className="font-medium text-[#1C1917] mt-1">
                    {activeDevice.displayType}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 lg:border-l lg:border-[#D6CEBE] lg:pl-8">
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1917] mb-3">
                  Usages concrets sur le terrain
                </h4>
                <ul className="space-y-3 text-sm text-[#44403C]">
                  {activeDevice.capabilities.map((cap, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <span className="font-mono text-xs text-[#1E3A8A] mr-2 font-semibold">
                        0{idx + 1}.
                      </span>
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#9A3412] mb-3">
                    Limite constatée
                  </h4>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {activeDevice.limitation}
                  </p>
                </div>
                <p className="text-[11px] text-[#57534E] pt-3 border-t border-[#D6CEBE]">
                  Source vérifiée : {activeDevice.sourceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
