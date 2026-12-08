import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, RotateCcw, QrCode, ExternalLink } from 'lucide-react';

interface ScannableQrImageProps {
  value: string;
  size?: number;
  className?: string;
}

/**
 * Generates an ISO-compliant scannable QR code using QRCode.toDataURL
 * so row/column orientation and quiet zones are guaranteed accurate.
 */
export function ScannableQrImage({
  value,
  size = 180,
  className = '',
}: ScannableQrImageProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const target = value.trim() || 'https://ais-pre-s7bo734xntdyhlop57l2u6-466650555074.europe-west3.run.app';

    QRCode.toDataURL(target, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: Math.max(size * 2, 400),
      color: {
        dark: '#1C1917',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) {
          setDataUrl(url);
          setError(false);
        }
      })
      .catch(() => {
        if (active) {
          setError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [value, size]);

  if (error || !dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center bg-white text-[#57534E] text-xs text-center p-2 ${className}`}
      >
        Génération du QR...
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      width={size}
      height={size}
      alt={`Code QR scannable ouvrant ${value}`}
      referrerPolicy="no-referrer"
      style={{ imageRendering: 'pixelated' }}
      className={className}
    />
  );
}

interface QrPressSidebarCardProps {
  siteUrl: string;
}

export function QrPressSidebarCard({ siteUrl }: QrPressSidebarCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in sandboxed context
    }
  };

  return (
    <aside className="bg-[#F7F4EE] border border-[#D6CEBE] p-5">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1C1917]">
          Retrouver ce journal
        </span>
        <QrCode className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
      </div>

      <div className="mt-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4">
        <div className="p-2 bg-white border border-[#D6CEBE] shrink-0">
          <ScannableQrImage value={siteUrl} size={124} />
        </div>
        <div className="text-xs text-[#292524] leading-relaxed min-w-0">
          <p className="font-serif font-semibold text-sm text-[#1C1917]">
            Lien direct mobile
          </p>
          <p className="mt-1 text-[#57534E]">
            Scannez ce code avec votre téléphone pour ouvrir l’édition partagée du journal.
          </p>
          <p className="mt-1.5 font-mono text-[10px] text-[#57534E] truncate" title={siteUrl}>
            {siteUrl}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1C1917] text-[#FBF9F5] text-[11px] font-medium hover:bg-[#292524] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" aria-hidden="true" />
                  Lien copié
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  Copier le lien
                </>
              )}
            </button>
            <a
              href="#qr-edition"
              className="text-[11px] font-medium text-[#1E3A8A] underline underline-offset-4 hover:text-[#172554] whitespace-nowrap shrink-0"
            >
              Modifier / Télécharger
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

interface QrEditionSectionProps {
  sharedUrl: string;
  currentBrowserUrl: string;
  siteUrl: string;
  onSiteUrlChange: (nextUrl: string) => void;
}

export function QrEditionSection({
  sharedUrl,
  currentBrowserUrl,
  siteUrl,
  onSiteUrlChange,
}: QrEditionSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleDownloadPng = async () => {
    try {
      const dataUrl = await QRCode.toDataURL(siteUrl.trim() || sharedUrl, {
        errorCorrectionLevel: 'M',
        width: 900,
        margin: 2,
        color: {
          dark: '#1C1917',
          light: '#FFFFFF',
        },
      });
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'qr-le-courrier-numerique.png';
      link.click();
    } catch {
      // Ignore download failure
    }
  };

  const handleDownloadSvg = async () => {
    try {
      const svgString = await QRCode.toString(siteUrl.trim() || sharedUrl, {
        type: 'svg',
        errorCorrectionLevel: 'M',
        margin: 2,
        color: {
          dark: '#1C1917',
          light: '#FFFFFF',
        },
      });
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'qr-le-courrier-numerique.svg';
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      // Ignore download failure
    }
  };

  return (
    <section
      id="qr-edition"
      className="py-16 md:py-20 border-t border-[#D6CEBE] bg-[#F7F4EE]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FBF9F5] border border-[#D6CEBE] p-6 md:p-10">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#57534E] font-medium">
                Édition imprimée & partage · Code QR officiel
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] mt-2 text-balance">
                Retrouver ce journal d’un simple scan
              </h2>
              <p className="text-sm md:text-base text-[#44403C] leading-relaxed mt-3 max-w-2xl">
                Par défaut, le QR code encode l’adresse publique partagée de l’application
                (afin qu’un smartphone puisse l’ouvrir directement sans blocage de session
                développeur). Vous pouvez aussi saisir votre propre nom de domaine ci-dessous.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="qr-url-input"
                  className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]"
                >
                  Adresse encodée dans le QR code
                </label>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onSiteUrlChange(sharedUrl)}
                    className={`cursor-pointer hover:underline ${
                      siteUrl === sharedUrl
                        ? 'font-semibold text-[#1E3A8A]'
                        : 'text-[#57534E]'
                    }`}
                  >
                    Lien public partagé
                  </button>
                  {currentBrowserUrl && currentBrowserUrl !== sharedUrl && (
                    <button
                      type="button"
                      onClick={() => onSiteUrlChange(currentBrowserUrl)}
                      className={`inline-flex items-center gap-1 cursor-pointer hover:underline ${
                        siteUrl === currentBrowserUrl
                          ? 'font-semibold text-[#1E3A8A]'
                          : 'text-[#57534E]'
                      }`}
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      URL de l’onglet actuel
                    </button>
                  )}
                </div>
              </div>
              <input
                id="qr-url-input"
                type="url"
                value={siteUrl}
                onChange={(e) => onSiteUrlChange(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 bg-white border border-[#D6CEBE] text-sm font-mono text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E3A8A] text-[#FBF9F5] text-xs font-semibold hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Télécharger PNG (papier)
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D6CEBE] text-[#1C1917] text-xs font-semibold hover:bg-[#EBE6DF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Télécharger SVG (vectoriel)
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D6CEBE] text-[#1C1917] text-xs font-semibold hover:bg-[#EBE6DF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                    Lien copié
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copier le lien
                  </>
                )}
              </button>
              <a
                href={siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
              >
                Tester le lien
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-[#D6CEBE] pt-6 lg:pt-0 lg:pl-8">
            <div className="p-4 bg-white border border-[#D6CEBE]">
              <ScannableQrImage value={siteUrl} size={220} />
            </div>
            <p className="font-serif italic text-xs text-[#57534E] text-center mt-3 max-w-xs break-all">
              Fig. 7 — Code QR scannable vers : {siteUrl || sharedUrl}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
