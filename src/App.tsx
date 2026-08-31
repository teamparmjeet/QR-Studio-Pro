/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  QrCode,
  Sparkles,
  Building,
  Clock,
  Layers,
  Palette,
  Sliders,
  Image as ImageIcon,
  Frame as FrameIcon,
  Moon,
  Sun,
  FileArchive,
  Download,
  Share2,
} from 'lucide-react';
import { DEFAULT_DESIGN_SETTINGS } from './constants/limits';
import { formatQRContent } from './lib/qr/content';
import {
  getStoredBrandPresets,
  getStoredThemePreference,
  saveHistoryItem,
  setStoredThemePreference,
} from './lib/storage/localStorage';
import {
  BrandPreset,
  HistoryItem,
  QRContentData,
  QRContentType,
  QRDesignSettings,
} from './types/qr';

import { ContentTypeSelector } from './components/ContentTypeSelector';
import { ContentFormContainer } from './components/ContentFormContainer';
import { QRPreview } from './components/QRPreview';
import { PatternSettings } from './components/design/PatternSettings';
import { ColorSettings } from './components/design/ColorSettings';
import { LogoSettings } from './components/design/LogoSettings';
import { FrameSettings } from './components/design/FrameSettings';
import { AdvancedSettings } from './components/design/AdvancedSettings';
import { PresetSelector } from './components/design/PresetSelector';
import { BrandKitModal } from './components/BrandKitModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { BatchGeneratorModal } from './components/BatchGeneratorModal';

type DesignTab = 'presets' | 'pattern' | 'colors' | 'logo' | 'frame' | 'advanced';

