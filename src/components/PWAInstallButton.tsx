import { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm px-2.5 sm:px-3.5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        title="ដំឡើងកម្មវិធីលើអេក្រង់ដើម"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">ដំឡើង</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm px-2.5 sm:px-3.5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          title="បង្កើត Shortcut លើ iPhone / iPad"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">ដំឡើង</span>
        </button>

        {showIOSGuide && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="បិទ"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3.5">
                <img
                  src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                  alt="Logo កាតថ្ងៃខែ"
                  className="h-14 w-14 rounded-2xl shadow-md border border-emerald-900/15 shrink-0"
                />
                <div>
                  <h3 id="ios-install-title" className="font-moul text-sm text-emerald-950">
                    បង្កើត Shortcut លើអេក្រង់
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">កាតកាលបរិច្ឆេទវិលជុំ</p>
                </div>
              </div>

              <ol className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                    ១
                  </span>
                  <span>
                    ចុចប៊ូតុង <strong className="inline-flex items-center gap-1"><Share className="inline h-3.5 w-3.5" /> Share</strong> នៅលើរបារ Safari។
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    ២
                  </span>
                  <span>
                    រំកិលចុះក្រោម រួចចុច <strong className="inline-flex items-center gap-1"><PlusSquare className="inline h-3.5 w-3.5" /> Add to Home Screen</strong>។
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-emerald-700 hover:bg-emerald-800 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
              >
                យល់ព្រម
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
