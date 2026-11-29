import { SRC } from "./rules";
import type { SeoPage } from "./types";

type Case = Extract<SeoPage["sections"][number], { kind: "cases" }>["cases"][number];

/** From King Iron Works' shop job records (fall 2026). Town and scope only, never the client. */
export const CASES = {
  bostonFence: { place: "Boston", status: "Completed", title: "Replica wrought iron fence for a historic district", text: "An exact-replica wrought iron picket fence with ball-top posts and cast bases, made to match the historic district it stands in, plus touch-up on the rear staircase and window grilles. Finished in matte black direct-to-metal paint." },
  cambridgeRailing: { place: "Cambridge", status: "Completed", title: "Exterior railing restored and reinstalled", text: "The existing exterior steel railing was taken off, cleaned and prepped, welds repaired where needed, painted, and reinstalled with new anchoring hardware." },
  revereChurch: { place: "Revere", status: "Completed", title: "Two church ramp railings repaired", text: "Two exterior ramp railings at a church were mechanically cleaned and rust-treated, loose joints and posts re-welded, deteriorated sections reinforced, then primed and painted matte black." },
  everettRailing: { place: "Everett", status: "Completed", title: "Railing restored in the shop", text: "An exterior railing came off and went to our shop: damaged sections replaced, the rest welded and straightened, primed and painted black, then reinstalled with new anchors. A custom galvanized plate was made and installed on the same job." },
  bostonBayWindow: { place: "Boston", status: "Booked", title: "Bay window railing out for the roofers, back on after", text: "The iron railing on top of a bay window comes off so the roof can be redone. In the shop it is sanded, repaired, primed and painted, and it goes back on once the roofing is finished." },
  westwoodScroll: { place: "Westwood", status: "Booked", title: "Ornamental scroll railings rebuilt and galvanized", text: "Three ornamental scroll railing sections: rust and scale removed, the corroded top rail, scrollwork and pickets repaired, each section cut and re-welded to fit a new straight run, welds ground smooth, then hot-dip galvanized and painted black over the galvanizing." },
  maldenGate: { place: "Malden", status: "Booked", title: "Metal gate restored", text: "Rust treatment, bent areas straightened and repaired, surface prep, welding where needed, then primer and a durable paint finish." },
  bostonDeck: { place: "Boston", status: "Booked", title: "Second-story deck railing modified and refinished", text: "Three railing sections come to the shop for new steel posts; the middle section is extended a few inches to center the railing on its parapet curb. All sections are cleaned of loose rust and paint, primed and painted black, then reinstalled." },
} satisfies Record<string, Case>;

const LINKS = {
  beacon: { href: "/blog/historic-ironwork-restoration-beacon-hill", label: "Historic ironwork in Beacon Hill", text: "What restoring ironwork in a landmark district involves." },
  southEnd: { href: "/blog/south-end-victorian-ironwork-guide", label: "South End Victorian ironwork", text: "A guide to the neighborhood's iron and how to care for it." },
  winter: { href: "/blog/maintain-iron-railings-new-england-winters", label: "Iron railings in New England winters", text: "Season-by-season upkeep for exterior ironwork." },
  wroughtVsSteel: { href: "/blog/wrought-iron-vs-steel", label: "Wrought iron vs. steel", text: "What your old ironwork is probably made of, and why it matters." },
  brownstone: { href: "/blog/custom-iron-railings-boston-brownstones", label: "Iron railings for Boston brownstones", text: "Matching new railings to old buildings." },
};

const RESTORE_STEPS = [
  { title: "Photos and a look", text: "Text photos of the whole piece and the worst spots. We visit when the anchors, the stone or the extent of rust needs a closer look." },
  { title: "Record before removal", text: "We measure and photograph so every section, scroll and finial goes back exactly where it came from." },
  { title: "Remove and bring to the shop", text: "Most restoration is done in our Everett shop, where the steel can be worked on from every side." },
  { title: "Strip the rust and failed paint", text: "Down to sound metal, so we can see what is really left." },
  { title: "Repair or remake parts", text: "Weld cracks, straighten bends, replace rotted posts and rails, and make matching pickets, scrolls and collars for anything missing." },
  { title: "Finish and reinstall", text: "Primer and paint, or galvanizing and paint or powder coat, then back in place with new anchors." },
];

