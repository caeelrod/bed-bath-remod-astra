// Coordinates in inches, from the rear patio-side corner. Entry at +y.
export const sketch = {
  width: 138,
  bed: 148,
  bath: 114,
  partition: 4.5,
  lane: 66,
  segments: [40, 23.5, 20, 24, 30],
};
export const inferred = { closet: 62.6, shower: 47.1 };
export const products = {
  // [width, depth, height] from supplier drawings. Vanity height includes backsplash.
  bed: [66.8, 82, 46],
  stand: [33, 19, 26],
  dresser: [62, 18, 36.4],
  vanity: [72, 21.5, 37.68],
};
export const concepts = {
  refresh: [
    "A",
    "Refresh",
    "Keep the shower if its waterproofing checks out. Remove the pony wall, update fixtures and widen both openings. The tile stays, and the valve may limit a hand shower.",
  ],
  focus: [
    "A+",
    "New tile, keep the loft",
    "Rebuild the walk-in shower in place with a niche and two shower heads. Keep the closet and storage overhead. Replace the ladder with access clear of the doors.",
  ],
  vault: [
    "B",
    "Open the vault",
    "Rebuild the shower and explore carrying the bedroom vault over the bath and closet. Lose the loft storage and investigate framing, insulation and ductwork first.",
  ],
  tub: [
    "C",
    "Room for a tub",
    "Move hanging space to the bedroom and try a separate 60″ tub in place of the walk-in closet. The original furniture arrangement fails. Carry this forward only with a redesigned bedroom.",
  ],
};
export const round = (n) => Math.round(n * 10) / 10;
export function layout(choice) {
  const existing = choice === "existing",
    tub = choice === "tub";
  const { width: w, bed, bath, partition: t, lane, segments } = sketch;
  const {
    stand: [sw, sd],
    bed: [bw, bl],
    dresser: [dw, dd],
    vanity: [vw, vd],
  } = products;
  const y = bath + t,
    end = y + bed,
    s = round(bath - inferred.closet - t);
  const run = round(bw + 2 * sw),
    usable = bed - (tub ? 24 : 0);
  // Align the group flush to the partition in C to show the minimum shortfall.
  const center = y + (tub ? run : bed) / 2;
  const [first, gap, second, gap2] = segments;
  const doors = existing
    ? [
        [first, gap],
        [first + gap + second, gap2],
      ]
    : tub
      ? [[34, 30]]
      : [
          [34, 30],
          [74, 30],
        ];
  const walls = [
    [-5, -5, 5, end + 10],
    [w, -5, 5, end + 10],
    [0, -5, w, 5],
    [0, end, 5, 5],
    [37, end, w - 37, 5],
  ];
  let prev = 0;
  for (const [pos, size] of doors) {
    walls.push([prev, bath, pos - prev, t]);
    prev = pos + size;
  }
  walls.push([prev, bath, w - prev, t]);
  if (!tub)
    walls.push([lane, s, w - lane, t], [lane, s + t, t, inferred.closet]);
  const items = [];
  function place(type, x, y, width, depth) {
    items.push({ type, x, y, width, depth });
  }
  place("shower", lane, 0, w - lane, s);
  if (existing) {
    // Approximate placeholders. No product measurements assigned to existing fixtures.
    place("vanity", 0, 54, 21, 60);
    place("pony", 0, 50, 26, 4);
    place("ladder", 64, y, 18, 24);
  } else {
    place("vanity", 0, bath - vw, vd, vw);
    place("bed", w - bl, center - bw / 2, bl, bw);
    place("stand", w - sd, center - bw / 2 - sw - (tub ? 0 : 2), sd, sw);
    place("stand", w - sd, center + bw / 2 + (tub ? 0 : 2), sd, sw);
    place("dresser", 0, y + 40, dd, dw);
  }
  place("wc", 0, existing ? 20 : 15, 28, 18);
  if (tub) {
    place("tub", w - 32, bath - 60, 32, 60);
    place("reach", 38, end - 24, 100, 24);
  }
  return {
    loft: existing || choice === "refresh" || choice === "focus",
    choice,
    w,
    y,
    s,
    end,
    walls,
    items,
    doors,
    run,
    usable,
    spare: round(usable - run),
    walk: w - bl - dd,
    aisle: lane - vd,
    tub,
    existing,
  };
}

