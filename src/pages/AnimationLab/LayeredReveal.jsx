export function LayeredReveal() {
  return (
    <svg viewBox="0 0 720 480" className="lab-surface">
      <defs>
        <pattern id="lab-blueprint" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="#81a998" strokeOpacity=".22" />
        </pattern>
        <linearGradient id="lab-paper" x2=".95" y2="1">
          <stop stopColor="#f4f3e7" />
          <stop offset="1" stopColor="#cdd8c4" />
        </linearGradient>
        <linearGradient id="lab-reveal-window" x2="1" y2="1">
          <stop stopColor="#dcec9c" />
          <stop offset="1" stopColor="#89ac78" />
        </linearGradient>
        <clipPath id="lab-window-crop">
          <rect x="365" y="188" width="196" height="134" />
        </clipPath>
        <filter id="lab-paper-shadow" x="-.25" y="-.45" width="1.55" height="1.95">
          <feDropShadow dx="3" dy="14" stdDeviation="13" floodColor="#080d0a" floodOpacity=".65" />
        </filter>
      </defs>

      <rect x="56" y="47" width="608" height="386" fill="url(#lab-blueprint)" />
      <g fill="none" stroke="#93b9a2" strokeWidth="1.2">
        <path className="lab-layer-guide" pathLength="1" d="M70 114H649M70 374H649M148 64V418M592 64V418M111 93h30m-15-15v30m457 292h30m-15-15v30" />
        <path className="lab-layer-guide" pathLength="1" d="M84 231 268 88h282l80 95v168l-161 50H213L83 306Z" strokeOpacity=".48" />
      </g>

      <g className="lab-layer-rear">
        <path d="M112 92H543L598 147V336H112Z" fill="#26483e" stroke="#9abc9d" strokeWidth="1.2" />
        <path d="M112 123H573M153 92v31M526 92v31M163 139v169M182 154h318" fill="none" stroke="#91b79d" strokeOpacity=".58" />
        <path d="M150 343H591V177L554 138H150Z" fill="#4a715b" stroke="#a9c7a6" />
        <path d="M151 346h441v13H151Z" fill="#293d31" stroke="#a9c7a6" strokeOpacity=".55" />
      </g>

      <g className="lab-layer-card">
        <path d="M178 157H578V354H178Z" fill="url(#lab-paper)" stroke="#eff4d7" filter="url(#lab-paper-shadow)" />
        <path d="M178 176H578" fill="none" stroke="#536756" strokeOpacity=".52" />
        <path d="M191 166h5m5 0h5m5 0h5M532 166h33" stroke="#4d6352" strokeWidth="2" />
        <g className="lab-layer-ink">
          <path d="M199 208h110v16H199zm0 25h140v16H199z" fill="#24372b" />
          <path d="M199 266h117m-117 8h99m-99 8h66m-66 37h143" stroke="#6b7c6a" strokeOpacity=".72" />
          <path d="M199 299h50v10h-50zm124-94h17v18h-17z" fill="#5f8066" />
          <path d="M199 336h46m8 0h24m9 0h38m41 0h100m76 0h20" stroke="#78917b" strokeWidth="1.5" />
        </g>

        <g clipPath="url(#lab-window-crop)">
          <rect x="365" y="188" width="196" height="134" fill="#3c5446" />
          <g className="lab-layer-window">
            <rect x="365" y="188" width="196" height="134" fill="url(#lab-reveal-window)" />
            <path d="M356 318 489 188h31L383 322ZM407 323 543 188h22L431 323Z" fill="#294c3a" />
            <path d="m457 322 107-106v19l-89 87Zm36 0 71-71v29l-43 42Z" fill="#557957" />
            <path d="M383 216v-13h13m148 92v13h-13" fill="none" stroke="#f4ffce" strokeWidth="1.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}
