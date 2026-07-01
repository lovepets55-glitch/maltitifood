export function LogoSymbolDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <path
          id="arcTop"
          d="M 35,110 A 75,75 0 1 1 185,110"
          fill="none"
        />
        <path
          id="arcBottom"
          d="M 45,150 A 65,65 0 0 0 175,150"
          fill="none"
        />
        <symbol id="logo-mark" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="106" fill="#241B15" stroke="#F0A824" strokeWidth="5" />
          <circle
            cx="110"
            cy="110"
            r="92"
            fill="none"
            stroke="#F0A824"
            strokeWidth="1.5"
            strokeDasharray="2 5"
          />
          <g fill="#F2E8D5">
            <rect x="72" y="60" width="4" height="34" rx="1.5" />
            <rect x="80" y="60" width="4" height="34" rx="1.5" />
            <rect x="88" y="60" width="4" height="34" rx="1.5" />
            <path d="M72,94 h20 v6 c0,8 -5,10 -10,10 s-10,-2 -10,-10 z" />
            <rect x="78" y="108" width="4" height="46" rx="2" />
          </g>
          <g fill="#F2E8D5">
            <ellipse cx="140" cy="76" rx="12" ry="17" />
            <rect x="137" y="90" width="4" height="64" rx="2" />
          </g>
          <text
            fontFamily="Bungee"
            fontSize="19"
            fill="#F2E8D5"
            letterSpacing="1.5"
          >
            <textPath href="#arcTop" startOffset="50%" textAnchor="middle">
              MALTITI'S
            </textPath>
          </text>
          <text
            fontFamily="Work Sans"
            fontWeight="700"
            fontSize="11.5"
            fill="#F0A824"
            letterSpacing="3"
          >
            <textPath href="#arcBottom" startOffset="50%" textAnchor="middle">
              VITTIN • TAMALE
            </textPath>
          </text>
          <text
            x="110"
            y="182"
            fontFamily="Work Sans"
            fontWeight="700"
            fontSize="12.5"
            fill="#F2E8D5"
            textAnchor="middle"
            letterSpacing="2"
          >
            GOURMET
          </text>
        </symbol>
      </defs>
    </svg>
  )
}

export function LogoMark({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg viewBox="0 0 220 220" className={className} style={style}>
      <use href="#logo-mark" />
    </svg>
  )
}
