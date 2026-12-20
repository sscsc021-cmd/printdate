import type { FlashcardData, SizingSettings } from '../data/calendarData';
import { CardMotif, ScissorsIcon } from './CardMotif';

interface FlashcardItemProps {
  card: FlashcardData;
  sizing: SizingSettings;
  mode: 'print' | 'board';
  cardWidthMmOverride?: number;
  widthOverride?: string;
  heightOverride?: string;
  boardWidthPx?: number;
  boardPxPerMm?: number;
  showRulerOverlay?: boolean;
  stackDepth?: number;
  onFlipPrev?: () => void;
  onFlipNext?: () => void;
  flipKey?: number;
}

export function FlashcardItem({
  card,
  sizing,
  mode,
  cardWidthMmOverride,
  widthOverride,
  heightOverride,
  boardWidthPx,
  boardPxPerMm,
  showRulerOverlay = false,
  stackDepth = 2,
}: FlashcardItemProps) {
  const { palette } = card;
  const isInkSaver = sizing.theme === 'ink-saver';
  const isPlayful = sizing.theme === 'playful';

  const cardBg = isInkSaver ? '#FFFFFF' : isPlayful ? palette.bg : palette.softBg;
  const borderColor = palette.border;

  const actualWidthMm = cardWidthMmOverride ?? sizing.widthMm;

  // Smart symmetric ring-hole positions:
  // Narrow short cards (<52mm, e.g. ១, កើត, រោច) get 1 crisp centered hole;
  // wider cards get 2 symmetric holes safely inset from both edges.
  const useSingleHole = actualWidthMm < 52;
  const holePositionsPct = useSingleHole
    ? [50]
    : (() => {
        const minEdgePct = (11 / Math.max(actualWidthMm, 30)) * 100;
        const desiredSidePct = (100 - sizing.holeSpacingPercent) / 2;
        const clampedSidePct = Math.max(minEdgePct, Math.min(34, desiredSidePct));
        return [clampedSidePct, 100 - clampedSidePct];
      })();

  // Strictly UNIFORM font size in mm across ALL cards (never varies by text length or number/word type).
  const uniformPrintFontMm = sizing.fontSizeMm;
  const pxPerMm =
    boardPxPerMm ?? (boardWidthPx ? boardWidthPx / Math.max(1, actualWidthMm) : 1.72);
  const uniformBoardFontPx = Math.max(11, uniformPrintFontMm * pxPerMm);

  const fontSizeStyle =
    mode === 'board'
      ? `${uniformBoardFontPx.toFixed(1)}px`
      : `${uniformPrintFontMm.toFixed(2)}mm`;

  // Exact identical text slot coordinates so every card's baseline lines up dead-level on the row
  const textSlotTop = mode === 'board' ? '22px' : `${Math.max(9.5, sizing.holeOffsetMm + 4.5)}mm`;
  const textSlotBottom = sizing.showCornerMotif
    ? mode === 'board'
      ? '43px'
      : sizing.showSizeLabel
      ? '12.5mm'
      : '11mm'
    : mode === 'board'
    ? '10px'
    : '3.5mm';
  const textSlotSide = mode === 'board' ? '5px' : '2mm';
  const borderRadius = mode === 'board' ? '12px' : '4mm';

  return (
    <div
      className={`relative select-none ${mode === 'board' ? 'animate-card-flip' : ''}`}
      style={{
        width: widthOverride ?? `${actualWidthMm}mm`,
        height: heightOverride ?? `${sizing.heightMm}mm`,
        overflow: 'visible',
      }}
    >
      {/* Realistic stacked cards behind the active card on the chalkboard */}
      {mode === 'board' && stackDepth >= 2 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: 'translate(1.5px, 6px)',
            borderRadius,
            backgroundColor: '#f1f5f9',
            border: `2px solid ${borderColor}99`,
            boxShadow: '0 10px 18px -4px rgba(0, 0, 0, 0.45)',
            opacity: 0.9,
          }}
        />
      )}
      {mode === 'board' && stackDepth >= 1 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: 'translate(0.5px, 3px)',
            borderRadius,
            backgroundColor: '#f8fafc',
            border: `2px solid ${borderColor}cc`,
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
            opacity: 0.96,
          }}
        />
      )}

      {/* Main Front Card Body */}
      <div
        className="relative flex h-full w-full flex-col items-center justify-center text-center box-border"
        style={{
          backgroundColor: cardBg,
          color: palette.text,
          borderWidth: mode === 'board' ? '2.5px' : '0.55mm',
          borderStyle: mode === 'board' ? 'solid' : sizing.borderStyle,
          borderColor: mode === 'board' ? borderColor : isInkSaver ? palette.border : '#64748B',
          borderRadius,
          padding: 0,
          boxShadow:
            mode === 'board'
              ? '0 9px 16px -4px rgba(0, 0, 0, 0.36), 0 1px 0 rgba(255,255,255,0.8) inset, 0 -2px 0 rgba(0,0,0,0.06) inset'
              : 'none',
          overflow: 'visible',
        }}
      >
        {/* Subtle laminated plastic gloss reflection (board only — never muddies PDF) */}
        {mode === 'board' && (
          <div
            aria-hidden="true"
            className="laminated-sheen pointer-events-none absolute inset-0"
            style={{ borderRadius: '9.5px' }}
          />
        )}

        {/* Subtle playful inner frame on playful theme */}
        {isPlayful && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              margin: mode === 'board' ? '4px' : '1.4mm',
              borderRadius: mode === 'board' ? '8px' : '2.8mm',
              border: `${mode === 'board' ? '1.5px' : '0.35mm'} solid ${palette.border}`,
              opacity: 0.48,
            }}
          />
        )}

        {/* Tiny top color ribbon on ink-saver so cards stay identifiable & cute */}
        {isInkSaver && (
          <div
            className="pointer-events-none absolute left-0 right-0 top-0"
            style={{
              height: mode === 'board' ? '6px' : '2.4mm',
              backgroundColor: palette.bg,
              borderTopLeftRadius: borderRadius,
              borderTopRightRadius: borderRadius,
              borderBottom: `0.3mm solid ${palette.border}`,
            }}
          />
        )}

        {/* Single vibrant centered category icon badge at the bottom of every card */}
        {sizing.showCornerMotif && card.motif !== 'none' && (
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full"
            style={{
              bottom: mode === 'board' ? '5px' : sizing.showSizeLabel ? '3.8mm' : '2.5mm',
              padding: mode === 'board' ? '3px' : '0.6mm',
              backgroundColor: isInkSaver ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.88)',
              border: isInkSaver
                ? `0.25mm solid ${palette.border}66`
                : `${mode === 'board' ? '1.5px' : '0.28mm'} solid ${palette.border}80`,
              boxShadow:
                mode === 'board'
                  ? '0 2px 5px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255,255,255,0.95)'
                  : 'none',
            }}
          >
            <CardMotif
              type={card.motif}
              color={palette.accent}
              size={
                mode === 'board'
                  ? 26
                  : Math.max(18, Math.min(24, Math.round(sizing.heightMm * 0.34)))
              }
            />
          </div>
        )}

        {/* Scissors cut mark in top-left corner for print mode */}
        {mode === 'print' && sizing.showCutMarks && (
          <div
            className="pointer-events-none absolute flex items-center justify-center rounded-full bg-white"
            style={{
              top: '-2.2mm',
              left: '2.5mm',
              padding: '0.4mm',
            }}
          >
            <ScissorsIcon size={10} color="#64748B" />
          </div>
        )}

        {/* Uniform punch holes (print alignment guides OR realistic blackboard rings + eyelets) */}
        {(sizing.showHoleGuides || mode === 'board') && (
          <div
            className="pointer-events-none absolute left-0 right-0"
            style={{
              top: mode === 'board' ? '0' : `${sizing.holeOffsetMm}mm`,
            }}
          >
            {holePositionsPct.map((leftPct, idx) => (
              <div
                key={idx}
                className="absolute -translate-x-1/2"
                style={{
                  left: `${leftPct}%`,
                  top: mode === 'board' ? '0' : '0',
                }}
              >
                {mode === 'board' ? (
                  <div className="relative flex flex-col items-center">
                    {/* Grommet eyelet punched neatly inside the top edge of the card */}
                    <div
                      className="rounded-full flex items-center justify-center"
                      style={{
                        position: 'absolute',
                        top: '5px',
                        width: '13px',
                        height: '13px',
                        background:
                          'radial-gradient(circle at 35% 30%, #f8fafc 0%, #cbd5e1 45%, #64748b 100%)',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.35)',
                        zIndex: 2,
                      }}
                    >
                      <div
                        className="rounded-full"
                        style={{
                          width: '8px',
                          height: '8px',
                          background: 'radial-gradient(circle at 50% 60%, #154c3c 0%, #071e17 100%)',
                          boxShadow: 'inset 0 1.5px 2.5px rgba(0,0,0,0.85)',
                        }}
                      />
                    </div>

                    {/* 3D brushed-chrome binder ring looping cleanly OVER the top of the hanging rod and INTO the grommet center */}
                    <svg
                      width="16"
                      height="42"
                      viewBox="0 0 16 42"
                      fill="none"
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: '-27px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 25,
                        filter: 'drop-shadow(1px 2px 2px rgba(0,0,0,0.45))',
                      }}
                    >
                      <defs>
                        <linearGradient id={`ring-m-${card.id}-${idx}`} x1="2" y1="2" x2="14" y2="40" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#F8FAFC" />
                          <stop offset="26%" stopColor="#CBD5E1" />
                          <stop offset="56%" stopColor="#475569" />
                          <stop offset="82%" stopColor="#E2E8F0" />
                          <stop offset="100%" stopColor="#334155" />
                        </linearGradient>
                      </defs>
                      <rect
                        x="3.5"
                        y="2"
                        width="9"
                        height="37"
                        rx="4.5"
                        stroke={`url(#ring-m-${card.id}-${idx})`}
                        strokeWidth="3.2"
                      />
                      <path
                        d="M5.2 12V7.2C5.2 5.1 6.5 3.6 8 3.6"
                        stroke="#FFFFFF"
                        strokeWidth="1.05"
                        strokeLinecap="round"
                        strokeOpacity="0.88"
                      />
                    </svg>
                  </div>
                ) : (
                  /* Print hole-punch alignment guide with faint crosshair */
                  <div
                    className="relative flex items-center justify-center rounded-full"
                    style={{
                      width: '5.5mm',
                      height: '5.5mm',
                      marginTop: '-2.75mm',
                      border: '0.4mm solid #475569',
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        width: '3.2mm',
                        height: '0.25mm',
                        backgroundColor: '#94A3B8',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        width: '0.25mm',
                        height: '3.2mm',
                        backgroundColor: '#94A3B8',
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Main Card Text in Khmer Moul — pinned in identical band for dead-level row alignment */}
        <div
          className="pointer-events-none absolute flex items-center justify-center z-10"
          style={{
            top: textSlotTop,
            bottom: textSlotBottom,
            left: textSlotSide,
            right: textSlotSide,
          }}
        >
          <span
            className="font-moul tracking-normal text-center"
            style={{
              fontSize: fontSizeStyle,
              lineHeight: 1.5,
              whiteSpace: 'nowrap',
              display: 'block',
            }}
          >
            {card.text}
          </span>
        </div>

        {/* Optional uniform ruler size label overlay */}
        {showRulerOverlay && (
          <div
            className="pointer-events-none absolute -bottom-6 left-0 right-0 flex items-center justify-center font-mono text-[10px] text-amber-200 tabular-nums whitespace-nowrap z-20"
            aria-hidden="true"
          >
            <span className="rounded bg-black/45 px-1.5 py-0.5 leading-tight backdrop-blur-[2px]">
              {actualWidthMm}×{sizing.heightMm}mm
            </span>
          </div>
        )}

        {/* Quiet bottom ruler readout in print mode (tiny, inside border edge) */}
        {mode === 'print' && sizing.showSizeLabel && (
          <span
            className="pointer-events-none absolute font-mono tabular-nums"
            style={{
              bottom: '1.1mm',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '1.9mm',
              color: '#94A3B8',
              whiteSpace: 'nowrap',
            }}
          >
            {actualWidthMm}×{sizing.heightMm}mm
          </span>
        )}
      </div>
    </div>
  );
}
