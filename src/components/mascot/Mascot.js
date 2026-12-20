// The U/CEED Labs mascot: a pencil shaving with glasses, redrawn from the
// original artwork as separate parts, so every joint can move.
//
//   <Mascot pose="wave" className="w-40" />        on its own
//   <MascotFigure pose="run" x={90} y={40} scale={0.8} />  inside an <svg>
//
//   pose    thumbsUp, wave, point, walk, run, jump, worried… (poses.js), or an object
//   arms    replaces one or both arms of the pose: { r: { … } }
//   look    [x, y]: where the eyes look, up to about 4 each way
//   mouth   smile, oh, worried (also raises the brows and sweats)
//   tilt    leans the whole body, in degrees
//   halo    white sticker edge, for dark backgrounds (its width)
//   still   no movement
// Movements live in globals.css ("Mascot"); they stop for "reduce motion".

import { HANDS } from "./hands";
import { POSES } from "./poses";

const BLACK = "var(--color-ink)";
const ORANGE = "var(--color-orange)";
const WOOD = "#fdd9a0";
const GRAPHITE = "#464646";
const CREASE = "#98948e";
const LINE = 4.6;

const SHOULDER = { l: [74, 159], r: [207.3, 132.7] };
const HIP = { l: [121.5, 192], r: [146, 192] };

const OUTLINE =
  "M132 29.6L153.3 51.6 177.7 43.2 185.7 68.7 210.8 71.6 209.6 94.8 229 102 219.4 112.6 228 118 195 149.8 136.5 208.8 100 184.6 50 152 22.3 136.4 39.4 120.8 29.6 104.6 51.8 95.2 51 70.8 77.6 69 85.9 43.2 110.7 51.6z";
const FACE =
  "M132 44L150.4 63.4 171 56.4 177.7 77.4 199.8 80.8 199 101.4 215 107 210.4 115.8 212.8 121.4 138 196 39.8 134.4 50.6 122.8 43.6 108.6 62.4 100.8 62.4 80.2 85.6 77.8 92.2 56.4 113 63.8z";
const SHOE =
  "M102 231.2C98 229.5 95.5 233 95.2 237.4 80 236.5 63.5 245 62.3 261 62 265.5 64.5 266.5 67.5 267 83 269.8 104 268.5 121 265.3 122.6 264.9 122.9 263.5 122.9 262 123.3 254 122 247 119.3 241.6 121.3 238 120.3 234 117.5 233.2 112 233.5 107 233 102 231.2z";

// Every part is drawn by one of these two. In the halo pass they draw the
// same shape in white and a little wider.
const solid = (halo, fill, width = LINE) =>
  halo ? { fill: "#fff", stroke: "#fff", strokeWidth: width + halo * 2 } : { fill, stroke: BLACK, strokeWidth: width };
const stroke = (halo, width, color = BLACK) =>
  halo ? { fill: "none", stroke: "#fff", strokeWidth: width + halo * 2 } : { fill: "none", stroke: color, strokeWidth: width };

