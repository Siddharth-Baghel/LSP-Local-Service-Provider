import { MapPin } from 'lucide-react';
import { BHOPAL_AREAS } from '../../data/locations';
import { formatCurrency } from '../../utils/formatters';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Interactive schematic neighborhood map for Bhopal.
 * Intentionally avoids fake live GPS tracking while illustrating local
 * coverage across Bhopal localities. Ready to be replaced with Google Maps
 * or Mapbox once API integration is configured.
 */
export function BhopalMapPanel({ professionals = [], selectedArea, onSelectArea }) {
  const { language } = useLanguage();
  const activeAreas = BHOPAL_AREAS.filter((a) => a.id !== 'all');

  const countByArea = activeAreas.reduce((acc, area) => {
    acc[area.name] = professionals.filter((p) => p.area === area.name).length;
    return acc;
  }, {});

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-2xl overflow-hidden flex flex-col">
      <div className="px-5 py-3.5 border-b border-[#E4E7EC] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
          <MapPin className="w-4 h-4 text-[#1A2250]" aria-hidden="true" />
          <span>
            {language === 'hi' ? 'भोपाल क्षेत्र निर्देशिका' : 'Bhopal Neighborhood Directory'}
          </span>
        </div>
        <span className="text-xs text-[#64748B]">
          {language === 'hi'
            ? 'क्षेत्रीय ओवरव्यू · फ़िल्टर करने के लिए इलाका चुनें'
            : 'Schematic area overview · Select a locality to filter'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Schematic SVG Map */}
        <div className="lg:col-span-7 relative bg-[#F3F5F9] min-h-[360px] p-4 overflow-hidden">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full min-h-[330px]"
            role="img"
            aria-label="Schematic map of Bhopal neighborhoods"
          >
            {/* Subtle grid lines */}
            {[20, 40, 60, 80].map((v) => (
              <g key={v}>
                <line x1={v} y1="0" x2={v} y2="100" stroke="#E2E8F0" strokeWidth="0.3" />
                <line x1="0" y1={v} x2="100" y2={v} stroke="#E2E8F0" strokeWidth="0.3" />
              </g>
            ))}

            {/* Upper & Lower Lake silhouettes for Bhopal geographical orientation */}
            <path
              d="M12 42 C18 36, 28 38, 31 44 C28 50, 17 51, 12 47 Z"
              fill="#DBEAFE"
              stroke="#93C5FD"
              strokeWidth="0.4"
            />
            <text x="19" y="45" fontSize="2.2" fill="#1E40AF" textAnchor="middle" opacity="0.8">
              Upper Lake
            </text>

            {/* Primary arterial routes */}
            <path
              d="M28 24 L42 46 L53 46 L66 74 L76 92"
              stroke="#CBD5E1"
              strokeWidth="0.9"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M36 44 L53 46 L76 44 L92 40"
              stroke="#CBD5E1"
              strokeWidth="0.8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M48 58 L44 69 L32 78 L22 92"
              stroke="#CBD5E1"
              strokeWidth="0.7"
              fill="none"
              strokeLinecap="round"
            />

            {/* Area pins */}
            {activeAreas.map((area) => {
              const count = countByArea[area.name] || 0;
              const isSelected = selectedArea === area.name;
              return (
                <g
                  key={area.id}
                  onClick={() => onSelectArea(isSelected ? 'All Bhopal' : area.name)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${area.name}, ${count} professionals`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      onSelectArea(isSelected ? 'All Bhopal' : area.name);
                    }
                  }}
                >
                  <circle
                    cx={area.x}
                    cy={area.y}
                    r={isSelected ? 5.6 : 4.2}
                    fill={isSelected ? '#1A2250' : '#FFFFFF'}
                    stroke={isSelected ? '#1A2250' : '#334155'}
                    strokeWidth={isSelected ? 0.8 : 0.6}
                  />
                  <text
                    x={area.x}
                    y={area.y + 1}
                    textAnchor="middle"
                    fontSize="2.7"
                    fontWeight="700"
                    fill={isSelected ? '#FFFFFF' : '#0F172A'}
                  >
                    {count}
                  </text>
                  <text
                    x={area.x}
                    y={area.y + 8.5}
                    textAnchor="middle"
                    fontSize="2.6"
                    fontWeight={isSelected ? '700' : '500'}
                    fill={isSelected ? '#1A2250' : '#334155'}
                  >
                    {area.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Locality breakdown list */}
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#E4E7EC] p-4 max-h-[380px] overflow-y-auto">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-semibold text-[#475569]">
              {selectedArea === 'All Bhopal'
                ? language === 'hi'
                  ? 'सभी इलाके दिखाए जा रहे हैं'
                  : 'Showing All Localities'
                : selectedArea}
            </span>
            {selectedArea !== 'All Bhopal' && (
              <button
                type="button"
                onClick={() => onSelectArea('All Bhopal')}
                className="text-xs font-medium text-[#1A2250] hover:underline"
              >
                {language === 'hi' ? 'सभी दिखाएं' : 'Show all'}
              </button>
            )}
          </div>

          <div className="space-y-2">
            {professionals.slice(0, 8).map((pro) => (
              <Link
                key={pro.id}
                to={`/professionals/${pro.id}`}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#F1F5F9] hover:border-[#CBD2E1] hover:bg-[#F8F9FB] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A] truncate">{pro.name}</p>
                  <p className="text-xs text-[#64748B] truncate">
                    {pro.title} · {pro.area}
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    {formatCurrency(pro.startingPrice)}
                  </p>
                  <p className="text-[11px] text-[#64748B]">{pro.distanceKm.toFixed(1)} km</p>
                </div>
              </Link>
            ))}
            {professionals.length === 0 && (
              <p className="text-xs text-[#64748B] px-1 py-6 text-center">
                {language === 'hi'
                  ? 'इस इलाके में इन फ़िल्टर से मेल खाने वाला कोई विशेषज्ञ नहीं मिला।'
                  : 'No professionals match these filters in this area.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