// Planning scenarios for comparison. No contractor quotes assumed.
export const lines = {
  window: ["Window installation", 2600],
  power: ["Electrical & ventilation", 2050],
  drain: ["Plumbing adjustments", 1000],
  finish: ["Walls, trim & paint", 1750],
  pockets: ["Interior pocket doors", 1200],
  floor: ["Flooring & tile outside shower", 2000],
  storage: ["Walk-in fittings", 950],
  fixture: ["Lighting & accessories", 1000],
  prep: ["Permits, tools & disposal", 1000],
  loft: ["Loft access & guard", 1200],
  reuse: ["Existing shower trim", 650],
  shower: ["Shower rebuild incl. valve & glass", 7200],
  roof: ["Loft removal & ceiling work", 2200],
  tub: ["Tub, plumbing & surround", 6700],
  closet: ["Closet removal & reach-in", 3400],
  entry: ["Entry door & finish work", 1100],
  other: ["Other costs & delivery", 0],
};
export function estimate(data, key = data.option) {
  const ids = [
    "window",
    "power",
    "drain",
    "finish",
    "pockets",
    "floor",
    key === "tub" ? "closet" : "storage",
    "fixture",
    "prep",
    key === "refresh" || key === "focus" ? "loft" : "roof",
    key === "refresh" ? "reuse" : "shower",
  ];
  if (key === "tub") ids.push("tub");
  if (data.entry) ids.push("entry");
  ids.push("other");
  const rows = ids.map((id) => {
    const [title, base] = lines[id],
      quote = data.quotes[id];
    return {
      id,
      title,
      base,
      amount: quote == null || quote === "" ? base : Number(quote),
      paid: Number(data.paid[id] || 0),
    };
  });
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const subtotal = sum("amount"),
    reserve = Math.round((subtotal * Number(data.reserve)) / 100);
  return {
    rows,
    subtotal,
    reserve,
    total: subtotal + reserve,
    paid: sum("paid"),
  };
}

export const stages = [
  [
    "Before booking",
    "Survey & order",
    [
      "Recheck diagonals and partition segments. Mark the 132.8″ bed group and open dresser drawers with tape.",
      "Measure the toilet flange, vanity connections, shower interior, window clearances and all four entry openings.",
      "Verify addition permits, foundation, loft load paths, utilities, panel and hot-water capacity. Arrange hazard review before disturbing older finishes.",
      "Get written scopes for windows, doors, fan discharge, wet work and required inspections. Confirm escape and smoke alarm requirements.",
      "Choose the layout and sample board. Confirm deliveries, crew dates, alternate sleeping and bathing arrangements and a delay plan before demolition.",
    ],
  ],
  [
    "Week 01",
    "Open & inspect",
    [
      "Protect the kitchen route, isolate work areas and confirm safe utility shutdown with trades.",
      "Use the concentrated crew week for approved demolition. Stop for hidden damage, suspect material or unexpected structure.",
      "Confirm headers, loft treatment and window openings with the responsible professionals before framing.",
    ],
  ],
  [
    "Week 02",
    "Rough services",
    [
      "Coordinate the vanity, toilet, shower valve, niche, fan outlet and optional bidet and floor heat with trades.",
      "Keep both pocket cavities free of services. Photograph rough-ins and obtain required approvals before closing walls.",
    ],
  ],
  [
    "Week 03",
    "Walls & water",
    [
      "Finish a wall texture sample in raking light before proceeding with the room.",
      "For a new shower, document waterproofing, cure times, flood test and sign-off before tile. For reuse, document the condition check.",
    ],
  ],
  [
    "Week 04",
    "Tile & trim",
    [
      "Respect specified cure times, confirm slip suitability and measure shower glass after tile.",
      "Fit the vanity, floor, trim, closet and pocket hardware. Test loaded hangers and full drawer travel.",
    ],
  ],
  [
    "Week 05",
    "Return & review",
    [
      "Arrange final connections and inspections. Test fixtures, drainage, fan discharge, lighting, alarms and escape operation.",
      "Return only when safe and approved. Track any delayed glass or corrections, reconcile invoices and file product care sheets.",
    ],
  ],
];
export const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
export function summary(data) {
  const { rows, subtotal, reserve, total, paid } = estimate(data);
  const [code, title, desc] = concepts[data.option];
  return [
    "## " + code + " · " + title,
    desc,
    "Tile study · " + (data.light ? "Sea glass" : "Glazed moss"),
    data.entry ? "Includes entry study D." : "Entry study D excluded.",
    "Concept only. Field verification and trade review required.",
    "## Working budget · USD",
    "Goal " + money(data.goal) + " / limit " + money(data.limit),
    ...rows.map(
      (r) =>
        "- " +
        r.title +
        " · " +
        money(r.amount) +
        (String(data.quotes[r.id] ?? "") ? " edited" : " allowance") +
        " · paid " +
        money(r.paid),
    ),
    "Subtotal " +
      money(subtotal) +
      " + reserve " +
      money(reserve) +
      " = " +
      money(total) +
      " · paid " +
      money(paid),
    ...stages.map(
      ([week, label, tasks], i) =>
        "\n## " +
        week +
        " · " +
        label +
        "\n" +
        tasks
          .map(
            (task, j) =>
              "- [" +
              (data.done.includes(i + "-" + j) ? "x" : " ") +
              "] " +
              task,
          )
          .join("\n"),
    ),
  ].join("\n");
}
