import React from 'react';
import { Type, Frame as FrameIcon } from 'lucide-react';
import { FrameFont, FrameStyle, FrameTextPosition, QRDesignSettings } from '../../types/qr';

interface Props {
  design: QRDesignSettings;
  onChange: (updates: Partial<QRDesignSettings>) => void;
}

const FRAME_STYLES: { id: FrameStyle; label: string; desc: string }[] = [
  { id: 'none', label: 'No Frame', desc: 'Raw QR code only' },
  { id: 'scan-me-bottom', label: 'Scan Me Pill', desc: 'Bottom pill banner' },
  { id: 'scan-me-top', label: 'Top Header', desc: 'Top pill banner' },
  { id: 'modern-card', label: 'Modern Card', desc: 'Card border with divider' },
  { id: 'rounded', label: 'Rounded Border', desc: 'Smooth curved frame' },
  { id: 'simple', label: 'Simple Square', desc: 'Classic crisp outline' },
  { id: 'coupon', label: 'Ticket / Coupon', desc: 'Dashed edges & ticket cutouts' },
  { id: 'badge', label: 'Shield Badge', desc: 'Filled top badge banner' },
  { id: 'branded', label: 'Double Border', desc: 'Nested luxury framing' },
  { id: 'polaroid', label: 'Polaroid Retro', desc: 'Thick vintage frame' },
  { id: 'minimal', label: 'Minimalist Line', desc: 'Clean baseline underline' },
];

const CTA_PRESETS = [
  'SCAN ME',
  'SCAN TO VISIT',
  'SCAN TO ORDER',
  'SCAN TO PAY',
  'SCAN FOR MENU',
  'SCAN FOR DETAILS',
  'CONNECT TO WI-FI',
  'SAVE CONTACT',
];

export const FrameSettings: React.FC<Props> = ({ design, onChange }) => {
  const frame = design.frame;

  const handleFrameStyleChange = (style: FrameStyle) => {
    onChange({
      frame: {
        ...frame,
        style,
        frameColor: frame.frameColor || design.colors.foreground,
        textColor: style === 'scan-me-bottom' || style === 'scan-me-top' || style === 'badge' ? '#ffffff' : design.colors.foreground,
      },
    });
  };

  return (
    <div className="space-y-4" id="frame-settings-panel">
      {/* Frame Style Selector */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Decorative Frame Style
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {FRAME_STYLES.map((f) => (
            <button
              key={f.id}
              type="button"
              id={`frame-style-btn-${f.id}`}
              onClick={() => handleFrameStyleChange(f.id)}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                frame.style === f.id
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="text-xs font-semibold">{f.label}</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                {f.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {frame.style !== 'none' && (
        <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          {/* Call to Action Text */}
          <div>
            <label htmlFor="frame-text-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
              Call To Action Text
            </label>
            <input
              type="text"
              id="frame-text-input"
              value={frame.text}
              onChange={(e) =>
                onChange({
                  frame: { ...frame, text: e.target.value },
                })
              }
              placeholder="SCAN ME"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-3 text-xs text-slate-900 dark:text-slate-100 uppercase font-semibold focus:border-indigo-500 focus:outline-hidden"
            />

            {/* Quick CTA Presets */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {CTA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChange({ frame: { ...frame, text: preset } })}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Subtext */}
          <div>
            <label htmlFor="frame-subtext-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              Secondary Subtitle / Note (Optional)
            </label>
            <input
              type="text"
              id="frame-subtext-input"
              value={frame.subtext || ''}
              onChange={(e) =>
                onChange({
                  frame: { ...frame, subtext: e.target.value },
                })
              }
              placeholder="Use standard phone camera"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-3 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          {/* Typography & Position */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                Font Family
              </label>
              <select
                id="frame-font-family"
                value={frame.font}
                onChange={(e) =>
                  onChange({
                    frame: { ...frame, font: e.target.value as FrameFont },
                  })
                }
                className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
              >
                <option value="sans">Modern Sans (Plus Jakarta)</option>
                <option value="display">Display Bold (Outfit)</option>
                <option value="serif">Luxury Serif (Playfair)</option>
                <option value="mono">Tech Mono (JetBrains)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                Text Position
              </label>
              <select
                id="frame-text-position"
                value={frame.textPosition}
                onChange={(e) =>
                  onChange({
                    frame: { ...frame, textPosition: e.target.value as FrameTextPosition },
                  })
                }
                className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
              >
                <option value="bottom">Bottom of QR</option>
                <option value="top">Top of QR</option>
                <option value="both">Both Top & Bottom</option>
              </select>
            </div>
          </div>

          {/* Frame Colors */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                Frame Accent Color
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={frame.frameColor}
                  onChange={(e) =>
                    onChange({
                      frame: { ...frame, frameColor: e.target.value },
                    })
                  }
                  className="w-7 h-7 rounded cursor-pointer border border-slate-300"
                />
                <input
                  type="text"
                  value={frame.frameColor}
                  onChange={(e) =>
                    onChange({
                      frame: { ...frame, frameColor: e.target.value },
                    })
                  }
                  className="w-full text-xs font-mono-code p-1 border border-slate-200 dark:border-slate-800 rounded bg-white dark:bg-slate-900 uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                Text Color
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={frame.textColor || '#0f172a'}
                  onChange={(e) =>
                    onChange({
                      frame: { ...frame, textColor: e.target.value },
                    })
                  }
                  className="w-7 h-7 rounded cursor-pointer border border-slate-300"
                />
                <input
                  type="text"
                  value={frame.textColor || '#0f172a'}
                  onChange={(e) =>
                    onChange({
                      frame: { ...frame, textColor: e.target.value },
                    })
                  }
                  className="w-full text-xs font-mono-code p-1 border border-slate-200 dark:border-slate-800 rounded bg-white dark:bg-slate-900 uppercase"
                />
              </div>
            </div>
          </div>

          {/* Border Thickness & Corner Roundness */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                <span>Thickness</span>
                <span className="font-mono-code">{frame.borderThickness}px</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={frame.borderThickness}
                onChange={(e) =>
                  onChange({
                    frame: { ...frame, borderThickness: Number(e.target.value) },
                  })
                }
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                <span>Corner Curve</span>
                <span className="font-mono-code">{frame.cornerRadius}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={32}
                step={2}
                value={frame.cornerRadius}
                onChange={(e) =>
                  onChange({
                    frame: { ...frame, cornerRadius: Number(e.target.value) },
                  })
                }
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
