import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { LocationPayload } from '../../types/qr';

interface Props {
  data: LocationPayload;
  onChange: (data: LocationPayload) => void;
}

export const LocationForm: React.FC<Props> = ({ data, onChange }) => {
  const [gettingLocation, setGettingLocation] = React.useState(false);

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          ...data,
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6),
        });
        setGettingLocation(false);
      },
      () => {
        setGettingLocation(false);
      },
      { timeout: 8000 }
    );
  };

  const setPresetCity = (lat: string, lng: string) => {
    onChange({ ...data, latitude: lat, longitude: lng });
  };

  return (
    <div className="space-y-3.5" id="location-form-container">
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="loc-lat" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Latitude *
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
            </div>
            <input
              type="text"
              id="loc-lat"
              value={data.latitude}
              onChange={(e) => onChange({ ...data, latitude: e.target.value })}
              placeholder="37.7749"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden font-mono-code"
            />
          </div>
        </div>
        <div>
          <label htmlFor="loc-lng" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Longitude *
          </label>
          <input
            type="text"
            id="loc-lng"
            value={data.longitude}
            onChange={(e) => onChange({ ...data, longitude: e.target.value })}
            placeholder="-122.4194"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden font-mono-code"
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          id="btn-use-gps-location"
          onClick={handleGetCurrentLocation}
          disabled={gettingLocation}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
        >
          <Navigation className="w-3.5 h-3.5 text-indigo-500" />
          {gettingLocation ? 'Locating...' : 'Use My GPS'}
        </button>

        <div className="flex items-center gap-1 text-[11px] text-slate-500">
          <span>Presets:</span>
          <button
            type="button"
            onClick={() => setPresetCity('40.7128', '-74.0060')}
            className="text-indigo-600 hover:underline"
          >
            NYC
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => setPresetCity('51.5074', '-0.1278')}
            className="text-indigo-600 hover:underline"
          >
            LON
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => setPresetCity('35.6762', '139.6503')}
            className="text-indigo-600 hover:underline"
          >
            TYO
          </button>
        </div>
      </div>
    </div>
  );
};
