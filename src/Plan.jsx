import React, { useState, lazy, Suspense } from "react";
import { Box, SquareDashed, Download } from "lucide-react";
import { layout, sketch } from "./model";

const Model = lazy(() => import("./Model"));
const wood = "#bb8c63",
  white = "#fffdf6",
  ink = "#393e32";
function Fixture({ item: { type, x, y, width: w, depth: d }, fresh }) {
  let body;
  switch (type) {
    case "shower":
      body = (
        <>
          <rect width={w} height={d} fill={fresh ? "url(#tile)" : "#deded6"} />
          <path d={`M0 4V${d - 4}`} stroke="#a8bbc0" strokeWidth="2" />
          <circle cx={w - 10} cy={d / 2} r="2" fill={white} />
          <text x={w / 2} y={d / 2 - 2}>
            SHOWER
          </text>
          <text x={w / 2} y={d / 2 + 6}>
            {w} × ~{d}″
          </text>
        </>
      );
      break;
    case "wc":
      body = (
        <>
          <rect width="8" height={d} rx="1" />
          <rect x="8" y="2" width="20" height="14" rx="7" />
        </>
      );
      break;
    case "vanity":
      body = (
        <>
          <rect width={w} height={d} fill={wood} />
          <rect x="1" y="1" width={w - 2} height={d - 2} rx="1" />
          <rect
            x="5"
            y={d / 2 - 9}
            width="12"
            height="18"
            rx="2"
            fill="#e8e3d6"
          />
          <circle cx="3" cy={d / 2} r="1" />
        </>
      );
      break;
    case "bed":
      body = (
        <>
          <rect width={w} height={d} rx="2" />
          <rect x={w - 4} width="4" height={d} fill={wood} />
          {[5, 35].map((v) => (
            <rect
              key={v}
              x={w - 23}
              y={v}
              width="15"
              height="26"
              rx="4"
              fill="#eee8db"
            />
          ))}
          <rect x="1" y="1" width="52" height={d - 2} rx="2" fill="#f7f2e8" />
          <rect x="9" y="-1" width="15" height={d + 2} fill="#87906e" />
          <path d={`M47 2v${d - 4}`} />
          <text transform="translate(37 33) rotate(-90)">QUEEN</text>
        </>
      );
      break;
    case "tub":
      body = (
        <>
          <rect width={w} height={d} rx="6" />
          <rect
            x="4"
            y="4"
            width={w - 8}
            height={d - 8}
            rx="8"
            fill="#dce4e1"
          />
          <text x="16" y="31">
            TUB
          </text>
        </>
      );
      break;
    case "ladder":
      body = (
        <>
          <rect width={w} height={d} fill="#e5d3b7" />
          {[5, 11, 17].map((v) => (
            <path key={v} d={"M0 " + v + "h18"} />
          ))}
        </>
      );
      break;
    case "stand":
      body = (
        <>
          <rect width={w} height={d} rx="1" />
          <circle cx={w / 2} cy={d / 2} r="6" fill="#e0c08f" />
        </>
      );
      break;
    default:
      body = (
        <>
          <rect width={w} height={d} fill={wood} />
          {type === "dresser" && (
            <text transform="translate(10 31) rotate(-90)">DRESSER</text>
          )}
          {type === "reach" && (
            <text x="47" y="14">
              100″ REACH-IN
            </text>
          )}
        </>
      );
  }
  return (
    <g
      transform={`translate(${x} ${y})`}
      strokeWidth=".55"
      stroke="#847767"
      fill={white}
    >
      {body}
    </g>
  );
}
function Dimension({ x, y, length, label, vertical = false }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${vertical ? -90 : 0})`}
      stroke="#8c826d"
      strokeWidth=".48"
    >
      <path d={`M0 0h${length}M0 -3v6 M${length} -3v6`} />
      <text x={length / 2} y="-3">
        {label}
      </text>
    </g>
  );
}
function Drawing({ plan, light }) {
  const { w, y, s, end, doors, items, walls, tub, existing, choice, walk } =
    plan;
  return (
    <svg
      className="drawing"
      role="img"
      aria-label="Suite plan with the entry at the bottom"
      viewBox={`-33 -28 ${w + 66} ${end + 59}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>
        {
          ".drawing text {font: 5.4px Arial,sans-serif;fill:#303327;stroke:none;text-anchor:middle;letter-spacing:.15px}"
        }
      </style>
      <defs>
        <pattern
          id="boards"
          width="10"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="60" fill="#efe2cd" />
          <path
            d="M0 0v60M5 0v60M0 4h5M5 35h5"
            stroke="#d7c4a8"
            strokeWidth=".32"
          />
        </pattern>
        <pattern id="tile" width="7" height="7" patternUnits="userSpaceOnUse">
          <rect
            width="7"
            height="7"
            fill={light ? "#b8dcda" : "#b9c6ac"}
            stroke="#edece2"
            strokeWidth=".6"
          />
        </pattern>
      </defs>
      <rect width={w} height={end} fill="url(#boards)" />
      <rect width={w} height={sketch.bath} fill="#f6f3eb" />
      {!tub && (
        <>
          <rect
            x={sketch.lane}
            y={s}
            width={w - sketch.lane}
            height={sketch.bath - s}
            fill="url(#boards)"
          />
          {!existing && (
            <path
              d="M75 64h51v44"
              stroke="#c49a70"
              strokeWidth="16"
              fill="none"
            />
          )}
          <text x="97" y="89">
            CLOSET
          </text>
        </>
      )}
      {!existing && (
        <rect
          x="41"
          y={y + 25}
          width="79"
          height="94"
          rx="2"
          fill="#d4b39b"
          stroke="#be8f73"
          strokeDasharray="1 1"
        />
      )}
      {walls.map(([x, y, width, height], i) => (
        <rect key={i} {...{ x, y, width, height }} fill={ink} />
      ))}
      <path
        d={`M26 -2.5h30M-2.5 ${end - 34}v24`}
        stroke="#a6bec1"
        strokeWidth="4"
      />
      {doors.map(([pos, width], i) => (
        <g key={i}>
          {!existing && (
            <path
              d={`M${i ? pos + width : pos} ${y - 2.25}h${i ? width : -width}`}
              stroke={white}
              strokeWidth="1.3"
              strokeDasharray="3 1"
            />
          )}
          <text x={pos + width / 2} y={y + 8}>
            {width}″
          </text>
        </g>
      ))}
      {items.map((item, i) => (
        <Fixture
          key={i}
          item={item}
          fresh={choice !== "refresh" && !existing}
        />
      ))}
      <text x="44" y="60">
        BATH
      </text>
      {!existing && (
        <>
          <text transform="translate(29 83) rotate(-90)">72″ VANITY</text>
          <Dimension x={18} y={y + 79} length={walk} label={walk + "″"} />
          <text x="72" y={y + 24}>
            BEDROOM
          </text>
        </>
      )}
      {existing && (
        <>
          <text x="70" y={y + 76}>
            BEDROOM
          </text>
          <text x="73" y={y + 31}>
            LADDER
          </text>
        </>
      )}
      {tub && (
        <rect
          x="119"
          y={end - 24}
          width="19"
          height={-plan.spare}
          fill="#ce4b2e"
        />
      )}
      <Dimension x="0" y="-14" length={w} label={w + "″"} />
      <Dimension
        x="-15"
        y={end}
        length={sketch.bed}
        vertical
        label={sketch.bed + "″"}
      />
      <Dimension
        x="-15"
        y={sketch.bath}
        length={sketch.bath}
        vertical
        label={sketch.bath + "″"}
      />
      <text transform={`translate(${w + 16} 57) rotate(90)`}>
        {plan.loft ? "LOFT ABOVE · EXTENT TBD" : "LOFT REMOVED"}
      </text>
      <text x="22" y={end + 16}>
        ↑ ENTRY
      </text>
      <text x={w - 26} y={end + 16}>
        STUDY ONLY
      </text>
    </svg>
  );
}
export function Plan({ choice, light }) {
  const [three, setThree] = useState(false);
  const plan = layout(choice);
  function save() {
    const svg = document.querySelector(".drawing").cloneNode(true);
    svg.setAttribute("width", 816);
    svg.setAttribute("height", Math.ceil(svg.viewBox.baseVal.height * 4));
    const a = document.createElement("a");
    a.href =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(svg));
    a.download = "astra-" + choice + ".svg";
    a.click();
  }
  return (
    <div className="plan-card">
      <div className="plan-tools">
        <div className="switch">
          <button aria-pressed={!three} onClick={() => setThree(false)}>
            <SquareDashed />
            2D plan
          </button>
          <button aria-pressed={three} onClick={() => setThree(true)}>
            <Box />
            3D view
          </button>
        </div>
        {!three && (
          <button className="circle" aria-label="Download plan" onClick={save}>
            <Download />
          </button>
        )}
      </div>
      {three ? (
        <Suspense fallback={<p>Building model…</p>}>
          <Model choice={choice} light={light} />
        </Suspense>
      ) : (
        <Drawing plan={plan} light={light} />
      )}
      <small>
        {three
          ? "Drag to orbit · Scroll or pinch to zoom · Walls cut away"
          : "Blue marks show approximate windows. Entry position assumed."}
      </small>
    </div>
  );
}
