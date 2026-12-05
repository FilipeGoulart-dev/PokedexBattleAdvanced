import { useId } from 'react';
import { mapNodes, routePaths, seaPath } from './data/kanto-map.js';
import { matchesMapLayer } from './kantoMap.js';

export default function KantoDrawing({
  selected = 'pallet',
  onSelect = () => {},
  compact = false,
  layer = 'all',
  nodes = mapNodes,
}) {
  const uid = useId().replaceAll(':', '');
  const water = `${uid}-water`,
    grass = `${uid}-grass`,
    shadow = `${uid}-shadow`;
  const markers = nodes
    .filter(
      (t) =>
        Number.isFinite(t.x) &&
        Number.isFinite(t.y) &&
        matchesMapLayer(t, layer) &&
        (!compact || t.kind !== 'route'),
    )
    .sort((a, b) => Number(a.id === selected) - Number(b.id === selected));
  const land =
    'M62 70 115 46 279 60 327 40 420 62 482 47 603 63 701 90 720 195 699 240 726 324 688 367 647 389 653 472 608 521 504 538 450 516 393 536 333 497 270 479 234 428 165 438 127 405 144 340 106 285 117 217 72 176Z';
  return (
    <svg
      className="kanto-svg"
      viewBox="0 0 780 660"
      role={compact ? 'img' : 'group'}
      aria-label="Mapa esquemático interativo de Kanto, sem escala"
    >
      <defs>
        <pattern id={water} width="28" height="25" patternUnits="userSpaceOnUse">
          <path d="M3 13q5 3 10 0" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".3" />
        </pattern>
        <pattern id={grass} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".8" fill="#6a9770" opacity=".2" />
        </pattern>
        <filter id={shadow}>
          <feDropShadow dx="0" dy="7" stdDeviation="0" floodColor="#75a89d" floodOpacity=".4" />
        </filter>
      </defs>
      <rect width="780" height="660" rx="20" fill="var(--map-water, #b5d7d4)" />
      <rect width="780" height="660" rx="20" fill={`url(#${water})`} />
      <path
        d={land}
        fill="var(--map-land, #cbdab0)"
        stroke="var(--map-shore, #e9e7be)"
        strokeWidth="11"
        filter={`url(#${shadow})`}
      />
      <path d={land} fill={`url(#${grass})`} />
      <path
        d="M152 565q-10-25 32-26l47 9 14 34-25 24-55-6Z M310 568l32-16 34 11 6 31-36 11-41-17Z M97 554l24-13 17 21-14 26-29-10Z"
        fill="var(--map-island, #c9d9b5)"
        stroke="var(--map-shore, #e9e7be)"
        strokeWidth="8"
      />
      <rect
        x="173"
        y="173"
        width="55"
        height="71"
        rx="15"
        fill="var(--map-forest, #8eb28b)"
        opacity=".55"
      />
      <rect
        x="448"
        y="412"
        width="65"
        height="46"
        rx="10"
        fill="var(--map-safari, #90ad7e)"
        opacity=".45"
      />
      <g opacity=".8">
        {Array.from({ length: 128 }, (_, i) => {
          const x = 110 + ((i * 67) % 575),
            y = 90 + ((i * 47) % 420);
          if (
            (x > 170 && x < 225) ||
            (y > 245 && y < 285) ||
            (y > 365 && y < 395) ||
            (x > 455 && x < 500)
          )
            return null;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse cy="8" rx="7" ry="3" fill="#427c5e" opacity=".13" />
              <path
                d="M0-13 -9 2h4l-6 7h22L5 2h4Z"
                fill={i % 3 === 0 ? 'var(--map-tree, #719e79)' : 'var(--map-tree-light, #8aae81)'}
              />
              <path d="M0 7v5" stroke="#768165" strokeWidth="2" />
            </g>
          );
        })}
      </g>
      <g
        fill="var(--map-mountain, #b6b293)"
        stroke="var(--map-mountain-edge, #cecaac)"
        strokeWidth="3"
      >
        {[270, 310, 350, 560, 600, 640].map((x, i) => (
          <path key={x} d={`M${x - 35} ${95 + (i % 2) * 10}l32-54 35 54Z`} />
        ))}
        <path d="m60 125 30-59 35 59Z" />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {routePaths.map((d, i) => (
          <g key={i}>
            <path d={d} stroke="var(--map-road, #f9f2d4)" strokeWidth="14" />
            <path
              d={d}
              stroke="var(--map-road-dashes, #c4b78c)"
              strokeWidth="2.5"
              strokeDasharray="3 7"
            />
          </g>
        ))}
        <path
          d={seaPath}
          stroke="var(--map-sea-route, #e4f3e5)"
          strokeWidth="7"
          strokeDasharray="4 9"
        />
        <path d="M357 347h64l59 35" stroke="#b3b797" strokeWidth="4" strokeDasharray="2 8" />
      </g>
      {markers.map((t) => {
        const active = selected === t.id,
          isRoute = t.kind === 'route';
        const showLabel = !isRoute || active;
        const label = t.kind === 'forest' && t.id === 'forest' ? 'Viridian Forest' : t.name;
        const width = Math.max(88, Math.min(152, label.length * 5.1 + 16));
        const labelX = t.x > 680 ? -26 : t.x < 110 ? 12 : 0;
        const below = ['forest', 'safari', 'volcano'].includes(t.id);
        return (
          <g
            key={t.id}
            className={`map-town ${isRoute ? 'route-marker' : ''} ${active ? 'selected' : ''}`}
            role={compact ? undefined : 'button'}
            tabIndex={compact ? undefined : 0}
            aria-label={t.name}
            aria-pressed={compact ? undefined : active}
            onClick={compact ? undefined : () => onSelect(t.id)}
            onKeyDown={(e) => {
              if (!compact && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelect(t.id);
              }
            }}
            transform={`translate(${t.x} ${t.y})`}
          >
            <title>
              {t.name}
              {t.pt !== t.name ? ` · ${t.pt}` : ''}
            </title>
            <rect
              className="map-hitbox"
              x={showLabel ? labelX - width / 2 - 2 : -16}
              y={showLabel && !below ? -36 : -16}
              width={showLabel ? width + 4 : 32}
              height={showLabel ? 66 : 32}
              fill="transparent"
            />
            {active && <circle r="22" fill="var(--map-active, #ed7452)" opacity=".2" />}
            {isRoute ? (
              <>
                <circle
                  className="route-dot"
                  r={active ? 12 : 10}
                  fill={
                    active
                      ? 'var(--map-active, #ed7452)'
                      : t.number >= 19 && t.number <= 21
                        ? 'var(--map-route-water, #e4f1eb)'
                        : 'var(--map-route, #fff9e9)'
                  }
                  stroke={active ? '#fff' : 'var(--map-route-border, #b3b79a)'}
                  strokeWidth="1.5"
                />
                <text
                  textAnchor="middle"
                  y="3"
                  fontSize="8"
                  fontWeight="700"
                  fill={active ? '#fff' : 'var(--map-route-text, #858b68)'}
                >
                  {t.number}
                </text>
              </>
            ) : (
              <>
                <rect
                  className="city-marker"
                  x="-11"
                  y="-10"
                  width="22"
                  height="20"
                  rx="5"
                  fill={
                    active
                      ? 'var(--map-active, #ed7452)'
                      : t.kind === 'city'
                        ? 'var(--map-city, #f6f0dc)'
                        : t.kind === 'league'
                          ? '#c7a365'
                          : 'var(--map-poi, #96aaa0)'
                  }
                  stroke={active ? '#fff' : '#879b80'}
                  strokeWidth="2"
                />
                {t.kind === 'city' ? (
                  <>
                    <path
                      d="m-6 0 6-6 6 6"
                      fill="none"
                      stroke={active ? '#fff' : '#bd8d6c'}
                      strokeWidth="2"
                    />
                    <path d="M-4 0v6h8V0" fill={active ? '#fff' : '#bd8d6c'} />
                  </>
                ) : (
                  <path d="m-5 5 5-10 5 10Z" fill="#fff" opacity=".85" />
                )}
              </>
            )}
            {showLabel && (
              <>
                <rect
                  x={labelX - width / 2}
                  y={below ? 15 : -34}
                  width={width}
                  height="17"
                  rx="4"
                  fill={active ? 'var(--map-active-label, #354b40)' : 'var(--map-label, #fffdf1)'}
                  opacity=".96"
                />
                <text
                  x={labelX}
                  y={below ? 27 : -22}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill={active ? 'var(--map-active-text, #fff)' : 'var(--map-label-text, #4d6250)'}
                >
                  {label}
                </text>
              </>
            )}
          </g>
        );
      })}
      <g transform="translate(714 550)" fill="var(--map-compass, #4b7773)">
        <path d="m0-28-7 27 7-6 7 6Z" />
        <path d="m0 20-7-19 7 4 7-4Z" opacity=".4" />
        <text y="-35" textAnchor="middle" fontSize="11" fontWeight="bold">
          N
        </text>
      </g>
      <text
        x="76"
        y="620"
        fill="var(--map-ocean-text, #568b8a)"
        fontSize="14"
        fontFamily="Georgia"
        fontStyle="italic"
        letterSpacing="5"
      >
        OCEANO DE KANTO
      </text>
    </svg>
  );
}
