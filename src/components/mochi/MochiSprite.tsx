"use client";

import type { MochiMode } from "@/components/mochi/useMochiPhysics";

const C = {
  fur: "#EB9A50",
  furLight: "#F6B877",
  furDark: "#C97A38",
  outline: "#3A2315",
  cream: "#F8EAD0",
  creamShade: "#E6CDA6",
  eye: "#F6C15A",
  pupil: "#241610",
  pink: "#EE9A9B",
  inner: "#D9776F",
  mouth: "#7A4A30",
  highlight: "#FFF7E6",
};

const LEG_STYLE = {
  transformBox: "fill-box",
  transformOrigin: "50% 6%",
} as const;

const PAW_STYLE = {
  transformBox: "fill-box",
  transformOrigin: "88% 90%",
} as const;

function Leg({ name, x, tone }: { name: string; x: number; tone: string }) {
  return (
    <g data-leg={name} style={LEG_STYLE}>
      <rect x={x} y={78} width={12} height={24} fill={tone} />
      <rect x={x - 1} y={96} width={14} height={7} rx={2} fill={C.cream} />
      <rect x={x + 3} y={99} width={2} height={4} fill={C.creamShade} />
      <rect x={x + 7} y={99} width={2} height={4} fill={C.creamShade} />
    </g>
  );
}

