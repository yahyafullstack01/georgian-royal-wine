interface DedMorozHeroFigureProps {
  className?: string;
}

const COAT = "#a84848";
const COAT_SHADE = "#8b3333";
const FUR = "#faf8f5";
const SKIN = "#e8b98a";
const CHEEK = "#e0898f";
const BELT = "#292524";
const GOLD = "#c9a84c";
const BOOT = "#1c1917";
const BOTTLE = "#7a2430";
const BOTTLE_OUTLINE = FUR;

export default function DedMorozHeroFigure({
  className,
}: DedMorozHeroFigureProps) {
  return (
    <svg
      viewBox="0 0 300 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left arm, raised and open */}
      <g>
        <path
          d="M110 220 C 75 205, 45 165, 38 108"
          stroke={COAT}
          strokeWidth={34}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={38} cy={120} r={20} fill={FUR} />
        <circle cx={36} cy={100} r={19} fill={FUR} />
      </g>

      {/* Boots */}
      <path d="M118 432 L108 466 L156 466 L150 432 Z" fill={BOOT} />
      <path d="M182 432 L176 466 L224 466 L214 432 Z" fill={BOOT} />

      {/* Coat body */}
      <path
        d="M108 216 L72 420 Q150 444 228 420 L192 216 Z"
        fill={COAT}
      />
      <path
        d="M108 216 L72 420 Q90 428 110 433 L140 218 Z"
        fill={COAT_SHADE}
        opacity={0.35}
      />
      {/* Fur hem */}
      <path
        d="M72 420 Q90 436 108 420 Q126 436 144 420 Q162 436 180 420 Q198 436 216 420 Q222 426 228 420"
        stroke={FUR}
        strokeWidth={14}
        strokeLinecap="round"
        fill="none"
      />
      {/* Belt */}
      <rect x={100} y={318} width={100} height={20} rx={3} fill={BELT} />
      <rect x={135} y={314} width={30} height={28} rx={4} fill={GOLD} />

      {/* Right arm, raised, holding the bottle */}
      <g className="ny-hero-arm-wiggle" style={{ transformOrigin: "190px 220px" }}>
        <path
          d="M190 220 C 230 200, 258 160, 262 100"
          stroke={COAT}
          strokeWidth={34}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={262} cy={112} r={20} fill={FUR} />
        <circle cx={264} cy={92} r={19} fill={FUR} />
        {/* Bottle */}
        <g
          transform="translate(230 -4) rotate(8)"
          stroke={BOTTLE_OUTLINE}
          strokeWidth={2}
        >
          <rect x={0} y={34} width={34} height={84} rx={6} fill={BOTTLE} />
          <rect x={11} y={6} width={12} height={32} fill={BOTTLE} />
          <rect x={8} y={-4} width={18} height={14} rx={3} fill={GOLD} />
          <rect
            x={4}
            y={58}
            width={26}
            height={24}
            rx={2}
            fill={GOLD}
            opacity={0.95}
          />
        </g>
      </g>

      {/* Fur collar */}
      <ellipse cx={150} cy={214} rx={54} ry={20} fill={FUR} />

      {/* Beard */}
      <path
        d="M103 206 C 92 240, 98 282, 150 308 C 202 282, 208 240, 197 206 Q 175 226 150 208 Q 125 226 103 206 Z"
        fill={FUR}
      />

      {/* Face */}
      <circle cx={150} cy={178} r={46} fill={SKIN} />
      <circle cx={128} cy={182} r={7} fill={CHEEK} opacity={0.6} />
      <circle cx={172} cy={182} r={7} fill={CHEEK} opacity={0.6} />
      <circle cx={134} cy={168} r={4.5} fill="#2c1917" />
      <circle cx={166} cy={168} r={4.5} fill="#2c1917" />
      <path
        d="M140 192 Q150 199 160 192"
        stroke="#7a4a2a"
        strokeWidth={3}
        strokeLinecap="round"
        fill="none"
      />
      {/* Eyebrows */}
      <path
        d="M122 156 Q134 148 146 156"
        stroke={FUR}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M154 156 Q166 148 178 156"
        stroke={FUR}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />

      {/* Hat */}
      <path d="M150 20 C 118 55, 100 92, 100 134 L 150 118 Z" fill={COAT} />
      <path d="M150 20 C 182 55, 200 92, 200 134 L 150 118 Z" fill={COAT_SHADE} />
      <ellipse cx={150} cy={134} rx={58} ry={18} fill={FUR} />
      <circle cx={150} cy={18} r={13} fill={FUR} />
    </svg>
  );
}
