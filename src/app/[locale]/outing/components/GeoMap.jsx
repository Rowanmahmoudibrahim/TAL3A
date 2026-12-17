// خريطة صغيرة بدبابيس الأماكن (الإحداثيات تقريبية). الضغط على دبوس بيفتح Google Maps.
const COAST = [[29.86,31.198],[29.875,31.207],[29.885,31.2155],[29.892,31.2145],[29.898,31.211],[29.91,31.2105],[29.93,31.2215],[29.95,31.2385],[29.97,31.249],[29.99,31.266],[30.01,31.285],[30.03,31.296]];
const px = (lng) => ((lng - 29.86) / 0.17) * 640;
const py = (lat) => ((31.3 - lat) / 0.11) * 380;
export const mapsLink = (s) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.q);

export default function GeoMap({ stops }) {
  const sea = "M0 0H640" + [...COAST].reverse().map((c) => `L${px(c[0]).toFixed(1)} ${py(c[1]).toFixed(1)}`).join("") + "Z";
  const withPos = stops.filter((s) => s.lat && s.lng);
  return (
    <svg viewBox="0 0 640 380" role="img" aria-label="Map of your stops" className="block w-full overflow-hidden rounded-2xl">
      <rect width="640" height="380" className="fill-cream dark:fill-dark-plum" />
      <path d={sea} className="fill-alex-blue" opacity=".38" />
      <text x="250" y="60" fontSize="15" fontWeight="700" className="fill-alex-blue">Mediterranean Sea</text>
      {withPos.map((s, i) => (
        <a key={i} href={mapsLink(s)} target="_blank" rel="noopener noreferrer">
          <title>{s.name}</title>
          <circle cx={px(s.lng)} cy={py(s.lat)} r="15" className="fill-royal-purple stroke-sunny-gold" strokeWidth="3" />
          <text x={px(s.lng)} y={py(s.lat) + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">{i + 1}</text>
          <text x={px(s.lng)} y={py(s.lat) + 32} textAnchor="middle" fontSize="11" fontWeight="700" className="fill-dark-plum dark:fill-cream">{s.name}</text>
        </a>
      ))}
    </svg>
  );
}