export function MochiSprite({ mode }: { mode: MochiMode }) {
  const asleep = mode === "sleep";
  const happy = mode === "happy";
  const surprised = mode === "surprised";
  const playing = mode === "play";

  return (
    <svg viewBox="0 0 132 112" width="100%" height="100%" aria-hidden="true" focusable="false">
      {/* tail: long curved tail, rounded cream tip, attached at the rump */}
      <g data-tail className="m-tail">
        <path
          d="M52 88 C 40 90 31 82 28 70 C 25 58 28 46 36 38 C 42 32 47 30 50 27"
          fill="none"
          stroke={C.outline}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M52 88 C 40 90 31 82 28 70 C 25 58 28 46 36 38 C 42 32 47 30 50 27"
          fill="none"
          stroke={C.fur}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d="M46 30.5 L49.5 27.5"
          stroke={C.cream}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx="49.5" cy="27.5" r="4.5" fill={C.cream} />
        <path
          d="M47 30 L50 28"
          stroke={C.creamShade}
          strokeWidth={2}
          strokeLinecap="round"
          opacity="0.7"
        />
        <path d="M23.5 69 L31 67" stroke={C.furDark} strokeWidth={3} strokeLinecap="round" />
        <path d="M24.5 55 L32 53" stroke={C.furDark} strokeWidth={3} strokeLinecap="round" />
      </g>

      {/* back legs */}
      <Leg name="bl" x={44} tone={C.furDark} />
      <Leg name="br" x={59} tone={C.fur} />

      <g data-body className="m-body-group">
        {/* body */}
        <path
          d="M48 56 L92 56 L96 60 L96 88 L92 92 L48 92 L44 88 L44 60 Z"
          fill={C.fur}
          stroke={C.outline}
          strokeWidth={3}
        />
        <rect x="46" y="66" width="4" height="16" fill={C.furDark} opacity="0.45" />
        <rect x="64" y="58" width="4" height="6" fill={C.furDark} />
        <rect x="72" y="58" width="4" height="6" fill={C.furDark} />

        {/* chest fluff */}
        <path d="M61 64 L87 64 L89 82 L83 90 L65 90 L59 82 Z" fill={C.cream} />
        <rect x="62" y="85" width="22" height="4" fill={C.creamShade} opacity="0.8" />
        <path d="M63 64 L67 60 L71 64 L75 60 L79 64 L83 61 L85 64 Z" fill={C.cream} />

        {/* ears (behind the skull so the bases tuck in) */}
        <polygon points="56,17 59,3 75,15" fill={C.fur} stroke={C.outline} strokeWidth={3} />
        <polygon points="60,14 61,6 71,13" fill={C.furLight} />
        <polygon points="62,12 63,8 68,12" fill={C.inner} />
        <polygon points="89,15 105,3 108,17" fill={C.fur} stroke={C.outline} strokeWidth={3} />
        <polygon points="93,13 103,6 106,14" fill={C.furLight} />
        <polygon points="96,11 102,9 104,13" fill={C.inner} />

        {/* head */}
        <path
          d="M62 12 L102 12 L108 18 L108 46 L102 52 L62 52 L56 46 L56 18 Z"
          fill={C.fur}
          stroke={C.outline}
          strokeWidth={3}
        />

        {/* forehead stripes + cheek tufts */}
        <rect x="76" y="13" width="4" height="7" fill={C.furDark} />
        <rect x="84" y="13" width="4" height="7" fill={C.furDark} />
        <rect x="92" y="13" width="4" height="4" fill={C.furDark} />
        <polygon points="56,38 50,34 56,31" fill={C.fur} />
        <polygon points="108,38 114,34 108,31" fill={C.fur} />

        {/* muzzle */}
        <rect x="71" y="38" width="22" height="14" rx="6" fill={C.cream} />
        <rect x="74" y="48" width="18" height="3" rx="1.5" fill={C.creamShade} opacity="0.8" />
        <rect x="58" y="42" width="5" height="3" rx="1.5" fill={C.pink} opacity="0.45" />
        <rect x="99" y="42" width="5" height="3" rx="1.5" fill={C.pink} opacity="0.45" />

        {/* eyes */}
        {asleep ? (
          <g className="m-eyes">
            <path d="M64 33 Q71 38 78 33" stroke={C.pupil} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M86 33 Q93 38 100 33" stroke={C.pupil} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M63 35 L60 33" stroke={C.pupil} strokeWidth={2} strokeLinecap="round" />
            <path d="M101 35 L104 33" stroke={C.pupil} strokeWidth={2} strokeLinecap="round" />
          </g>
        ) : happy ? (
          <g className="m-eyes">
            <path d="M64 35 Q71 27 78 35" stroke={C.pupil} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M86 35 Q93 27 100 35" stroke={C.pupil} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g data-eyes className="m-eyes">
            <rect x="63" y="24" width="16" height="17" rx="4" fill={C.outline} />
            <rect x="65" y="26" width="12" height="13" rx="3" fill={C.eye} />
            <g data-pupil="l">
              <rect x="68" y="28" width="6" height="9" rx="2" fill={C.pupil} />
              <rect x="69" y="29" width="2" height="2" fill={C.highlight} />
            </g>

            <rect x="85" y="24" width="16" height="17" rx="4" fill={C.outline} />
            <rect x="87" y="26" width="12" height="13" rx="3" fill={C.eye} />
            <g data-pupil="r">
              <rect x="90" y="28" width="6" height="9" rx="2" fill={C.pupil} />
              <rect x="91" y="29" width="2" height="2" fill={C.highlight} />
            </g>

            {surprised ? (
              <>
                <rect x="65" y="19" width="12" height="2.5" rx="1" fill={C.pupil} opacity="0.4" />
                <rect x="87" y="19" width="12" height="2.5" rx="1" fill={C.pupil} opacity="0.4" />
              </>
            ) : null}
          </g>
        )}

        {/* nose + mouth */}
        <path d="M79 40 L86 40 L82.5 44 Z" fill={C.pink} />
        <rect x="81" y="40" width="4" height="1.5" fill={C.inner} opacity="0.7" />

        {happy || playing ? (
          <g>
            <path d="M76 46 Q82.5 53 89 46 Z" fill={C.mouth} />
            <path d="M80 49 Q82.5 52 85 49 Z" fill={C.pink} />
          </g>
        ) : surprised ? (
          <rect x="79.5" y="46" width="6" height="6" rx="3" fill={C.mouth} />
        ) : asleep ? (
          <rect x="80.5" y="46" width="4" height="2" rx="1" fill={C.mouth} />
        ) : (
          <g stroke={C.mouth} strokeWidth={1.6} fill="none" strokeLinecap="round">
            <path d="M82.5 44 L82.5 47" />
            <path d="M82.5 47 Q78.5 51 77 47" />
            <path d="M82.5 47 Q86.5 51 88 47" />
          </g>
        )}

        {/* whiskers */}
        <g stroke={C.creamShade} strokeWidth={1.5} strokeLinecap="round">
          <path d="M54 43 L68 45" />
          <path d="M53 48 L68 49" />
          <path d="M110 43 L96 45" />
          <path d="M111 48 L96 49" />
        </g>

        {/* waving paw */}
        {mode === "wave" ? (
          <g data-paw className="m-ear" style={PAW_STYLE}>
            <rect x="95" y="58" width="14" height="9" rx="3" fill={C.cream} stroke={C.outline} strokeWidth={2.5} />
            <rect x="97" y="60" width="2" height="5" fill={C.creamShade} />
            <rect x="102" y="60" width="2" height="5" fill={C.creamShade} />
            <rect x="97" y="63" width="10" height="18" rx="4" fill={C.fur} stroke={C.outline} strokeWidth={2.5} />
            <rect x="99" y="65" width="3" height="10" rx="1.5" fill={C.furLight} />
          </g>
        ) : null}
      </g>

      {/* front legs */}
      <Leg name="fl" x={78} tone={C.fur} />
      <Leg name="fr" x={91} tone={C.furLight} />

      {mode === "type" ? (
        <g data-object="keyboard">
          <rect x="58" y="97" width="58" height="9" rx="2" fill="#1B2A22" stroke={C.outline} strokeWidth={1.5} />
          <rect x="60" y="98" width="54" height="2" fill="#2E4236" />
          <rect x="66" y="102" width="44" height="2" fill="#8FAF83" opacity="0.4" />
        </g>
      ) : null}

      {playing ? (
        <g data-object="ball">
          <circle cx="112" cy="97" r="7" fill={C.pink} stroke={C.outline} strokeWidth={2} />
          <path d="M106 94 Q112 90 118 94" stroke={C.cream} strokeWidth={2} fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      ) : null}
    </svg>
  );
}
