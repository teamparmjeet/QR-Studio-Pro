import React from 'react';
import { Sparkles, Palette, AlertTriangle } from 'lucide-react';
import { COLOR_PALETTES } from '../../constants/limits';
import { QRDesignSettings } from '../../types/qr';

interface Props {
  design: QRDesignSettings;
  onChange: (updates: Partial<QRDesignSettings>) => void;
}

export const ColorSettings: React.FC<Props> = ({ design, onChange }) => {
  const colors = design.colors;

  const handleFgChange = (color: string) => {
    onChange({
      colors: {
        ...colors,
        foreground: color,
        gradient: { ...colors.gradient, color1: color },
      },
      cornersSquare: { ...design.cornersSquare, color },
      cornersDot: { ...design.cornersDot, color },
    });
  };

  const handleBgChange = (color: string) => {
    onChange({
      colors: {
        ...colors,
        background: color,
        isTransparent: false,
      },
    });
  };

  const handlePaletteSelect = (fg: string, bg: string) => {
    onChange({
      colors: {
        ...colors,
        foreground: fg,
        background: bg,
        isTransparent: false,
        gradient: { ...colors.gradient, color1: fg, color2: fg },
      },
      cornersSquare: { ...design.cornersSquare, color: fg },
      cornersDot: { ...design.cornersDot, color: fg },
    });
  };

  const toggleGradient = (enabled: boolean) => {
    onChange({
      colors: {
        ...colors,
        gradient: {
          ...colors.gradient,
          enabled,
          color1: colors.foreground,
          color2: colors.gradient.color2 || '#3b82f6',
        },
      },
    });
  };

  return (
    <div className="space-y-4" id="color-settings-panel">
      {/* Palette Presets */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Color Themes
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {COLOR_PALETTES.map((pal) => (
            <button
              key={pal.name}
              type="button"
              id={`palette-btn-${pal.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => handlePaletteSelect(pal.fg, pal.bg)}
              title={pal.name}
              className="group relative flex flex-col items-center p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 transition-all text-left"
            >
              <div className="w-full h-6 rounded-lg flex overflow-hidden border border-slate-200/60 dark:border-slate-700/60">
                <div className="w-1/2 h-full" style={{ backgroundColor: pal.fg }} />
                <div className="w-1/2 h-full" style={{ backgroundColor: pal.bg }} />
              </div>
              <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400 mt-1 truncate w-full text-center">
                {pal.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Solid Foreground & Background */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div>
          <label htmlFor="color-fg-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Foreground Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              id="color-fg-picker"
              value={colors.foreground.startsWith('#') ? colors.foreground : '#0f172a'}
              onChange={(e) => handleFgChange(e.target.value)}
              className="w-8 h-8 rounded-lg cursor-pointer border border-slate-300 dark:border-slate-700 bg-transparent"
            />
            <input
              type="text"
              id="color-fg-input"
              value={colors.foreground}
              onChange={(e) => handleFgChange(e.target.value)}
              placeholder="#000000"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-2.5 text-xs text-slate-900 dark:text-slate-100 font-mono-code focus:border-indigo-500 focus:outline-hidden uppercase"
            />
          </div>
        </div>

        <div>
          <label htmlFor="color-bg-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Background Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              id="color-bg-picker"
              disabled={colors.isTransparent}
              value={colors.background.startsWith('#') ? colors.background : '#ffffff'}
              onChange={(e) => handleBgChange(e.target.value)}
              className="w-8 h-8 rounded-lg cursor-pointer border border-slate-300 dark:border-slate-700 bg-transparent disabled:opacity-40"
            />
            <input
              type="text"
              id="color-bg-input"
              disabled={colors.isTransparent}
              value={colors.isTransparent ? 'Transparent' : colors.background}
              onChange={(e) => handleBgChange(e.target.value)}
              placeholder="#ffffff"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-2.5 text-xs text-slate-900 dark:text-slate-100 font-mono-code focus:border-indigo-500 focus:outline-hidden uppercase disabled:opacity-50"
            />
          </div>
        </div>
      </div>

      {/* Transparent Background Toggle */}
      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <label htmlFor="toggle-transparent-bg" className="flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-indigo-500" />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Transparent Background (PNG / SVG)
            </span>
          </div>
          <input
            type="checkbox"
            id="toggle-transparent-bg"
            checked={colors.isTransparent}
            onChange={(e) =>
              onChange({
                colors: { ...colors, isTransparent: e.target.checked },
              })
            }
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
          />
        </label>
        {colors.isTransparent && (
          <div className="mt-2 text-[11px] text-amber-700 dark:text-amber-400 flex items-start gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>Use sufficient contrast when placing transparent QR codes over colored surfaces.</span>
          </div>
        )}
      </div>

      {/* Gradient System */}
      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Enable Gradient Styling
            </span>
          </div>
          <input
            type="checkbox"
            id="toggle-gradient"
            checked={colors.gradient.enabled}
            onChange={(e) => toggleGradient(e.target.checked)}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
          />
        </div>

        {colors.gradient.enabled && (
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            {/* Gradient Type */}
            <div className="grid grid-cols-2 gap-2">
              {(['linear', 'radial'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  id={`gradient-type-${t}`}
                  onClick={() =>
                    onChange({
                      colors: {
                        ...colors,
                        gradient: { ...colors.gradient, type: t },
                      },
                    })
                  }
                  className={`py-1.5 px-3 rounded-lg text-xs font-medium capitalize border transition-all ${
                    colors.gradient.type === t
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t} Gradient
                </button>
              ))}
            </div>

            {/* Gradient Colors */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Start Color
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={colors.gradient.color1}
                    onChange={(e) =>
                      onChange({
                        colors: {
                          ...colors,
                          gradient: { ...colors.gradient, color1: e.target.value },
                        },
                      })
                    }
                    className="w-7 h-7 rounded cursor-pointer border border-slate-300"
                  />
                  <input
                    type="text"
                    value={colors.gradient.color1}
                    onChange={(e) =>
                      onChange({
                        colors: {
                          ...colors,
                          gradient: { ...colors.gradient, color1: e.target.value },
                        },
                      })
                    }
                    className="w-full text-xs font-mono-code p-1 border border-slate-200 dark:border-slate-800 rounded bg-white dark:bg-slate-900 uppercase"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  End Color
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={colors.gradient.color2}
                    onChange={(e) =>
                      onChange({
                        colors: {
                          ...colors,
                          gradient: { ...colors.gradient, color2: e.target.value },
                        },
                      })
                    }
                    className="w-7 h-7 rounded cursor-pointer border border-slate-300"
                  />
                  <input
                    type="text"
                    value={colors.gradient.color2}
                    onChange={(e) =>
                      onChange({
                        colors: {
                          ...colors,
                          gradient: { ...colors.gradient, color2: e.target.value },
                        },
                      })
                    }
                    className="w-full text-xs font-mono-code p-1 border border-slate-200 dark:border-slate-800 rounded bg-white dark:bg-slate-900 uppercase"
                  />
                </div>
              </div>
            </div>

            {/* Rotation Slider */}
            {colors.gradient.type === 'linear' && (
              <div>
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
                  <span>Gradient Angle</span>
                  <span className="font-mono-code">{colors.gradient.rotation}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={15}
                  value={colors.gradient.rotation}
                  onChange={(e) =>
                    onChange({
                      colors: {
                        ...colors,
                        gradient: {
                          ...colors.gradient,
                          rotation: Number(e.target.value),
                        },
                      },
                    })
                  }
                  className="w-full accent-indigo-600"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
