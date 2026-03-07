'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';

const USAGE_TYPES = ['Binicili', 'İticili', 'Manuel'];
const CAPACITIES = [50, 75, 110, 180, 200, 320];
const POWER_SOURCES = ['Akülü', 'Kablolu'];

interface BrandFiltersProps {
  className?: string;
}

export default function BrandFilters({ className = '' }: BrandFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [usageTypes, setUsageTypes] = useState<string[]>(
    searchParams.get('kullanim')?.split(',').filter(Boolean) || []
  );
  const [capacities, setCapacities] = useState<number[]>(
    searchParams.get('kapasite')?.split(',').filter(Boolean).map(Number).filter(Boolean) || []
  );
  const [powerSources, setPowerSources] = useState<string[]>(
    searchParams.get('guc')?.split(',').filter(Boolean) || []
  );

  const updateFilters = useCallback(() => {
    const params = new URLSearchParams();
    
    if (usageTypes.length) params.set('kullanim', usageTypes.join(','));
    if (capacities.length) params.set('kapasite', capacities.join(','));
    if (powerSources.length) params.set('guc', powerSources.join(','));

    const queryString = params.toString();
    const baseUrl = window.location.pathname;
    router.push(queryString ? `${baseUrl}?${queryString}` : baseUrl, { scroll: false });
  }, [router, usageTypes, capacities, powerSources]);

  const toggleMultiSelect = (
    value: string,
    current: string[],
    setter: (v: string[]) => void
  ) => {
    const newValues = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setter(newValues);
  };

  const handleUsageTypeChange = (value: string) => {
    toggleMultiSelect(value, usageTypes, setUsageTypes);
  };

  const handleCapacityChange = (value: number) => {
    const newValues = capacities.includes(value)
      ? capacities.filter((v) => v !== value)
      : [...capacities, value];
    setCapacities(newValues);
  };

  const handlePowerSourceChange = (value: string) => {
    toggleMultiSelect(value, powerSources, setPowerSources);
  };

  const clearFilters = () => {
    setUsageTypes([]);
    setCapacities([]);
    setPowerSources([]);
    router.push(window.location.pathname, { scroll: false });
  };

  const hasFilters = usageTypes.length > 0 || capacities.length > 0 || powerSources.length > 0;

  return (
    <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-800">Filtreler</h2>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Temizle
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Kullanım Tipi</h3>
          <div className="flex flex-wrap gap-2">
            {USAGE_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => handleUsageTypeChange(type)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                  usageTypes.includes(type)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Kapasite (lt)</h3>
          <div className="flex flex-wrap gap-2">
            {CAPACITIES.map((cap) => (
              <button
                key={cap}
                onClick={() => handleCapacityChange(cap)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                  capacities.includes(cap)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
                }`}
              >
                {cap} lt
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Güç Kaynağı</h3>
          <div className="flex flex-wrap gap-2">
            {POWER_SOURCES.map((source) => (
              <button
                key={source}
                onClick={() => handlePowerSourceChange(source)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                  powerSources.includes(source)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
                }`}
              >
                {source}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={updateFilters}
          className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Filtreleri Uygula
        </button>
      </div>
    </div>
  );
}
