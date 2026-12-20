export const DEFAULT_CITY = 'Bhopal';
export const DEFAULT_STATE = 'Madhya Pradesh';
export const DEFAULT_COUNTRY = 'India';

export const CITIES = [
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', active: true },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', active: false },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', active: false },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', active: false },
];

/**
 * Bhopal neighborhood areas with schematic (x, y) percentages used
 * exclusively for the local directory map view — ready to swap with
 * Google Maps / Mapbox geocoded coordinates in future backend integration.
 */
export const BHOPAL_AREAS = [
  { id: 'all', name: 'All Bhopal', zone: 'Citywide', x: 50, y: 50 },
  { id: 'mp-nagar', name: 'MP Nagar', zone: 'Central Commercial', x: 53, y: 46 },
  { id: 'arera-colony', name: 'Arera Colony', zone: 'South-Central', x: 48, y: 58 },
  { id: 'shahpura', name: 'Shahpura', zone: 'South', x: 44, y: 69 },
  { id: 'kolar-road', name: 'Kolar Road', zone: 'South-West', x: 32, y: 78 },
  { id: 'hoshangabad-road', name: 'Hoshangabad Road', zone: 'South-East', x: 64, y: 74 },
  { id: 'bhel', name: 'BHEL', zone: 'East', x: 76, y: 44 },
  { id: 'new-market', name: 'New Market', zone: 'Central', x: 36, y: 44 },
];

export const AREA_NAMES = BHOPAL_AREAS.filter((a) => a.id !== 'all').map((a) => a.name);

export function getAreaMeta(areaName) {
  return (
    BHOPAL_AREAS.find((a) => a.name.toLowerCase() === String(areaName || '').toLowerCase()) ||
    BHOPAL_AREAS[1]
  );
}
