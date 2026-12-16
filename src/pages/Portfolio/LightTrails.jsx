import { useId } from 'react';

// Two fans of fine lines converge behind the chrome, then diverge at the edge.
const strands = Array.from({ length: 38 }, (_, i) => {
  const t = i / 37;
  return `M-60 ${530 + t * 290} C390 ${980 - t * 160} 580 ${570 + t * 145} 880 ${555 - t * 65} S1260 ${350 + t * 135} 1520 ${20 + t * 410}`;
});

export default function LightTrails() {
  const id = useId();
  return (
    <svg className="folio-trails" viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#985bff" stopOpacity=".4"/>
          <stop offset=".22" stopColor="#5943f6" stopOpacity=".08"/>
          <stop offset=".46" stopColor="#ad60ff" stopOpacity=".7"/>
          <stop offset=".72" stopColor="#ec83ff"/>
          <stop offset=".93" stopColor="#569aff"/>
          <stop offset="1" stopColor="#37ebff"/>
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`}>
        {strands.map((path, i) => (
          <path key={path} d={path} opacity={i === 0 || i === 37 ? .9 : .28} strokeWidth={i % 9 === 0 ? 1.5 : .8} />
        ))}
      </g>
      {Array.from({ length: 98 }, (_, i) => (
        <circle key={i} cx={(i * 1817) % 1440} cy={(i * i * 19 + 79) % 900}
          fill={i % 2 ? '#f6edff' : '#9dd7ff'} opacity={.22 + (i % 5) * .14} r={i % 8 ? .9 : 1.8} />
      ))}
    </svg>
  );
}
