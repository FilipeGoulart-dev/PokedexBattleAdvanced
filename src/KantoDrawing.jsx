import { useId } from 'react';
import { BASE } from './assetPath.js';
import { MAP_HEIGHT, MAP_WIDTH, mapNodes } from './data/kanto-map.js';
import { matchesMapLayer } from './kantoMap.js';

function plaquePath(x, y, w, h, rRight) {
  const rl = h / 2;
  const rr = Math.min(rRight, h / 2);
  return [
    `M ${x + rl} ${y}`,
    `H ${x + w - rr}`,
    `A ${rr} ${rr} 0 0 1 ${x + w} ${y + rr}`,
    `V ${y + h - rr}`,
    `A ${rr} ${rr} 0 0 1 ${x + w - rr} ${y + h}`,
    `H ${x + rl}`,
    `A ${rl} ${rl} 0 0 1 ${x + rl} ${y}`,
    'Z',
  ].join(' ');
}

function kindPriority(kind) {
  if (kind === 'route') return 0;
  if (kind === 'city' || kind === 'league') return 2;
  return 1;
}

function MissingBadge({ count, x, y }) {
  if (!count) return null;
  const label = count > 99 ? '99+' : String(count);
  const r = label.length > 1 ? 10.5 : 9;
  return (
    <g className="map-missing-badge" transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r={r} fill="#d94b33" stroke="#ffffff" strokeWidth="2" />
      <text y="3.6" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#ffffff">
        {label}
      </text>
    </g>
  );
}