export default function App() {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return getStoredThemePreference() === 'dark';
  });

  // Active Content Data (Defaults to URL)
  const [content, setContent] = useState<QRContentData>({
    type: 'url',
    data: { url: 'https://google.com' },
  });

  // Active Design Settings
  const [design, setDesign] = useState<QRDesignSettings>(DEFAULT_DESIGN_SETTINGS);

  // Active Design Sub-Tab
  const [activeDesignTab, setActiveDesignTab] = useState<DesignTab>('presets');

  // Modals & Drawers
  const [brandModalOpen, setBrandModalOpen] = useState(false);
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);
  const [batchModalOpen, setBatchModalOpen] = useState(false);

  // Sync Dark Mode class to document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      setStoredThemePreference('dark');
    } else {
      document.documentElement.classList.remove('dark');
      setStoredThemePreference('light');
    }
  }, [isDarkMode]);

  // Formatted QR raw encoded string
  const encodedPayload = useMemo(() => {
    return formatQRContent(content);
  }, [content]);

  // Handle Design updates
  const handleDesignUpdate = useCallback((updates: Partial<QRDesignSettings>) => {
    setDesign((prev) => ({ ...prev, ...updates }));
  }, []);

  // Handle Content Type switch
  const handleContentTypeChange = (newType: QRContentType) => {
    if (newType === content.type) return;

    let initialData: any = {};
    switch (newType) {
      case 'url':
        initialData = { url: 'https://' };
        break;
      case 'text':
        initialData = { text: 'Hello World' };
        break;
      case 'email':
        initialData = { email: '', subject: '', body: '' };
        break;
      case 'phone':
        initialData = { phone: '' };
        break;
      case 'sms':
        initialData = { phone: '', message: '' };
        break;
      case 'wifi':
        initialData = { ssid: '', password: '', encryption: 'WPA', hidden: false };
        break;
      case 'vcard':
        initialData = { firstName: '', lastName: '', phone: '', email: '', organization: '', title: '', url: '' };
        break;
      case 'location':
        initialData = { latitude: 37.7749, longitude: -122.4194, address: 'San Francisco, CA' };
        break;
      case 'event':
        initialData = { title: 'New Event', location: '', startDate: '', endDate: '', description: '', allDay: false };
        break;
      case 'whatsapp':
        initialData = { phone: '', message: '' };
        break;
      case 'upi':
        initialData = { payeeVpa: '', payeeName: '', amount: '', currency: 'INR', transactionNote: '' };
        break;
      case 'social':
        initialData = { platform: 'instagram', usernameOrUrl: '' };
        break;
      case 'app':
        initialData = { fallbackUrl: 'https://myapp.com', iosUrl: '', androidUrl: '' };
        break;
      case 'custom':
        initialData = { raw: 'custom:uri:data' };
        break;
    }

    setContent({ type: newType, data: initialData });
  };

  // Apply Brand Kit
  const handleApplyBrand = (brand: BrandPreset) => {
    handleDesignUpdate({
      colors: {
        ...design.colors,
        foreground: brand.primaryColor,
        background: brand.secondaryColor,
        isTransparent: false,
        gradient: {
          ...design.colors.gradient,
          enabled: false,
          color1: brand.primaryColor,
        },
      },
      cornersSquare: { ...design.cornersSquare, color: brand.primaryColor },
      cornersDot: { ...design.cornersDot, color: brand.primaryColor },
      logo: {
        ...design.logo,
        url: brand.logoUrl || design.logo.url,
      },
      frame: {
        ...design.frame,
        frameColor: brand.primaryColor,
        textColor: '#ffffff',
        text: brand.ctaText || design.frame.text,
      },
    });
  };

  // Restore item from history
  const handleRestoreHistoryItem = (item: HistoryItem) => {
    // If it's a URL or raw text, set appropriately
    if (item.contentType === 'url') {
      setContent({ type: 'url', data: { url: item.encodedData } });
    } else {
      setContent({ type: item.contentType, data: { text: item.encodedData } as any });
    }
    setDesign(item.design);
  };

  // Debounced auto-save to history
  useEffect(() => {
    if (!encodedPayload || encodedPayload === 'https://') return;
    const timer = setTimeout(() => {
      saveHistoryItem(content, design, encodedPayload);
    }, 1500);
    return () => clearTimeout(timer);
  }, [encodedPayload, content, design]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-150">
      {/* Top Application Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                  QR Studio Pro
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                  Vector & High-DPI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Professional QR Design & Batch Publishing Suite
              </p>
            </div>
          </div>

          {/* Header Action Tools */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="btn-open-brand-kit"
              onClick={() => setBrandModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-xs"
            >
              <Building className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden sm:inline">Brand Kits</span>
            </button>

            <button
              type="button"
              id="btn-open-batch-modal"
              onClick={() => setBatchModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-xs"
            >
              <FileArchive className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden sm:inline">Batch ZIP</span>
            </button>

            <button
              type="button"
              id="btn-open-history"
              onClick={() => setHistoryDrawerOpen(true)}
              title="Recent creations"
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <Clock className="w-4 h-4" />
            </button>

            <button
              type="button"
              id="btn-toggle-theme"
              onClick={() => setIsDarkMode(!isDarkMode)}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Creator & Customization Studio (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Content Type Picker */}
            <ContentTypeSelector
              activeType={content.type}
              onSelectType={handleContentTypeChange}
            />

            {/* Step 2: Content Form Inputs */}
            <ContentFormContainer
              content={content}
              onChange={setContent}
            />

            {/* Step 3: Design & Styling Studio */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4" id="design-customization-studio">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  3. Customize Design & Branding
                </label>
                <span className="text-[11px] font-mono-code text-slate-400">
                  High-DPI Matrix
                </span>
              </div>

              {/* Design Navigation Sub-Tabs */}
              <div className="flex gap-1 overflow-x-auto pb-1 border-b border-slate-100 dark:border-slate-800 text-xs">
                {[
                  { id: 'presets', label: 'Presets', icon: Sparkles },
                  { id: 'pattern', label: 'Patterns', icon: Sliders },
                  { id: 'colors', label: 'Colors', icon: Palette },
                  { id: 'logo', label: 'Logo', icon: ImageIcon },
                  { id: 'frame', label: 'Frames', icon: FrameIcon },
                  { id: 'advanced', label: 'Advanced', icon: Layers },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeDesignTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      id={`tab-design-${tab.id}`}
                      onClick={() => setActiveDesignTab(tab.id as DesignTab)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
                        isActive
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Panel */}
              <div className="pt-2">
                {activeDesignTab === 'presets' && (
                  <PresetSelector
                    currentDesign={design}
                    onApplyPreset={handleDesignUpdate}
                  />
                )}

                {activeDesignTab === 'pattern' && (
                  <PatternSettings
                    design={design}
                    onChange={handleDesignUpdate}
                  />
                )}

                {activeDesignTab === 'colors' && (
                  <ColorSettings
                    design={design}
                    onChange={handleDesignUpdate}
                  />
                )}

                {activeDesignTab === 'logo' && (
                  <LogoSettings
                    design={design}
                    onChange={handleDesignUpdate}
                  />
                )}

                {activeDesignTab === 'frame' && (
                  <FrameSettings
                    design={design}
                    onChange={handleDesignUpdate}
                  />
                )}

                {activeDesignTab === 'advanced' && (
                  <AdvancedSettings
                    design={design}
                    onChange={handleDesignUpdate}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Live High-DPI Preview & Actions (5 cols on lg) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <QRPreview
              encodedData={encodedPayload}
              design={design}
            />
          </div>
        </div>
      </main>

      {/* Global Modals & Drawers */}
      <BrandKitModal
        isOpen={brandModalOpen}
        onClose={() => setBrandModalOpen(false)}
        onApplyBrand={handleApplyBrand}
      />

      <HistoryDrawer
        isOpen={historyDrawerOpen}
        onClose={() => setHistoryDrawerOpen(false)}
        onRestoreItem={handleRestoreHistoryItem}
      />

      <BatchGeneratorModal
        isOpen={batchModalOpen}
        baseDesign={design}
        onClose={() => setBatchModalOpen(false)}
      />
    </div>
  );
}
