import { mockOffers } from "@/lib/mock-data";

export function LiveMap({
  showOfferPins = false,
  visibleOffers = 0,
  variant = "customer",
}: {
  showOfferPins?: boolean;
  visibleOffers?: number;
  variant?: "customer" | "provider";
}) {
  const offerPositions = [
    { x: 90, y: 340 },
    { x: 300, y: 380 },
    { x: 260, y: 200 },
    { x: 130, y: 540 },
    { x: 320, y: 600 },
  ];

  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 400 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="gridMap" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="oklch(0.86 0.015 220)" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="userGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.78 0.16 200)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="oklch(0.78 0.16 200)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="800" fill="oklch(0.94 0.012 220)" />
        <rect width="400" height="800" fill="url(#gridMap)" />

        <path d="M-20,260 Q120,220 260,260 T420,240" stroke="oklch(0.99 0 0)" strokeWidth="26" fill="none" />
        <path d="M-20,260 Q120,220 260,260 T420,240" stroke="oklch(0.86 0.02 220)" strokeWidth="1" fill="none" />
        <path d="M-20,460 Q140,500 260,470 T420,490" stroke="oklch(0.99 0 0)" strokeWidth="22" fill="none" />
        <path d="M-20,460 Q140,500 260,470 T420,490" stroke="oklch(0.86 0.02 220)" strokeWidth="1" fill="none" />
        <path d="M120,-20 L150,820" stroke="oklch(0.99 0 0)" strokeWidth="20" fill="none" />
        <path d="M310,-20 L290,820" stroke="oklch(0.99 0 0)" strokeWidth="18" fill="none" />

        <rect x="20" y="560" width="90" height="70" rx="12" fill="oklch(0.86 0.10 160)" opacity="0.55" />
        <rect x="330" y="80" width="60" height="50" rx="10" fill="oklch(0.86 0.10 160)" opacity="0.55" />
        <rect x="200" y="600" width="160" height="120" rx="14" fill="oklch(0.96 0.01 240)" />
        <rect x="20" y="60" width="80" height="100" rx="12" fill="oklch(0.96 0.01 240)" />

        {variant === "customer" && !showOfferPins &&
          offerPositions.slice(0, 3).map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <circle r="14" fill="oklch(0.78 0.16 200)" opacity="0.25" />
              <circle r="8" fill="oklch(0.78 0.16 200)" stroke="white" strokeWidth="2" />
            </g>
          ))}

        {variant === "customer" && showOfferPins &&
          mockOffers.slice(0, visibleOffers).map((o, i) => {
            const p = offerPositions[i % offerPositions.length];
            return (
              <g key={o.id} transform={`translate(${p.x} ${p.y})`}>
                <circle r="24" fill="oklch(0.78 0.16 200)" opacity="0.18">
                  <animate attributeName="r" values="18;28;18" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle r="16" fill="oklch(0.28 0.13 262)" stroke="white" strokeWidth="3" />
                <text textAnchor="middle" y="5" fontSize="11" fontWeight="700" fill="white">{o.avatar}</text>
                <g transform="translate(14 -14)">
                  <circle r="9" fill="oklch(0.7 0.2 30)" stroke="white" strokeWidth="2" />
                  <text textAnchor="middle" y="3" fontSize="9" fontWeight="700" fill="white">{o.price}</text>
                </g>
              </g>
            );
          })}

        {/* Provider variant: show nearby customer demand pins */}
        {variant === "provider" &&
          offerPositions.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <circle r="18" fill="oklch(0.7 0.2 30)" opacity="0.18">
                <animate attributeName="r" values="14;22;14" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle r="9" fill="oklch(0.7 0.2 30)" stroke="white" strokeWidth="2" />
            </g>
          ))}

        {/* center marker (user or provider) */}
        <g transform="translate(200 400)">
          <circle r="80" fill="url(#userGlow)">
            <animate attributeName="r" values="60;90;60" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle r="18" fill="oklch(0.28 0.13 262)" opacity="0.2" />
          <circle r="11" fill="oklch(0.28 0.13 262)" stroke="white" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}
