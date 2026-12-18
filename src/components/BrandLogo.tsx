export function BrandLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 42" className={className} role="img" aria-label="GadgetXP">
      <path
        d="M18 35 C4 33, 2 14, 24 7 C42 2, 62 4, 70 10 C58 5, 36 6, 22 12 C8 18, 8 30, 20 33 Z"
        fill="#FF6A00"
      />
      <text
        x="16"
        y="29"
        fontFamily="Alatsi, sans-serif"
        fontSize="25"
        fill="#111111"
        letterSpacing="-0.5"
      >
        Gadget
      </text>
      <path d="M98 9 L106 9 L115 21 L107 31 L99 31 L108 20 Z" fill="#111111" />
      <path
        d="M96 34 L128 5 L114 21 L123 31 L114 31 L109 25 L96 34 Z"
        fill="#FF6A00"
      />
      <path
        d="M124 9 L142 9 C150 9, 154 13, 154 18 C154 24, 150 27, 142 27 L133 27 L133 31 L124 31 Z M133 15 L133 21 L141 21 C144 21, 145 20, 145 18 C145 16, 144 15, 141 15 Z"
        fill="#FF6A00"
      />
      <text
        x="155"
        y="13"
        fontFamily="Instrument Sans, sans-serif"
        fontSize="7"
        fontWeight="600"
        fill="#111111"
      >
        TM
      </text>
    </svg>
  );
}
