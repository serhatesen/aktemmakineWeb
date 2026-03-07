'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';

const USAGE_TYPES = ['Binicili', 'İticili', 'Manuel'];
const CAPACITIES = [50, 75, 110, 180, 200, 320];
const AREA_SIZES = ['<500m²', '500-1000m²', '1000-2000m²', '>2000m²'];
const POWER_SOURCES = ['Akülü', 'Kablolu'];
const CLEANING_TYPES = ['Zemin temizleme', 'Vakum', 'Cila', 'Yıkama'];

interface SearchFiltersProps {
  className?: string;
}

export default function SearchFilters({ className = '' }: SearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [usageTypes, setUsageTypes] = useState<string[]>(
    searchParams.get('kullanim')?.split(',').filter(Boolean) || []
  );
  const [capacities, setCapacities] = useState<number[]>(
    searchParams.get('kapasite')?.split(',').filter(Boolean).map(Number).filter(Boolean) || []
  );
  const [areaSize, setAreaSize] = useState<string>(
    searchParams.get('alan') || ''
  );
  const [powerSources, setPowerSources] = useState<string[]>(
    searchParams.get('guc')?.split(',').filter(Boolean) || []
  );
  const [cleaningTypes, setCleaningTypes] = useState<string[]>(
    searchParams.get('temizlik')?.split(',').filter(Boolean) || []
  );

  const updateFilters = useCallback(() => {
    const params = new URLSearchParams();
    
    if (usageTypes.length) params.set('kullanim', usageTypes.join(','));
    if (capacities.length) params.set('kapasite', capacities.join(','));
    if (areaSize) params.set('alan', areaSize);
    if (powerSources.length) params.set('guc', powerSources.join(','));
    if (cleaningTypes.length) params.set('temizlik', cleaningTypes.join(','));

    const queryString = params.toString();
    router.push(queryString ? `/arama?${queryString}` : '/arama', { scroll: false });
  }, [router, usageTypes, capacities, areaSize, powerSources, cleaningTypes]);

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

  const handleAreaSizeChange = (value: string) => {
    setAreaSize(areaSize === value ? '' : value);
  };

  const handlePowerSourceChange = (value: string) => {
    toggleMultiSelect(value, powerSources, setPowerSources);
  };

  const handleCleaningTypeChange = (value: string) => {
    toggleMultiSelect(value, cleaningTypes, setCleaningTypes);
  };

  const clearFilters = () => {
    setUsageTypes([]);
    setCapacities([]);
    setAreaSize('');
    setPowerSources([]);
    setCleaningTypes([]);
    router.push('/arama', { scroll: false });
  };

  const hasFilters = usageTypes.length > 0 || capacities.length > 0 || 
    areaSize || powerSources.length > 0 || cleaningTypes.length > 0;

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
        {/* Kullanım Tipi */}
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

        {/* Kapasite (lt) */}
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

        {/* Alan Büyüklüğü */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Alan Büyüklüğü</h3>
          <div className="space-y-2">
            {AREA_SIZES.map((size) => (
              <label
                key={size}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="areaSize"
                  checked={areaSize === size}
                  onChange={() => handleAreaSizeChange(size)}
                  className="w-4 h-4 text-primary accent-primary"
                />
                <span className="text-gray-700 group-hover:text-primary transition-colors">
                  {size}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Güç Kaynağı */}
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

        {/* Temizlik Tipi */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Temizlik Tipi</h3>
          <div className="flex flex-wrap gap-2">
            {CLEANING_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => handleCleaningTypeChange(type)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                  cleaningTypes.includes(type)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-primary'
                }`}
              >
                {type}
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
