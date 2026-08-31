import React, { useState, useEffect, useRef } from 'react';
import { X, Camera, Smartphone, ShieldCheck, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import jsQR from 'jsqr';
import { QRDesignSettings } from '../types/qr';
import { renderFramedQRCanvas } from '../lib/qr/generate';

interface Props {
  isOpen: boolean;
  encodedData: string;
  design: QRDesignSettings;
  onClose: () => void;
}

export const TestQRModal: React.FC<Props> = ({ isOpen, encodedData, design, onClose }) => {
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Render high-res preview image
  useEffect(() => {
    if (!isOpen) return;
    let isMounted = true;
    (async () => {
      try {
        const canvas = await renderFramedQRCanvas(encodedData, design, 800);
        if (isMounted) {
          setPreviewDataUrl(canvas.toDataURL('image/png'));
        }
      } catch (e) {
        console.error('Failed to render test QR preview:', e);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [isOpen, encodedData, design]);

  // Clean up camera stream
  const stopCamera = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setScannedResult(null);
    }
  }, [isOpen]);

  // Start webcam scanning
  const startCamera = async () => {
    setCameraError(null);
    setScannedResult(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported in this browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } },
      });

      streamRef.current = stream;
      setCameraActive(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.play();
        requestAnimationFrame(tickScan);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not access camera';
      setCameraError(msg);
      setCameraActive(false);
    }
  };

  const tickScan = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth',
        });

        if (code && code.data) {
          setScannedResult(code.data);
          stopCamera();
          return;
        }
      }
    }

    animationFrameRef.current = requestAnimationFrame(tickScan);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150 max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Test QR Code Scanability
              </h3>
              <p className="text-xs text-slate-500">
                Verify real scan performance on your screen
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Main Visual QR Display */}
          {!cameraActive ? (
            <div className="flex flex-col items-center">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-inner flex items-center justify-center">
                {previewDataUrl ? (
                  <img
                    src={previewDataUrl}
                    alt="Test QR Code"
                    className="w-56 h-auto rounded-xl object-contain shadow-md"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-56 h-56 flex items-center justify-center text-xs text-slate-400">
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  </div>
                )}
              </div>

              {/* Instructions */}
              <div className="mt-4 p-3 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 text-xs text-slate-700 dark:text-slate-300 w-full flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-indigo-950 dark:text-indigo-200">
                    How to test with your mobile phone:
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    Open your iPhone or Android camera app, point it at the screen from ~1 foot away. A yellow or white link bubble should appear instantly.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Live Camera Scanner */
            <div className="flex flex-col items-center">
              <div className="relative w-full max-w-xs h-64 rounded-2xl overflow-hidden bg-black border-2 border-indigo-500 shadow-lg flex items-center justify-center">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  playsInline
                />
                {/* Target overlay guide */}
                <div className="absolute inset-8 border-2 border-dashed border-white/80 rounded-xl pointer-events-none animate-pulse" />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Align camera towards any QR code to scan.
              </p>
            </div>
          )}

          {/* Scanned Result Banner */}
          {scannedResult && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>QR Code Decoded Successfully!</span>
              </div>
              <div className="text-xs font-mono-code bg-white dark:bg-slate-900 p-2 rounded-lg border border-emerald-200/60 dark:border-emerald-800 break-all text-slate-800 dark:text-slate-200">
                {scannedResult}
              </div>
            </div>
          )}

          {cameraError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{cameraError}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          {!cameraActive ? (
            <button
              type="button"
              id="btn-start-camera-scan"
              onClick={startCamera}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Camera className="w-3.5 h-3.5 text-indigo-500" />
              Scan with WebCam / Camera
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
            >
              Stop Camera
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
