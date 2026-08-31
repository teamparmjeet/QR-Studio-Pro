import React, { useState, useEffect } from 'react';
import { Sparkles, Star, Shuffle, Check } from 'lucide-react';
import { DESIGN_PRESETS } from '../../constants/presets';
import { getFavoritePresetIds, toggleFavoritePreset } from '../../lib/storage/localStorage';
import { DotType, CornerSquareType, CornerDotType, FrameStyle, QRDesignSettings } from '../../types/qr';

interface Props {
  currentDesign: QRDesignSettings;
  onApplyPreset: (presetDesign: Partial<QRDesignSettings>) => void;
}

export const PresetSelector: React.FC<Props> = ({ currentDesign, onApplyPreset }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    setFavorites(getFavoritePresetIds());
  }, []);

  const handleToggleFav = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updated = toggleFavoritePreset(id);
    setFavorites(updated);
  };

  const categories = ['all', 'favorites', 'Business', 'Food & Dining', 'Luxury', 'Payments', 'Social Media'];

  const filteredPresets = DESIGN_PRESETS.filter((p) => {
    if (selectedCategory === 'favorites') return favorites.includes(p.id);
    if (selectedCategory === 'all') return true;
    return p.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Randomize a valid, high-contrast readable design
  const handleRandomize = () => {
    const dotStyles: DotType[] = ['rounded', 'dots', 'classy', 'classy-rounded', 'square', 'extra-rounded'];
    const cornerSquareStyles: CornerSquareType[] = ['extra-rounded', 'square', 'dot'];
    const cornerDotStyles: CornerDotType[] = ['dot', 'square'];
    const frameStyles: FrameStyle[] = ['none', 'scan-me-bottom', 'modern-card', 'rounded', 'simple', 'coupon', 'badge', 'polaroid'];

    // High contrast curated color pairs
    const curatedPairs = [
      { fg: '#0f172a', bg: '#ffffff', grad: '#2563eb' },
      { fg: '#1e3a8a', bg: '#ffffff', grad: '#3b82f6' },
      { fg: '#064e3b', bg: '#f0fdf4', grad: '#059669' },
      { fg: '#831843', bg: '#fffdfa', grad: '#db2777' },
      { fg: '#451a03', bg: '#fffbeb', grad: '#9a3412' },
      { fg: '#4c1d95', bg: '#faf5ff', grad: '#7c3aed' },
      { fg: '#0f766e', bg: '#f0fdfa', grad: '#14b8a6' },
      { fg: '#854d0e', bg: '#1c1917', grad: '#eab308' },
      { fg: '#06b6d4', bg: '#090d16', grad: '#3b82f6' },
    ];

    const chosenDot = dotStyles[Math.floor(Math.random() * dotStyles.length)];
    const chosenCornerSquare = cornerSquareStyles[Math.floor(Math.random() * cornerSquareStyles.length)];
    const chosenCornerDot = cornerDotStyles[Math.floor(Math.random() * cornerDotStyles.length)];
    const chosenFrame = frameStyles[Math.floor(Math.random() * frameStyles.length)];
    const pair = curatedPairs[Math.floor(Math.random() * curatedPairs.length)];
    const useGradient = Math.random() > 0.4;

    onApplyPreset({
      dots: { type: chosenDot, color: pair.fg },
      cornersSquare: { type: chosenCornerSquare, color: pair.fg },
      cornersDot: { type: chosenCornerDot, color: pair.fg },
      colors: {
        foreground: pair.fg,
        background: pair.bg,
        isTransparent: false,
        gradient: {
          enabled: useGradient,
          type: 'linear',
          color1: pair.fg,
          color2: pair.grad,
          rotation: Math.floor(Math.random() * 8) * 45,
        },
      },
      frame: {
        ...currentDesign.frame,
        style: chosenFrame,
        frameColor: pair.fg,
        backgroundColor: pair.bg,
        textColor: chosenFrame === 'scan-me-bottom' || chosenFrame === 'badge' ? '#ffffff' : pair.fg,
      },
      margin: 4,
    });
  };

  return (
    <div className="space-y-3.5" id="preset-selector-panel">
      {/* Header with Randomize Button */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Designer Presets
        </div>
        <button
          type="button"
          id="btn-randomize-design"
          onClick={handleRandomize}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-all border border-indigo-200/60 dark:border-indigo-800 shadow-xs"
        >
          <Shuffle className="w-3.5 h-3.5" /> Randomize Design
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-2.5 py-1 rounded-lg capitalize whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
            }`}
          >
            {cat === 'all' ? 'All Presets' : cat}
          </button>
        ))}
      </div>

      {/* Presets Grid */}
      <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
        {filteredPresets.map((preset) => {
          const isFav = favorites.includes(preset.id);
          return (
            <div
              key={preset.id}
              onClick={() => onApplyPreset(preset.design)}
              className="group relative p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 cursor-pointer transition-all shadow-xs flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div
                    className="w-6 h-6 rounded-lg shadow-xs flex items-center justify-center text-white"
                    style={{ background: preset.previewGradient || '#0f172a' }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleToggleFav(e, preset.id)}
                    className="p-1 text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    <Star className={`w-3.5 h-3.5 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {preset.name}
                </div>
                <div className="text-[10px] text-slate-500 line-clamp-2 mt-0.5">
                  {preset.description}
                </div>
              </div>

              <div className="mt-2 text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                Apply Preset →
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