export const RESTORATION_PAGES: SeoPage[] = [
  {
    path: "/building-restoration",
    hub: "building-restoration",
    kind: "hub",
    shortName: "Ironwork Restoration",
    title: "Historic Iron Restoration in Boston: Railings, Fences, Gates",
    description:
      "Iron railing, fence and gate restoration in Greater Boston: rust removal, weld repair, replica parts and refinishing in our Everett shop. Real jobs inside.",
    eyebrow: "Ironwork restoration · Boston & Massachusetts",
    h1: "Historic Iron Railing, Fence & Gate Restoration",
    intro:
      "We bring old iron and steel back: railings, fences, gates, window grilles, balcony rails, and the ornamental parts nobody sells anymore. Most pieces come off, get repaired and refinished in our Everett shop, and go back on with new anchors.",
    shortAnswer:
      "Rusted, loose or broken ironwork can usually be restored instead of replaced: we remove it, strip it to sound metal, repair or remake the damaged parts to match, refinish it, and reinstall it. When a piece is beyond saving, we build an exact replica in our shop. Text photos or call (617) 404-2589.",
    hero: { key: "railing-scroll-granite-colonial", alt: "Black ornamental scroll iron railings on granite front steps of a white colonial house, by King Iron Works" },
    serviceName: "Historic ironwork restoration",
    serviceType: "Ironwork restoration",
    sections: [
      {
        kind: "cards",
        h2: "What we restore",
        items: [
          { title: "Railing restoration", href: "/building-restoration/railing-restoration", text: "Stair, porch, stoop, ramp and balcony railings: loose posts, rotted bases, broken welds, missing pickets." },
          { title: "Fence & gate restoration", href: "/building-restoration/wrought-iron-fence-gate-restoration", text: "Wrought and cast iron fences and gates: rotted posts, sagging gates, broken castings, missing finials." },
          { title: "Historic ironwork", href: "/building-restoration/historic-ironwork", text: "Work in Boston's historic districts: repair in kind, replica parts, and pieces matched to the originals." },
          { title: "Blasting, galvanizing & powder coating", href: "/building-restoration/sandblasting-powder-coating", text: "Strip to bare metal and choose the finish: paint, galvanizing, powder coat, or galvanizing under paint." },
          { title: "Fire escape restoration", href: "/fire-escape/repair", text: "Platforms, brackets, stairs and ladders repaired, then painted." },
          { title: "Window grilles & guards", href: "/window", text: "Old grilles restored or new ones made to match." },
        ],
      },
      {
        kind: "cases",
        h2: "Restoration work from our job records",
        intro: "Recent jobs, by town. Completed jobs are done; booked jobs are on the schedule.",
        cases: [CASES.bostonFence, CASES.cambridgeRailing, CASES.revereChurch, CASES.everettRailing, CASES.westwoodScroll, CASES.bostonBayWindow, CASES.maldenGate, CASES.bostonDeck],
      },
      { kind: "steps", h2: "How a restoration job runs", steps: RESTORE_STEPS },
      {
        kind: "checklist",
        h2: "Restore it or replace it?",
        intro: "We'll tell you honestly which one your piece needs. These are the things that decide it.",
        groups: [
          { title: "Usually worth restoring", items: ["Surface rust and failed paint", "Loose posts, broken welds, a few missing pickets", "Original or period ironwork you want to keep", "Pieces in a historic district"] },
          { title: "Often time to replace", items: ["Rust has eaten through most members", "The design no longer fits the stairs or the code", "Earlier repairs have left more patch than original"] },
          { title: "Either way", items: ["Rotted posts at the stone get cut out and replaced", "New anchors go into sound stone or concrete", "The finish decides how long it lasts"] },
        ],
      },
      {
        kind: "prose",
        h2: "The metal is our part of the job",
        body: [
          "We're ironworkers. We do the railings, fences, gates, grilles, fire escapes and structural steel. When a restoration also needs masonry, roofing or carpentry, we work alongside your mason, roofer or general contractor: the bay window railing in Boston above is coming off so the roofers can work, and goes back on when they're done.",
          "Our shop is in Everett, so we work all over Greater Boston, including Beacon Hill, Back Bay, the South End, Jamaica Plain, Hyde Park, Cambridge, Somerville, Brookline, Newton, Malden, Revere and the [North Shore](/north-shore).",
        ],
        aside: { key: "shop-everett-floor", alt: "King Iron Works fabrication shop floor in Everett, MA with steel work in progress" },
      },
      {
        kind: "gallery",
        h2: "Ornamental work from our shop",
        intro: "Railings, fences and gates we fabricated. The same shop and the same people make replacement parts and replicas for restoration jobs.",
        images: [
          { key: "railing-scroll-stone-detail", alt: "Close-up of a black iron scroll railing beside a stone wall", caption: "Scroll railing detail" },
          { key: "fence-scroll-brick-curb", alt: "Black iron fence with scroll panels on a brick curb", caption: "Scroll fence on brick curb" },
          { key: "gate-arched-courtyard", alt: "Arched black ornamental iron gate opening into a courtyard", caption: "Arched courtyard gate" },
          { key: "railing-scroll-brick-steps", alt: "Black iron railing with scroll panels on brick front steps", caption: "Railing on brick steps" },
          { key: "fence-diamond-gate-posts", alt: "Black iron gate with diamond lattice pattern between ornamental posts", caption: "Lattice gate and posts" },
          { key: "gate-scroll-brick-entry", alt: "Black scroll iron entry gate between brick piers", caption: "Entry gate, brick piers" },
          { key: "window-guard-brick", alt: "Black steel window guard on an arched window in a brick wall", caption: "Window guard" },
          { key: "gate-garden-scrollwork", alt: "Black iron garden gate with scrollwork and a lantern post", caption: "Garden gate" },
        ],
      },
    ],
    faqs: [
      { q: "Can old wrought iron railings be restored?", a: "Usually, yes. Rust and failed paint are removed, broken welds and loose posts repaired, rotted sections replaced, then the railing is refinished and reinstalled with new anchors. See [railing restoration](/building-restoration/railing-restoration)." },
      { q: "Do you restore cast iron fences?", a: "Yes. Cast iron is brittle and doesn't weld like steel, so broken castings are usually replaced with matching parts and fastened mechanically. See [fence and gate restoration](/building-restoration/wrought-iron-fence-gate-restoration)." },
      { q: "Can you make a replica of a missing piece?", a: "Yes. We measure and photograph the surviving pieces and build matching sections in our shop. Our Boston replica fence above, with ball-top posts and cast bases, was made to match its historic district." },
      { q: "Do you do masonry or full building restoration?", a: "No. We do the metal. When the job also needs masonry, roofing or carpentry, we coordinate with the trade or general contractor doing that part." },
      { q: "How much does iron restoration cost?", a: "It depends on how much metal has to be replaced, whether it comes off for shop work, the finish you choose, and access. We price from photos where we can and itemize every line." },
    ],
    related: [LINKS.beacon, LINKS.southEnd, LINKS.wroughtVsSteel, LINKS.winter, { href: "/fence", label: "Custom iron fences", text: "New fences from our shop." }, { href: "/gate", label: "Custom iron gates", text: "New gates, swing or sliding." }],
    form: { variant: "restoration", heading: "Get a restoration quote" },
  },

  {
    path: "/building-restoration/railing-restoration",
    hub: "building-restoration",
    kind: "service",
    shortName: "Railing Restoration",
    title: "Iron Railing Restoration & Repair in Boston, MA",
    description:
      "Iron railing restoration: rusted posts, loose anchors, broken welds and missing pickets repaired in our Everett shop, refinished and reinstalled.",
    eyebrow: "Restoration · Railings",
    h1: "Iron Railing Restoration & Repair",
    intro:
      "Stoop, stair, porch, ramp and balcony railings usually fail in the same places: where the posts meet stone or concrete, at old welds, and along the top rail. We take the railing off, rebuild what's failed in our shop, refinish it, and put it back with new anchors.",
    shortAnswer:
      "A wobbly or rusted iron railing can almost always be restored: the rotted post bases are cut out and replaced, cracked welds and loose pickets repaired, rust stripped and the railing refinished, then reinstalled into sound stone or concrete with new anchors.",
    hero: { key: "railing-scroll-white-colonial", alt: "Black scroll iron railings on granite steps at the entrance of a white colonial house" },
    serviceName: "Iron railing restoration and repair",
    serviceType: "Railing restoration",
    sections: [
      {
        kind: "cards",
        h2: "Where railings fail, and what we do about it",
        items: [
          { title: "Post bases", text: "Water sits where the post enters stone or concrete and rusts it from inside. We cut back to sound metal, splice in new post sections, and reset them." },
          { title: "Anchors", text: "Old anchors loosen or crack the stone. New anchors go into sound material; if the stone itself is broken, we coordinate with your mason." },
          { title: "Welds and joints", text: "Cracked welds re-welded and ground smooth; loose rivets or collars replaced." },
          { title: "Pickets and scrolls", text: "Bent pickets straightened, missing ones and broken scrolls made to match." },
          { title: "Top rail", text: "Corroded top rails repaired or replaced, matching the original profile." },
          { title: "Finish", text: "Primer and direct-to-metal paint as standard; hot-dip galvanizing under paint or powder coat for the longest life." },
        ],
      },
      { kind: "steps", h2: "Our railing restoration process", steps: RESTORE_STEPS },
      {
        kind: "cases",
        h2: "Railing restorations from our job records",
        cases: [CASES.cambridgeRailing, CASES.revereChurch, CASES.everettRailing, CASES.westwoodScroll, CASES.bostonBayWindow, CASES.bostonDeck],
      },
      {
        kind: "prose",
        h2: "Restoring an old railing vs. building to today's code",
        body: [
          "Many older railings are lower than a new one would have to be, or have wider gaps between pickets. Restoring an existing railing keeps its design. If the work turns into a new railing, or your building department asks for changes, today's code applies: for example, Cambridge's permit FAQ says decks on one- and two-family homes more than 30 inches above grade need a guardrail at least 36 inches high.",
          "When it matters for your stairs, we'll point it out at the quote, and you decide with your building department which way to go. For new railings, see [exterior railings](/exterior-railing) and [handrails](/handrail).",
        ],
        aside: { key: "railing-picket-brick-steps", alt: "Black vertical-picket iron railings on brick and granite front steps" },
      },
    ],
    faqs: [
      { q: "My iron railing is wobbly. Can it be fixed?", a: "Yes. Wobble usually comes from a rusted post base or a loose anchor. We replace the rotted part of the post and re-anchor it into sound stone or concrete." },
      { q: "Do you restore railings on site or in the shop?", a: "Small repairs can be done on site. Most restorations go to our Everett shop, where the railing can be stripped and worked on from all sides, then it's reinstalled." },
      { q: "Can you match missing pickets or scrolls?", a: "Yes. We copy the surviving pieces and make matching ones in our shop." },
      { q: "How long will a restored railing last?", a: "It depends mostly on the finish and on salt and water. Galvanizing under paint or powder coat lasts the longest; touching up chips every year helps any finish." },
      { q: "Is my railing wrought iron or steel?", a: "Most railings made in the last several decades are mild steel; older ones may be wrought or cast iron. We check when we look at it, because it changes how we repair it. See [wrought iron vs. steel](/blog/wrought-iron-vs-steel)." },
    ],
    related: [LINKS.winter, LINKS.brownstone, { href: "/exterior-railing", label: "Exterior railings", text: "New railings for stairs, porches and decks." }, { href: "/building-restoration/sandblasting-powder-coating", label: "Blasting, galvanizing & powder coating", text: "Choosing the finish." }, { href: "/building-restoration/historic-ironwork", label: "Historic ironwork", text: "Railings in Boston's historic districts." }, { href: "/handrail", label: "Handrails", text: "Pipe and wall handrails." }],
    form: { variant: "restoration", heading: "Get a railing restoration quote", need: "Railing restoration" },
  },

  {
    path: "/building-restoration/wrought-iron-fence-gate-restoration",
    hub: "building-restoration",
    kind: "service",
    shortName: "Fence & Gate Restoration",
    title: "Wrought & Cast Iron Fence and Gate Restoration, MA",
    description:
      "Iron fence and gate restoration in Greater Boston: rotted posts, sagging gates, broken castings, missing finials, rust, refinishing and replica sections.",
    eyebrow: "Restoration · Fences & gates",
    h1: "Wrought & Cast Iron Fence and Gate Restoration",
    intro:
      "Old iron fences and gates are worth saving. Posts rot at the ground, gates sag, castings crack and finials go missing. We repair what can be repaired, make matching parts for what can't, and refinish the whole run.",
    shortAnswer:
      "Most iron fence and gate problems are fixable: rotted posts are cut out and replaced, sagging gates get new hinges, posts or bracing, broken castings are replaced with matching parts, and the fence is stripped and refinished. Where a run is gone, we build a replica section to match.",
    hero: { key: "fence-scroll-brick-curb", alt: "Black iron fence with scroll panels set on a brick curb along a sidewalk" },
    serviceName: "Iron fence and gate restoration",
    serviceType: "Fence and gate restoration",
    sections: [
      {
        kind: "prose",
        h2: "Wrought iron, cast iron or steel: why it matters",
        body: [
          "Older fences are often a mix. Wrought iron pickets and rails can be heated, bent and welded. Cast iron, used for posts, finials, rosettes and decorative panels, is brittle: it cracks instead of bending and does not weld like steel. Most fences and gates built in the last several decades are mild steel.",
          "So the repair depends on the metal. Broken cast pieces are usually replaced with matching parts and fastened mechanically, wrought pieces can be forge-repaired or welded, and steel is welded. We work out which is which before we quote.",
        ],
        aside: { key: "fence-picket-brick-wall", alt: "Black iron picket fence set on a low brick wall" },
      },
      {
        kind: "cards",
        h2: "Common fence and gate repairs",
        items: [
          { title: "Rotted posts", text: "Posts rust where they meet the ground or the curb. We cut back to sound metal or replace the post and reset it." },
          { title: "Sagging or dragging gates", text: "Worn hinges, a leaning post or a racked frame. We replace hinges, straighten and brace the frame, and reset the post." },
          { title: "Latches and hardware", text: "New latches, drop rods, stops and closers; gate locks mounted on welded brackets." },
          { title: "Broken castings and finials", text: "Replaced with matching pieces; missing ball tops, spears and collars made to match the survivors." },
          { title: "Bent pickets and rails", text: "Straightened, or replaced where the metal is too thin to save." },
          { title: "Rust and finish", text: "Stripped to sound metal and refinished. See [blasting, galvanizing and powder coating](/building-restoration/sandblasting-powder-coating)." },
        ],
      },
      {
        kind: "cases",
        h2: "Fence and gate work from our job records",
        cases: [CASES.bostonFence, CASES.maldenGate],
      },
      { kind: "steps", h2: "How we restore a fence or gate", steps: RESTORE_STEPS },
      {
        kind: "gallery",
        h2: "Fences and gates from our shop",
        intro: "New work we fabricated; replacement sections for restorations are built the same way.",
        images: [
          { key: "fence-diamond-gate-posts", alt: "Black iron gate with diamond lattice pattern between ornamental posts", caption: "Lattice gate" },
          { key: "gate-arched-basement-brick", alt: "Arched black iron gate at a basement entry in a brick wall", caption: "Arched basement gate" },
          { key: "gate-arched-courtyard", alt: "Arched black ornamental iron gate opening into a courtyard", caption: "Courtyard gate" },
          { key: "gate-scroll-brick-entry", alt: "Black scroll iron entry gate between brick piers", caption: "Entry gate" },
        ],
      },
    ],
    faqs: [
      { q: "Can a sagging iron gate be fixed?", a: "Yes. Sag comes from worn hinges, a leaning post or a racked frame. We replace the hinges, straighten and brace the frame, and reset the post if needed." },
      { q: "Can cast iron be welded?", a: "Not like steel. Cast iron is brittle and cracks easily under welding heat, so broken cast pieces are usually replaced with matching parts and fastened mechanically." },
      { q: "Can you match my old fence?", a: "Yes. We measure and copy the existing pickets, rails, posts and finials and build matching sections. Our Boston replica fence was made to match its historic district." },
      { q: "Do you work on automatic gates?", a: "We do the ironwork and mechanical repairs: frames, hinges, posts, latches, rust and paint. Motors, control boards and line-voltage electrical work are done by a gate operator or electrical company." },
      { q: "Do you serve Hyde Park, Newton and Brookline?", a: "Yes. We work across Greater Boston from our shop in Everett." },
    ],
    related: [{ href: "/fence", label: "Custom iron fences", text: "New fences from our shop." }, { href: "/gate", label: "Custom iron gates", text: "Driveway, garden and pedestrian gates." }, { href: "/blog/custom-driveway-gate-planning-massachusetts", label: "Planning a driveway gate", text: "Sizes, swing vs slide, automation." }, LINKS.wroughtVsSteel, { href: "/building-restoration/historic-ironwork", label: "Historic ironwork", text: "Fences in historic districts." }, LINKS.winter],
    form: { variant: "restoration", heading: "Get a fence or gate quote", need: "Iron fence or gate restoration" },
  },

  {
    path: "/building-restoration/historic-ironwork",
    hub: "building-restoration",
    kind: "service",
    shortName: "Historic Ironwork",
    title: "Historic Ironwork Restoration in Boston's Historic Districts",
    description:
      "Historic iron railing, fence, balcony and grille restoration in Beacon Hill, Back Bay, the South End and Greater Boston: repair in kind and exact replicas.",
    eyebrow: "Restoration · Historic ironwork",
    h1: "Historic Ironwork Restoration in Boston",
    intro:
      "Boston's older neighborhoods are full of iron: stoop railings, balcony rails, fences, gates and window grilles that have been painted over for a century. We restore them in kind, keeping every original piece that can be saved and making exact matches for what can't.",
    shortAnswer:
      "Historic ironwork is restored by repairing original pieces wherever possible and replacing only what's lost, with new parts made to match the old ones in pattern and profile. If your building is in a historic district, exterior changes are usually reviewed by the district commission first, so check with them before work starts.",
    hero: { key: "fence-scroll-brick-curb", alt: "Black iron scroll fence on a brick curb in front of an older home" },
    serviceName: "Historic ironwork restoration",
    serviceType: "Historic restoration",
    areaServed: ["Boston", "Cambridge", "Brookline", "Somerville", "Newton", "Salem"],
    sections: [
      {
        kind: "prose",
        h2: "Repair in kind",
        body: [
          "The first rule on old ironwork is to keep what's there. Original pickets, scrolls, castings and rails are repaired before anything is replaced. Where a piece is lost or rusted beyond saving, the replacement copies the original's pattern, size and profile, so the finished railing or fence reads as one piece.",
          "That's how our [Boston replica fence](/building-restoration/wrought-iron-fence-gate-restoration) was made: wrought iron pickets, ball-top posts and cast bases, matched to the historic district it stands in.",
        ],
        aside: { key: "railing-scroll-stone-detail", alt: "Close-up of black iron scrollwork on a railing beside a stone wall" },
      },
      {
        kind: "rules",
        h2: "Historic district review",
        intro: "In a local historic district, exterior ironwork you can see from the street usually needs the commission's approval before work starts, even for repairs. What the official guidelines say:",
        rules: [
          { where: "Massachusetts", text: "Under the Historic Districts Act, nothing in a local historic district may be altered in a way that affects exterior architectural features until the commission issues a certificate (of appropriateness, non-applicability or hardship). Each district may exclude some items, such as fences or paint color.", source: SRC.mgl40c },
          { where: "Beacon Hill", text: "Original or early ironwork is to be kept unless shown to be beyond repair, and then duplicated in the same material and style. Window grilles and fire escapes need shop drawings approved by the commission; paint samples are submitted for approval.", source: SRC.beaconHill },
          { where: "Back Bay", text: "Exterior work needs commission approval before it starts. Original yard fencing is to be maintained and repaired, restoring original iron handrails is encouraged, and ironwork should be black or an appropriate dark color.", source: SRC.backBay },
          { where: "South End", text: "The commission approves exterior alterations, defined to include repair, restoration and painting. Existing cast iron stair railings, balustrades and decorative balconies are to be retained, original front yard fences maintained and repaired or restored, and ironwork should be black.", source: SRC.southEnd },
          { where: "Cambridge", text: "In Cambridge historic districts, all exterior changes are reviewed, fences included. Work done in kind can qualify for a Certificate of Non-Applicability, which the Historical Commission staff often issue on the spot.", source: SRC.cambridgeHC },
        ],
        note: "Guidelines are updated from time to time, so confirm with your commission before work starts. We supply what applications usually ask for: photos of the existing ironwork, measured shop drawings and a written description of the repair and finish.",
      },
      {
        kind: "checklist",
        h2: "What historic ironwork restoration involves",
        groups: [
          { title: "Before work", items: ["Photos and measurements of every piece", "Identifying wrought, cast and steel parts", "Commission approval where required"] },
          { title: "In the shop", items: ["Paint and rust removed down to sound metal", "Cracks, bends and broken joints repaired", "Missing parts copied from survivors"] },
          { title: "Finish and reinstall", items: ["Primer and paint in the color the house calls for", "New anchors in sound stone, with your mason where the stone is broken", "Every piece back where it came from"] },
        ],
      },
      {
        kind: "prose",
        h2: "Lead paint on old ironwork",
        body: [
          "Old paint on Boston ironwork often contains lead. Stripping it makes lead dust and chips, so it has to be contained and cleaned up. On homes built before 1978, it is regulated renovation work: Massachusetts runs its own EPA-authorized lead-safe renovation program through the [Department of Labor Standards](https://www.mass.gov/info-details/lead-safe-renovation-for-contractors), and open-flame burning of painted surfaces is prohibited.",
          "Taking pieces off and stripping them in the shop keeps most of that work away from the house, the yard and the neighbors.",
        ],
      },
      {
        kind: "cases",
        h2: "From our job records",
        cases: [CASES.bostonFence, CASES.westwoodScroll, CASES.bostonBayWindow],
      },
    ],
    faqs: [
      { q: "Do I need approval to restore ironwork in Beacon Hill, Back Bay or the South End?", a: "Generally yes. Each of these districts reviews exterior work visible from a public way before it starts, and the South End's standards count repair and painting as alterations. Check with the commission for your district; we can prepare the photos and shop drawings they ask for." },
      { q: "Can you make an exact replica of my historic fence or railing?", a: "Yes. We copy the pattern, size and profile from the surviving pieces. Our Boston replica fence with ball-top posts and cast bases was made to match its historic district." },
      { q: "Should historic ironwork be sandblasted?", a: "Sometimes, carefully. Blasting cleans iron fast but can damage fine detail and the stone, brick or wood next to it, so we choose the method piece by piece, and prefer to strip pieces in the shop." },
      { q: "What color should historic ironwork be painted?", a: "Black is most common in Boston, but not universal. Some commissions have a say on color, so check with yours." },
      { q: "Do you restore balcony railings and window grilles too?", a: "Yes. Balcony rails, window grilles, stoop railings, fences, gates and fire escapes." },
    ],
    related: [LINKS.beacon, LINKS.southEnd, LINKS.brownstone, { href: "/building-restoration/railing-restoration", label: "Railing restoration", text: "Our railing restoration process." }, { href: "/building-restoration/wrought-iron-fence-gate-restoration", label: "Fence & gate restoration", text: "Wrought and cast iron fences and gates." }, { href: "/balcony", label: "Balconies & Juliet balconies", text: "New balcony railings." }],
    form: { variant: "restoration", heading: "Get a historic restoration quote", need: "Historic ironwork (repair or replica)" },
  },

  {
    path: "/building-restoration/sandblasting-powder-coating",
    hub: "building-restoration",
    kind: "service",
    shortName: "Blasting & Powder Coating",
    title: "Sandblasting, Galvanizing & Powder Coating for Ironwork",
    description:
      "Strip old railings, fences and gates to bare metal and refinish them: DTM paint, hot-dip galvanizing, powder coat, or galvanizing under paint. Boston area.",
    eyebrow: "Restoration · Stripping & finishes",
    h1: "Sandblasting, Galvanizing & Powder Coating for Ironwork",
    intro:
      "A restoration lasts as long as its finish. Here's how old ironwork gets stripped, the finishes we offer, and how to choose between paint, galvanizing and powder coat for a railing, fence or gate in New England weather.",
    shortAnswer:
      "Old ironwork is stripped to clean metal (by abrasive blasting where the piece can take it, by hand and power tools where it can't), then finished. Our standard finish is primer and direct-to-metal paint. For the longest life outdoors, the steel is hot-dip galvanized first and then painted or powder coated.",
    hero: { key: "railing-scroll-granite-colonial", alt: "Black ornamental iron scroll railings on granite steps after finishing" },
    serviceName: "Ironwork stripping and refinishing",
    serviceType: "Metal refinishing",
    sections: [
      {
        kind: "prose",
        h2: "Stripping: blasting, or not",
        body: [
          "Abrasive blasting is the fastest way to take a railing or gate down to bare metal. It is also aggressive: it can round off fine detail and wreck the stone, brick, wood or glass next to it. That's one reason we prefer to take pieces off and strip them away from the house. Detailed or fragile pieces get gentler treatment, by hand and power tools.",
          "Old paint layers on ironwork often contain lead, so stripping is done with containment and cleanup either way. Once metal is bare, it's primed or coated quickly, before new rust starts.",
        ],
        aside: { key: "shop-welder-at-work", alt: "Welder repairing steel in the King Iron Works shop before finishing" },
      },
      {
        kind: "cards",
        h2: "The finishes we offer",
        items: [
          { title: "Primer + DTM paint", text: "Our standard finish: a rust-inhibiting primer and a direct-to-metal industrial topcoat. Easy to touch up and repaint later." },
          { title: "Hot-dip galvanizing", text: "The steel is dipped in molten zinc, inside and out. The zinc corrodes before the steel does. Plain galvanizing is gray." },
          { title: "Galvanizing + paint", text: "Galvanized first, then painted black or any color. This is the finish on our Westwood scroll railing restoration." },
          { title: "Powder coating", text: "A baked-on powder finish: hard, even and available in many colors. It must be cured in an oven, so the piece comes off for it." },
          { title: "Galvanizing + powder coat", text: "Both together for the longest-lasting color finish outdoors. The parts are prepared specially so the powder bonds to the zinc." },
          { title: "Touch-up and maintenance", text: "Whatever the finish, chips get touched up before rust spreads. Paint is the easiest to touch up yourself." },
        ],
      },
      {
        kind: "checklist",
        h2: "How to choose",
        groups: [
          { title: "Choose paint when", items: ["The piece stays in place or has to match nearby painted iron", "You want to repaint or change color later", "It's historic ironwork that should be painted, not coated"] },
          { title: "Choose galvanizing + paint or powder when", items: ["It sits in salt spray or road salt", "Water stands at the posts or base", "You want the longest time between refinishing"] },
          { title: "Things to know", items: ["Galvanizing and powder coat need the piece removed and taken in", "Very large pieces may have to be sectioned to fit", "Cast iron needs care at high temperatures, so it's chosen piece by piece"] },
        ],
      },
      { kind: "cases", h2: "Finishes on recent jobs", cases: [CASES.westwoodScroll, CASES.revereChurch, CASES.everettRailing] },
    ],
    faqs: [
      { q: "Is powder coating better than paint for iron railings?", a: "Powder coat is harder and more even than paint, and over galvanizing it lasts longest outdoors. Paint is easier to touch up and repaint. For a railing in road salt, galvanizing under either finish is the biggest improvement." },
      { q: "Can you powder coat a railing that's already installed?", a: "No. Powder has to be baked in an oven, so the railing comes off, goes for coating, and is reinstalled. Paint can be applied in place." },
      { q: "Should I sandblast my wrought iron fence?", a: "Blasting works well on sturdy pieces but can damage fine detail and nearby stone or brick, and old paint may contain lead. We choose the stripping method piece by piece." },
      { q: "What is DTM paint?", a: "Direct-to-metal: an industrial paint formulated to bond to metal and resist rust. It's our standard finish, over primer." },
      { q: "Can galvanized steel be painted black?", a: "Yes, with the right preparation. Our Westwood railing restoration was hot-dip galvanized and then painted black over the zinc." },
    ],
    related: [{ href: "/building-restoration/railing-restoration", label: "Railing restoration", text: "Repairing railings before they're refinished." }, { href: "/building-restoration/wrought-iron-fence-gate-restoration", label: "Fence & gate restoration", text: "Fences and gates, stripped and refinished." }, { href: "/fire-escape/painting-coating", label: "Fire escape painting", text: "Painting fire escapes in place." }, LINKS.winter, LINKS.wroughtVsSteel, { href: "/exterior-railing", label: "Exterior railings", text: "New railings with galvanized or powder-coated finishes." }],
    form: { variant: "restoration", heading: "Get a refinishing quote", need: "Strip and refinish (paint, galvanize, powder coat)" },
  },
];
