import React from 'react';
import { Share2, Instagram, Facebook, Youtube, Linkedin, Twitter, MessageCircle, Github } from 'lucide-react';
import { SocialPayload, SocialPlatform } from '../../types/qr';

interface Props {
  data: SocialPayload;
  onChange: (data: SocialPayload) => void;
}

const PLATFORMS: { id: SocialPlatform; name: string; icon: React.ComponentType<{ className?: string }>; prefix: string; placeholder: string }[] = [
  { id: 'instagram', name: 'Instagram', icon: Instagram, prefix: 'instagram.com/', placeholder: 'username' },
  { id: 'facebook', name: 'Facebook', icon: Facebook, prefix: 'facebook.com/', placeholder: 'page_or_user' },
  { id: 'youtube', name: 'YouTube', icon: Youtube, prefix: 'youtube.com/@', placeholder: 'channel_handle' },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, prefix: 'linkedin.com/in/', placeholder: 'profile_id' },
  { id: 'x', name: 'X / Twitter', icon: Twitter, prefix: 'x.com/', placeholder: 'handle' },
  { id: 'tiktok', name: 'TikTok', icon: Share2, prefix: 'tiktok.com/@', placeholder: 'username' },
  { id: 'telegram', name: 'Telegram', icon: MessageCircle, prefix: 't.me/', placeholder: 'channel_or_user' },
  { id: 'github', name: 'GitHub', icon: Github, prefix: 'github.com/', placeholder: 'developer' },
  { id: 'custom', name: 'Custom URL', icon: Share2, prefix: '', placeholder: 'https://any-social-network.com/profile' },
];

export const SocialForm: React.FC<Props> = ({ data, onChange }) => {
  const current = PLATFORMS.find((p) => p.id === data.platform) || PLATFORMS[0];

  return (
    <div className="space-y-3.5" id="social-form-container">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
          Select Network
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {PLATFORMS.map((p) => {
            const Icon = p.icon;
            const isSelected = data.platform === p.id;
            return (
              <button
                key={p.id}
                type="button"
                id={`btn-social-platform-${p.id}`}
                onClick={() => onChange({ ...data, platform: p.id })}
                className={`flex items-center gap-1.5 p-2 rounded-xl border text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="social-handle" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          {current.id === 'custom' ? 'Full Profile URL' : `${current.name} Username / Handle`}
        </label>
        <div className="flex rounded-xl shadow-xs">
          {current.prefix && (
            <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-mono-code select-none">
              {current.prefix}
            </span>
          )}
          <input
            type="text"
            id="social-handle"
            value={data.usernameOrUrl}
            onChange={(e) => onChange({ ...data, usernameOrUrl: e.target.value })}
            placeholder={current.placeholder}
            className={`block w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:outline-hidden ${
              current.prefix ? 'rounded-r-xl' : 'rounded-xl'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
