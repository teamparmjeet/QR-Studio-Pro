import React from 'react';
import { CheckCircle2, AlertTriangle, AlertOctagon, Info, ShieldCheck } from 'lucide-react';
import { ScanabilityReport } from '../types/qr';

interface Props {
  report: ScanabilityReport;
  decoderVerified: boolean | null;
  onOpenTestScan: () => void;
}

export const ScanabilityIndicator: React.FC<Props> = ({
  report,
  decoderVerified,
  onOpenTestScan,
}) => {
  const getBadge = () => {
    switch (report.score) {
      case 'excellent':
        return {
          label: 'Excellent Scanability',
          icon: CheckCircle2,
          colorClass: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900/50',
          barColor: 'bg-emerald-500',
        };
      case 'good':
        return {
          label: 'Good Scanability',
          icon: CheckCircle2,
          colorClass: 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-900/50',
          barColor: 'bg-sky-500',
        };
      case 'warning':
        return {
          label: 'Scanability Warning',
          icon: AlertTriangle,
          colorClass: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-900/50',
          barColor: 'bg-amber-500',
        };
      case 'risky':
      default:
        return {
          label: 'Risky Design',
          icon: AlertOctagon,
          colorClass: 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-900/50',
          barColor: 'bg-rose-500',
        };
    }
  };

  const badge = getBadge();
  const Icon = badge.icon;

  return (
    <div className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3" id="scanability-indicator">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-xl border ${badge.colorClass}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <span>{badge.label}</span>
              <span className="text-[10px] font-mono-code text-slate-500">
                ({report.percentage}%)
              </span>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">
              Contrast {report.contrastRatio}:1 • Quiet Zone • ECC Safety
            </div>
          </div>
        </div>

        {/* Real Matrix Decoder Badge */}
        {decoderVerified === true ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            Decoded & Verified
          </span>
        ) : decoderVerified === false ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            <AlertTriangle className="w-3 h-3 text-amber-600" />
            Check with Phone
          </span>
        ) : (
          <span className="text-[10px] text-slate-400">Checking...</span>
        )}
      </div>

      {/* Health Meter Bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${badge.barColor}`}
          style={{ width: `${report.percentage}%` }}
        />
      </div>

      {/* Warnings List */}
      {report.warnings.length > 0 ? (
        <div className="space-y-1 pt-1">
          {report.warnings.slice(0, 2).map((warn, i) => (
            <p key={i} className="text-[11px] text-amber-700 dark:text-amber-400 flex items-start gap-1 leading-snug">
              <span className="shrink-0">•</span>
              <span>{warn}</span>
            </p>
          ))}
        </div>
      ) : (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <Info className="w-3 h-3 text-slate-400" /> High-contrast colors and quiet zone pass ISO scan standards.
        </p>
      )}

      {/* Test Scan Modal Trigger */}
      <button
        type="button"
        id="btn-open-test-scan"
        onClick={onOpenTestScan}
        className="w-full py-1.5 px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
        Test Scan with Camera or Phone
      </button>
    </div>
  );
};