export default function KantoDrawing({
  selected = 'pallet',
  onSelect = () => {},
  compact = false,
  layer = 'all',
  nodes = mapNodes,
  badges = null,
  image = 'kanto',
  regionName = 'Kanto',
  mapWidth = MAP_WIDTH,
  mapHeight = MAP_HEIGHT,
}) {
  const uid = useId().replaceAll(':', '');
  const ids = {
    clip: `${uid}-clip`,
    shadow: `${uid}-shadow`,
    activeShadow: `${uid}-active-shadow`,
    silverFrame: `${uid}-silver-frame`,
    goldFrame: `${uid}-gold-frame`,
    blueFace: `${uid}-blue-face`,
    poiFace: `${uid}-poi-face`,
    activeFace: `${uid}-active-face`,
    glass: `${uid}-glass`,
    post: `${uid}-post`,
    goldPost: `${uid}-gold-post`,
    pokeRed: `${uid}-poke-red`,
    pokeWhite: `${uid}-poke-white`,
  };

  const markers = nodes
    .filter(
      (t) =>
        Number.isFinite(t.x) &&
        Number.isFinite(t.y) &&
        matchesMapLayer(t, layer) &&
        (!compact || t.kind === 'city'),
    )
    .sort((a, b) => {
      const selDiff = Number(a.id === selected) - Number(b.id === selected);
      if (selDiff !== 0) return selDiff;
      return kindPriority(a.kind) - kindPriority(b.kind);
    });

  return (
    <svg
      className="kanto-svg"
      viewBox={`0 0 ${mapWidth} ${mapHeight}`}
      preserveAspectRatio={compact ? 'xMidYMid slice' : 'xMidYMid meet'}
      role={compact ? 'img' : 'group'}
      aria-label={`Mapa isométrico interativo de ${regionName}`}
    >
      <defs>
        <clipPath id={ids.clip}>
          <rect width={mapWidth} height={mapHeight} rx="18" />
        </clipPath>

        <filter id={ids.shadow} x="-22%" y="-22%" width="144%" height="156%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.2" floodColor="#061733" floodOpacity="0.52" />
        </filter>

        <filter id={ids.activeShadow} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#ffbe3b" floodOpacity="0.65" />
          <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#061733" floodOpacity="0.58" />
        </filter>

        <linearGradient id={ids.silverFrame} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="22%" stopColor="#dce5f0" />
          <stop offset="55%" stopColor="#9aaac0" />
          <stop offset="85%" stopColor="#66778f" />
          <stop offset="100%" stopColor="#aebcd0" />
        </linearGradient>

        <linearGradient id={ids.goldFrame} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9d6" />
          <stop offset="25%" stopColor="#ffd86b" />
          <stop offset="62%" stopColor="#e59a1a" />
          <stop offset="88%" stopColor="#a86406" />
          <stop offset="100%" stopColor="#f5be49" />
        </linearGradient>

        <linearGradient id={ids.blueFace} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#286ad0" />
          <stop offset="48%" stopColor="#164694" />
          <stop offset="100%" stopColor="#0b2659" />
        </linearGradient>

        <linearGradient id={ids.poiFace} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2562c2" />
          <stop offset="50%" stopColor="#143f87" />
          <stop offset="100%" stopColor="#0a224f" />
        </linearGradient>

        <linearGradient id={ids.activeFace} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#317bf0" />
          <stop offset="50%" stopColor="#1952ad" />
          <stop offset="100%" stopColor="#0d2c68" />
        </linearGradient>

        <linearGradient id={ids.glass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>

        <linearGradient id={ids.post} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#56667a" />
          <stop offset="32%" stopColor="#eef4fb" />
          <stop offset="68%" stopColor="#97a7bc" />
          <stop offset="100%" stopColor="#48576a" />
        </linearGradient>

        <linearGradient id={ids.goldPost} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9b5f08" />
          <stop offset="35%" stopColor="#fff0b3" />
          <stop offset="70%" stopColor="#e09b22" />
          <stop offset="100%" stopColor="#804b04" />
        </linearGradient>

        <radialGradient id={ids.pokeRed} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ff7469" />
          <stop offset="42%" stopColor="#e82121" />
          <stop offset="85%" stopColor="#b00d0d" />
          <stop offset="100%" stopColor="#7d0707" />
        </radialGradient>

        <linearGradient id={ids.pokeWhite} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#e2e9f2" />
          <stop offset="100%" stopColor="#b7c4d6" />
        </linearGradient>
      </defs>

      <rect width={mapWidth} height={mapHeight} rx="18" fill="var(--map-water, #0b5aa6)" />
      <image
        href={`${BASE}art/${image}-map.webp`}
        width={mapWidth}
        height={mapHeight}
        preserveAspectRatio="none"
        clipPath={`url(#${ids.clip})`}
      />
      <rect
        width={mapWidth}
        height={mapHeight}
        rx="18"
        fill="none"
        stroke="rgba(255, 255, 255, 0.24)"
        strokeWidth="2"
        pointerEvents="none"
      />

      {markers.map((t) => {
        const active = !compact && selected === t.id;
        const isRoute = t.kind === 'route';
        const isMajor = t.kind === 'city' || t.kind === 'league';
        const lines =
          Array.isArray(t.plaque) && t.plaque.length ? t.plaque : [t.name.toUpperCase()];

        if (isRoute) {
          const w = 56;
          const h = 43;
          const postH = 8;
          const yTop = -postH - h;
          const border = 3.5;

          return (
            <g
              key={t.id}
              className={`map-town route-marker ${active ? 'selected' : ''}`}
              role={compact ? undefined : 'button'}
              tabIndex={compact ? undefined : 0}
              aria-label={badges?.[t.id] ? `${t.name} · ${badges[t.id]} não capturados` : t.name}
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
                x={-w / 2 - 4}
                y={yTop - 4}
                width={w + 8}
                height={h + postH + 10}
                fill="transparent"
              />
              <ellipse cx="0" cy="0" rx="10" ry="3.8" fill="#06162e" opacity="0.44" />
              {active && (
                <>
                  <ellipse cx="0" cy="0" rx="18" ry="6.8" fill="#ffc43d" opacity="0.34" />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="21"
                    ry="8"
                    fill="none"
                    stroke="#ffe17d"
                    strokeWidth="2"
                  />
                </>
              )}
              <g className="plaque-visual">
                <ellipse
                  cx="0"
                  cy="-1"
                  rx="6"
                  ry="2.4"
                  fill={active ? '#d89216' : '#6c7d93'}
                  stroke="#1c2a3d"
                  strokeWidth="1"
                />
                <rect
                  x="-3.6"
                  y={-postH - 3}
                  width="7.2"
                  height={postH + 2.2}
                  rx="1.8"
                  fill={`url(#${active ? ids.goldPost : ids.post})`}
                  stroke="#1c2a3d"
                  strokeWidth="1"
                />
                <g filter={`url(#${active ? ids.activeShadow : ids.shadow})`}>
                  <rect
                    className="route-dot"
                    x={-w / 2}
                    y={yTop}
                    width={w}
                    height={h}
                    rx="11"
                    fill={`url(#${active ? ids.goldFrame : ids.silverFrame})`}
                    stroke={active ? '#5e3400' : '#1b2b40'}
                    strokeWidth="1.3"
                  />
                  <rect
                    x={-w / 2 + border}
                    y={yTop + border}
                    width={w - border * 2}
                    height={h - border * 2}
                    rx="8"
                    fill={`url(#${active ? ids.activeFace : ids.blueFace})`}
                    stroke="#091d42"
                    strokeWidth="1"
                  />
                  <rect
                    x={-w / 2 + border + 1}
                    y={yTop + border + 1}
                    width={w - (border + 1) * 2}
                    height={(h - (border + 1) * 2) * 0.44}
                    rx="6.5"
                    fill={`url(#${ids.glass})`}
                  />
                </g>
                <text
                  x="0"
                  y={yTop + 15.5}
                  textAnchor="middle"
                  fontSize="9.2"
                  fontWeight="800"
                  letterSpacing="0.5"
                  fill="#ffffff"
                  stroke="#081a3a"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {lines[0]}
                </text>
                <text
                  x="0"
                  y={yTop + 34}
                  textAnchor="middle"
                  fontSize="17.5"
                  fontWeight="900"
                  fill="#ffffff"
                  stroke="#081a3a"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {lines[1]}
                </text>
              </g>
              {badges && <MissingBadge count={badges[t.id]} x={w / 2 - 2} y={yTop + 1} />}
            </g>
          );
        }

        const topText = lines[0] || '';
        const botText = lines[1] || '';
        const h = isMajor ? 48 : 41;
        const postH = isMajor ? 10 : 8.5;
        const rRight = isMajor ? 14 : 12;
        const border = isMajor ? 3.7 : 3.3;
        const topSize = isMajor ? 10.2 : 8.8;
        const botSize = isMajor ? 13.0 : 11.1;
        const textWidth = Math.max(
          topText.length * (topSize * 0.68),
          botText.length * (botSize * 0.69),
        );
        const w = Math.round(Math.max(isMajor ? 146 : 128, h + textWidth + (isMajor ? 22 : 18)));
        const yTop = -postH - h;
        const cy = yTop + h / 2;
        const ballCx = -w / 2 + h / 2;
        const ballR = isMajor ? 16.6 : 14.0;
        const textCx = (-w / 2 + h + 2 + (w / 2 - 8)) / 2;

        const outerD = plaquePath(-w / 2, yTop, w, h, rRight);
        const innerD = plaquePath(
          -w / 2 + border,
          yTop + border,
          w - border * 2,
          h - border * 2,
          Math.max(7, rRight - border),
        );
        const shineH = (h - (border + 1) * 2) * 0.45;

        return (
          <g
            key={t.id}
            className={`map-town ${isMajor ? 'city-plaque' : 'poi-plaque'} ${active ? 'selected' : ''}`}
            role={compact ? undefined : 'button'}
            tabIndex={compact ? undefined : 0}
            aria-label={badges?.[t.id] ? `${t.name} · ${badges[t.id]} não capturados` : t.name}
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
              x={-w / 2 - 4}
              y={yTop - 4}
              width={w + 8}
              height={h + postH + 10}
              fill="transparent"
            />
            <ellipse
              cx="0"
              cy="0"
              rx={isMajor ? 14 : 11.5}
              ry={isMajor ? 4.8 : 4}
              fill="#06162e"
              opacity="0.44"
            />
            {active && (
              <>
                <ellipse cx="0" cy="0" rx="22" ry="8" fill="#ffc43d" opacity="0.34" />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="26"
                  ry="9.5"
                  fill="none"
                  stroke="#ffe17d"
                  strokeWidth="2.2"
                />
              </>
            )}
            <g className="plaque-visual">
              <ellipse
                cx="0"
                cy="-1"
                rx={isMajor ? 7 : 6}
                ry="2.6"
                fill={active ? '#d89216' : '#6c7d93'}
                stroke="#1c2a3d"
                strokeWidth="1"
              />
              <rect
                x={isMajor ? -4.2 : -3.6}
                y={-postH - 3}
                width={isMajor ? 8.4 : 7.2}
                height={postH + 2.2}
                rx="2"
                fill={`url(#${active ? ids.goldPost : ids.post})`}
                stroke="#1c2a3d"
                strokeWidth="1"
              />
              <g filter={`url(#${active ? ids.activeShadow : ids.shadow})`}>
                <path
                  className="city-marker"
                  d={outerD}
                  fill={`url(#${active ? ids.goldFrame : ids.silverFrame})`}
                  stroke={active ? '#5e3400' : '#1b2b40'}
                  strokeWidth="1.35"
                />
                <path
                  d={innerD}
                  fill={`url(#${active ? ids.activeFace : isMajor ? ids.blueFace : ids.poiFace})`}
                  stroke="#091d42"
                  strokeWidth="1"
                />
                <rect
                  x={ballCx}
                  y={yTop + border + 1}
                  width={w / 2 - ballCx - border - 3}
                  height={shineH}
                  rx="6"
                  fill={`url(#${ids.glass})`}
                />
              </g>

              {/* 3D Pokéball emblem */}
              <g aria-hidden="true">
                <circle
                  cx={ballCx + 0.8}
                  cy={cy + 1.4}
                  r={ballR + 0.8}
                  fill="#051329"
                  opacity="0.52"
                />
                <circle cx={ballCx} cy={cy} r={ballR} fill={`url(#${ids.pokeWhite})`} />
                <path
                  d={`M ${ballCx - ballR} ${cy} A ${ballR} ${ballR} 0 0 1 ${ballCx + ballR} ${cy} Z`}
                  fill={`url(#${ids.pokeRed})`}
                />
                <ellipse
                  cx={ballCx - ballR * 0.34}
                  cy={cy - ballR * 0.44}
                  rx={ballR * 0.33}
                  ry={ballR * 0.16}
                  transform={`rotate(-30 ${ballCx - ballR * 0.34} ${cy - ballR * 0.44})`}
                  fill="#ffffff"
                  opacity="0.68"
                />
                <line
                  x1={ballCx - ballR}
                  y1={cy}
                  x2={ballCx + ballR}
                  y2={cy}
                  stroke="#161f2c"
                  strokeWidth={ballR * 0.19}
                />
                <circle
                  cx={ballCx}
                  cy={cy}
                  r={ballR}
                  fill="none"
                  stroke="#161f2c"
                  strokeWidth={ballR * 0.13}
                />
                <circle cx={ballCx} cy={cy} r={ballR * 0.35} fill="#161f2c" />
                <circle cx={ballCx} cy={cy} r={ballR * 0.22} fill="#ffffff" />
                <circle
                  cx={ballCx}
                  cy={cy}
                  r={ballR * 0.12}
                  fill="none"
                  stroke="#aebcd0"
                  strokeWidth="0.7"
                />
              </g>

              {botText ? (
                <>
                  <text
                    x={textCx}
                    y={cy - (isMajor ? 4.2 : 3.4)}
                    textAnchor="middle"
                    fontSize={topSize}
                    fontWeight="800"
                    letterSpacing="0.45"
                    fill="#eaf2ff"
                    stroke="#081a3a"
                    strokeWidth="2.3"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  >
                    {topText}
                  </text>
                  <text
                    x={textCx}
                    y={cy + (isMajor ? 11.2 : 9.6)}
                    textAnchor="middle"
                    fontSize={botSize}
                    fontWeight="900"
                    letterSpacing="0.35"
                    fill="#ffffff"
                    stroke="#081a3a"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  >
                    {botText}
                  </text>
                </>
              ) : (
                <text
                  x={textCx}
                  y={cy + 4.5}
                  textAnchor="middle"
                  fontSize={botSize}
                  fontWeight="900"
                  letterSpacing="0.35"
                  fill="#ffffff"
                  stroke="#081a3a"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {topText}
                </text>
              )}
            </g>
            {badges && <MissingBadge count={badges[t.id]} x={w / 2 - 4} y={yTop + 1} />}
          </g>
        );
      })}
    </svg>
  );
}
