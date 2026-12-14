export const materials = {
  olive: [
    "Smoked olive",
    "Bedroom wall",
    "Try a washable matte finish over a carefully skimmed or lightly textured base. Look for green in the morning and a softer brown beside a reading lamp.",
    46,
    31,
  ],
  walnut: [
    "American walnut",
    "Vanity & millwork",
    "Let the vanity set the tone. Hold a finished sample against the warmer wood of the bed and dresser before extending it to doors or shelving.",
    16,
    31,
  ],
  linen: [
    "Flax linen",
    "Curtains & bedding",
    "Choose a washed weave that softens daylight. Test a lined panel at night and allow space for the curtain stack beside the escape opening.",
    46,
    56,
  ],
  clay: [
    "Burnt sienna",
    "Velvet & vintage rugs",
    "One long lumbar pillow picks up the warm clay of the entry floor. Look for a removable cover and a low, washable rug.",
    90,
    80,
  ],
  brass: [
    "Aged brass",
    "Lighting & hardware",
    "Compare handles, lamps and plumbing trim in the same light. Start with the shower valve’s compatible finishes, then match the small pieces.",
    49,
    66,
  ],
  jade: [
    "Glazed moss",
    "Bath walls",
    "Lay out a dozen handmade green squares before choosing grout. Compare a pale sea-glass sample, too. Verify that the selected tile and installation system are suitable for shower walls.",
    69,
    32,
  ],
  sea: [
    "Sea glass",
    "Bath walls",
    "Try a pale blue-green glaze with warm ivory grout. Check the color beside the walnut in daylight and under a warm lamp. Confirm suitability for the wet area.",
    50,
    50,
  ],
  stone: [
    "Warm ivory",
    "Counter & floor tones",
    "Match the vanity top with a warm, matte mosaic underfoot. Check the manufacturer’s wet-floor rating and floor-heat compatibility before ordering.",
    18,
    88,
  ],
};
export const rooms = [
  {
    id: "bed",
    name: "Bedroom",
    description:
      "Olive walls, sun-washed linen and a low wooden bed. A quiet place to read together at the end of the day.",
    palette: ["olive", "linen", "walnut", "clay", "brass"],
    idea: "Give each side its own pool of light. Keep the dresser wall free of screens and leave a clear path to the bath for the first person up.",
    pins: [
      [
        41,
        43,
        "Anton queen",
        "The solid wood frame measures 66.8″ wide by 82″ long. Center it on the 148″ wall to leave 38″ from the foot to the closed dresser.",
      ],
      [
        77,
        29,
        "Smoked olive wall",
        "Try a full-height paint sample behind the headboard. The ceramic hanging adds movement, but choose a lightweight textile above the bed and verify safe mounting.",
      ],
      [
        26,
        61,
        "Lilia nightstands",
        "Two 33″ chests give each reader a drawer for books and a separate lamp. With the bed, they leave just 15.2″ in total for gaps and trim.",
      ],
      [
        65,
        73,
        "Layers of linen",
        "Start with a light duvet, then fold a heavy olive throw across the foot. One rust pillow draws the warm wood color up into the bedding.",
      ],
    ],
    check:
      "Confirm the escape window’s clear opening, sill, exterior clearance and location with an installer. Keep the dresser out of the opening. Include a bedroom smoke alarm.",
  },
  {
    id: "bath",
    name: "Bathroom",
    description:
      "A long walnut vanity, one generous mirror and a pair of glowing globes. Glazed tile carries the color from wall to wall.",
    palette: ["jade", "walnut", "stone", "brass", "linen"],
    idea: "Leave landing space on both sides of a single basin. A deep drawer for each person keeps the countertop open, even on mornings when both need the mirror.",
    pins: [
      [
        39,
        71,
        "Austin vanity",
        "The 72″ vanity runs along the long wall. Its 21.5″ depth leaves a nominal 44.5″ aisle. Check the actual top, sink cutout and drawer clearances against the plumbing.",
      ],
      [
        70,
        22,
        "Opal globe lights",
        "Light faces from both sides of a round mirror. Try warm dimmable lamps with good color rendering. Check the mirror width before locating the boxes.",
      ],
      [
        22,
        36,
        "Daylight & privacy",
        "Preserve natural light with obscured glazing. Verify the exterior service clearances before enlarging the existing opening.",
      ],
      [
        75,
        47,
        "Glazed backsplash",
        "Carry the shower color behind the vanity, or end the tile at the backsplash and paint above if the tile quote comes in high.",
      ],
    ],
    check:
      "Confirm the toilet flange, countertop overhang, drain centerline and bidet power. Price a quiet humidity-sensing fan with a verified outdoor discharge and check capacity for floor heat.",
  },
  {
    id: "shower",
    name: "Shower",
    description:
      "Handmade tile catches the light in a hundred small ways. Warm brass and a pale mosaic keep the walk-in shower bright.",
    palette: ["jade", "brass", "stone", "linen"],
    idea: "Keep the footprint and change the part seen every morning. Compare green and pale blue samples wet and dry. A walk-in shower remains part of every layout.",
    pins: [
      [
        63,
        25,
        "Rain & hand shower",
        "Select the valve, diverter and matching trim as a set before rough-in. Check pressure, flow and hot-water capacity for the chosen combination.",
      ],
      [
        26,
        48,
        "Handmade glaze",
        "The irregular reflections are the appeal. Compare a smooth-edged ceramic lookalike for simpler cleaning, installation and cost.",
      ],
      [
        51,
        42,
        "Recessed niche",
        "Measure the tallest bottles and mock up a reach height. Coordinate with studs, pipes, insulation and the waterproofing system before framing.",
      ],
    ],
    check:
      "Retain the existing assembly only after assessment. For a rebuild, confirm drainage, waterproofing and the required flood test with the installer and inspector before tiling. Measure glass after tile.",
  },
  {
    id: "closet",
    name: "Closet",
    description:
      "Warm wood, quiet light and a place for the clothes that used to spill over. Two tiers of hanging space put the full height to work.",
    palette: ["walnut", "linen", "olive", "brass"],
    idea: "Keep the first few steps clear for dressing. Try two tiers across the back and a short return on one side. Make room for a pull-out hamper near the route to the laundry.",
    pins: [
      [
        42,
        55,
        "Double hanging",
        "Test 60″ of usable rod at the back and 30″ on the return, each doubled. That gives 15 ft on paper. Deduct corner conflicts, supports and any long-hang space before accepting 12 ft minimum.",
      ],
      [
        68,
        66,
        "Folded storage",
        "Keep bulky sweaters on a shelf and small items in drawers. If a drawer tower costs too much hanging room, use the bedroom dresser instead.",
      ],
      [
        38,
        19,
        "Seasonal baskets",
        "Use light baskets for off-season items. Inventory the loft before taking it out, then check how much of that volume can move here.",
      ],
    ],
    check:
      "Measure the closet inside the trim. Confirm shelf depths, loaded hanger projection, pocket clearance and light fixture separation from stored clothes.",
  },
  {
    id: "entry",
    name: "Entry",
    description:
      "A pocket door slides away, daylight comes through the back door, and a small rail catches bags and the dog’s leash.",
    palette: ["clay", "stone", "olive", "walnut", "brass"],
    idea: "Start at the four-way junction. Keep the link from kitchen to outdoors, slide the bedroom door into a clear wall if feasible, and test the laundry opening with a full basket in hand.",
    pins: [
      [
        60,
        54,
        "Pocket door",
        "Mark out the door and full pocket before ordering. Confirm structural loads and keep utilities and fasteners out of the cavity.",
      ],
      [
        22,
        48,
        "Filtered daylight",
        "A simple linen shade softens the glazed back door. Check handle clearance and how far the door swings toward the laundry.",
      ],
      [
        79,
        44,
        "The last hook",
        "A shallow rail catches keys and a leash without using up floor space. Locate it outside the laundry opening and any sliding door cavity.",
      ],
    ],
    check:
      "The entry has no verified plan yet. Measure jamb-to-jamb distances, door swings, appliance access and floor levels before considering a relocated opening.",
  },
];

export const hasTile = (id) => id === "bath" || id === "shower";
export function photo(id, night = false, light = false) {
  const key =
    id + (light && hasTile(id) ? "-light" : "") + (night ? "-night" : "");
  return globalThis.astraImages?.[key] ?? "./images/" + key + ".webp";
}