function Arm({ side, arm, halo }) {
  const [upper, fore, hand] = arm.angles;
  const [a, b] = arm.size ?? [14, 12];
  const [x, y] = SHOULDER[side];
  const glove = HANDS[arm.hand];
  return (
    <g data-part={`${side}-arm`} transform={`translate(${x} ${y}) rotate(${upper})`}>
      <g className={`m-arm m-arm-${side}`}>
        <path d={`M0 0H${a}`} {...stroke(halo, 16)} />
        <g data-part={`${side}-forearm`} transform={`translate(${a} 0) rotate(${fore - upper})`}>
          <g className={`m-fore m-fore-${side}`}>
            <path d={`M0 0H${b}`} {...stroke(halo, 16)} />
            <g data-part={`${side}-hand`} transform={`translate(${b} 0) rotate(${hand - fore})${arm.flip ? " scale(1 -1)" : ""}`}>
              <g className={`m-hand m-hand-${side}`}>
                {arm.holds && arm.holds(halo)}
                <g transform={glove.at}>
                  <path d={glove.shape} {...solid(halo, "#fff", 4.4)} />
                  {!halo && <path d={glove.crease} {...stroke(0, 4)} />}
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function Leg({ side, leg, halo }) {
  const [thigh, shin, foot] = leg.angles;
  const [x, y] = HIP[side];
  const half = 18.5;
  return (
    <g data-part={`${side}-leg`} transform={`translate(${x} ${y}) rotate(${thigh})`}>
      <g className={`m-leg m-leg-${side}`}>
        <g data-part={`${side}-shin`} transform={`translate(${half} 0) rotate(${shin - thigh})`}>
          <g className={`m-shin m-shin-${side}`}>
            <g data-part={`${side}-foot`} transform={`translate(${half} 0) rotate(${foot - shin})${leg.foot === "right" ? " scale(-1 1)" : ""}`}>
              <g className={`m-foot m-foot-${side}`}>
                <g transform="translate(-111.6 -227.7)">
                  <path d={SHOE} {...solid(halo, "#fff")} />
                  {!halo && (
                    <>
                      <path d="M65 257.8C83 260.8 104 259.3 120.6 256M84.5 241.8C92 243.6 96.6 249 96.6 257.6M97.4 239.8L101.4 242.2" {...stroke(0, 3.2, CREASE)} />
                      <path d={SHOE} {...stroke(0, LINE)} />
                    </>
                  )}
                </g>
              </g>
            </g>
            <path d={`M0 0H${half}`} {...stroke(halo, 15.6)} />
          </g>
        </g>
        <path d={`M0 0H${half}`} {...stroke(halo, 15.6)} />
      </g>
    </g>
  );
}

function Body({ look, mouth }) {
  return (
    <>
      <path d={OUTLINE} fill={ORANGE} />
      <path d={FACE} fill={WOOD} />
      <g data-part="graphite">
        <path d="M135.6 165L158.6 187 136.5 208.8 113 194z" fill={GRAPHITE} />
        <path d="M114.4 191.8L135.6 166.6 156.6 186.4" fill="none" stroke="#1d1e1d" strokeWidth="3.4" strokeLinejoin="miter" />
      </g>
      <path d={OUTLINE} {...stroke(0, 5)} />
      <g data-part="face" className="m-face">
        <g data-part="eyes" transform={`translate(${look[0]} ${look[1]})`} fill={BLACK}>
          <ellipse className="m-eye" cx="117.4" cy="106.5" rx="5.6" ry="7.7" />
          <ellipse className="m-eye" cx="153.5" cy="105" rx="5.6" ry="7.7" />
        </g>
        <g data-part="glasses" {...stroke(0, 4.2)}>
          <ellipse cx="112.3" cy="105.6" rx="20.1" ry="21.2" />
          <ellipse cx="158.8" cy="103.5" rx="19.8" ry="21.1" />
          <path strokeWidth="5" d="M132.6 103.9H138.8M78.6 107.6L91.6 106M179.4 101.8L185.4 100.8" />
        </g>
        <g data-part="mouth">
          {mouth === "worried" ? (
            <>
              <path d="M118 150C118 137 127 132 136 132S153 136 154 147C143 143 130 145 118 150z" {...solid(0, "#fff", 4)} />
              <path d="M127 136.5V146M136 133.5V144M145 134.5V144" {...stroke(0, 2.6)} />
              <path d="M97 81L115 73M155 71L174 78" {...stroke(0, 5)} />
              <path className="m-sweat" d="M62 30C68 38 71 43 71 48A8.5 8.5 0 0 1 54 48C54 43 57 38 62 30z" {...solid(0, "#fff", 3.6)} />
            </>
          ) : mouth === "oh" ? (
            <ellipse cx="136" cy="142" rx="8" ry="9" fill={BLACK} />
          ) : (
            <>
              <path d="M119.8 134.4C130 136.4 142 136.2 152.2 132.8 153 145 147.4 152.8 136 152.8 126 152.6 120.8 145 119.8 134.4z" {...solid(0, BLACK, 4)} />
              <path d="M125.6 145.2C130.6 140.4 139.6 140.6 145.4 147 140.6 153 130.6 152.8 125.6 145.2z" fill="#fd7923" />
            </>
          )}
        </g>
      </g>
    </>
  );
}

function Figure({ pose, arms, look, mouth, halo = 0 }) {
  return (
    <g className="m-all" stroke="none" strokeLinecap="round" strokeLinejoin="round">
      <g data-part="legs">
        <Leg side="l" leg={pose.legs.l} halo={halo} />
        <Leg side="r" leg={pose.legs.r} halo={halo} />
      </g>
      <g className="m-body">
        <g data-part="body">{halo ? <path d={OUTLINE} {...solid(halo, "#fff", 5)} /> : <Body look={look} mouth={mouth} />}</g>
        <Arm side="l" arm={arms.l} halo={halo} />
        <Arm side="r" arm={arms.r} halo={halo} />
      </g>
    </g>
  );
}

export function MascotFigure({ pose = "thumbsUp", arms, look = [0, 0], mouth = "smile", x = 0, y = 0, scale = 1, tilt = 0, flip = false, halo = 0, still = false, move }) {
  const base = typeof pose === "string" ? POSES[pose] : pose;
  const figure = { pose: base, arms: { ...base.arms, ...arms }, look, mouth };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})${flip ? " translate(-264 0)" : ""}${tilt ? ` rotate(${tilt} 134 190)` : ""}`}>
      <g className="mascot" data-move={still ? "still" : (move ?? base.move)}>
        {halo > 0 && <Figure {...figure} halo={halo} />}
        <Figure {...figure} />
      </g>
    </g>
  );
}

export default function Mascot({ className = "", title, shadow = true, ...figure }) {
  return (
    <svg viewBox="0 0 282 298" className={`block overflow-visible ${className}`} {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      {shadow && <ellipse data-part="shadow" cx="132" cy="265" rx="98" ry="12" fill="#e8e6e5" />}
      <MascotFigure {...figure} />
      {(figure.pose ?? "thumbsUp") === "thumbsUp" && (
        <path data-part="sparks" d="M201.4 14.4L207.2 30.4M230 10L224.2 30.2M253 28.4L238.4 39.4" fill="none" stroke={figure.halo ? "#fff" : BLACK} strokeWidth="5" strokeLinecap="round" />
      )}
    </svg>
  );
}
