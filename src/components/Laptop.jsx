// A drawn laptop showing code, used in the About section.
export default function Laptop() {
  const lines = [
    [20, 150, "#E6B84F"], [44, 210, "#9AA6C4"], [44, 130, "#7FD1B9"],
    [68, 180, "#9AA6C4"], [68, 90, "#E6B84F"], [92, 230, "#9AA6C4"],
    [116, 120, "#7FD1B9"], [140, 200, "#9AA6C4"], [164, 160, "#E6B84F"],
  ];
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Laptop showing code" className="laptop">
      <defs>
        <linearGradient id="lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C2750" />
          <stop offset="1" stopColor="#121B36" />
        </linearGradient>
        <linearGradient id="base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A3766" />
          <stop offset="1" stopColor="#18224A" />
        </linearGradient>
      </defs>
      <rect x="70" y="14" width="380" height="244" rx="16" fill="url(#lid)" stroke="#2F3C72" strokeWidth="2" />
      <rect x="86" y="30" width="348" height="212" rx="8" fill="#0B1226" />
      <circle cx="104" cy="46" r="4" fill="#FF6B6B" />
      <circle cx="120" cy="46" r="4" fill="#E6B84F" />
      <circle cx="136" cy="46" r="4" fill="#7FD1B9" />
      <g transform="translate(106 66)">
        {lines.map(([y, w, c], i) => (
          <rect key={i} x={i % 3 === 1 ? 20 : 0} y={y} width={w} height="9" rx="4.5" fill={c} opacity="0.9" />
        ))}
      </g>
      <path d="M30 262h460l-26 40a14 14 0 0 1-12 7H68a14 14 0 0 1-12-7z" fill="url(#base)" stroke="#2F3C72" strokeWidth="2" />
      <rect x="210" y="264" width="100" height="8" rx="4" fill="#0B1226" opacity="0.6" />
    </svg>
  );
}
