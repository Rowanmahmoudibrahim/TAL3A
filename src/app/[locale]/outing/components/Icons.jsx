// أيقونات SVG بسيطة (من غير مكتبة خارجية)
const P = {
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6" /></>,
  train: <><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M8 21l2-4M16 21l-2-4" /></>,
  sparkles: <><path d="M10 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" /><path d="M19 3v4M17 5h4" /></>,
  coffee: <><path d="M4 9h12v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" /><path d="M16 10h2a2 2 0 0 1 0 4h-2M7 3v2M11 3v2" /></>,
  landmark: <path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-6 9 6" />,
  waves: <path d="M2 8c2.5-2 4.5-2 7 0s4.5 2 7 0 4-2 6 0M2 13c2.5-2 4.5-2 7 0s4.5 2 7 0 4-2 6 0M2 18c2.5-2 4.5-2 7 0s4.5 2 7 0 4-2 6 0" />,
  utensils: <path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21V3c-2.5 1-4 4-4 8h4" />,
  iceCream: <path d="M7 11l5 11 5-11M7 11a5 5 0 1 1 10 0z" />,
  house: <path d="M4 11l8-7 8 7M6 10v10h12V10" />,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  walk: <path d="M8 4c2 0 3 2 3 4s-1 3-3 3-3-1-3-3 1-4 3-4zM16 12c2 0 3 2 3 4s-1 4-3 4-3-1-3-3 1-5 3-5z" />,
  bus: <><rect x="4" y="3" width="16" height="14" rx="2" /><path d="M4 11h16M7 17v3M17 17v3" /></>,
  taxi: <path d="M5 15l1.5-5a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5L19 15M3 15h18v3H3zM7 18v2M17 18v2" />,
  route: <><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8" /></>,
  bookmark: <path d="M6 3h12v18l-6-4-6 4zM12 7v6M9 10h6" />,
  shuffle: <path d="M3 7h4l10 10h4M17 7h4M3 17h4l3-3M17 3l4 4-4 4M17 13l4 4-4 4" />,
  pencil: <path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" />,
};

export default function Icon({ name, size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {P[name]}
    </svg>
  );
}
