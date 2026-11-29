import { SRC } from "./rules";
import type { SeoPage } from "./types";

/** The statewide rule, worded only as far as the official sources say. */
export const MA_RULE = {
  where: "Massachusetts",
  text:
    "The State Building Code (780 CMR) requires existing exterior fire escapes, egress balconies, exterior stairways and bridges to be examined and/or tested, and certified, every five years. The certification is an affidavit filed with the local building official.",
  source: SRC.worcesterCOI,
};

export const BOSTON_RULE = {
  where: "Boston",
  text:
    "Inspectional Services says all fire escapes must be re-certified every five years by a Massachusetts registered professional engineer or a licensed fire escape installer. Repairs to an existing fire escape go under a Short-Form Permit; a new fire escape needs a Long-Form Permit.",
  source: SRC.bostonPermit,
};

export const CAMBRIDGE_RULE = {
  where: "Cambridge",
  text: "Cambridge Inspectional Services takes the five-year certification on its own fire escape and fire balcony affidavit form, with its own filing fee.",
  source: SRC.cambridgeAffidavit,
};

export const WORCESTER_RULE = {
  where: "Worcester",
  text:
    "Worcester's Certificate of Inspection program for apartment buildings (R-2, three or more units) lists fire escapes, exterior porches, egress doors and stairways among the things its inspector looks at.",
  source: SRC.worcesterCOI,
};

const GUIDES = {
  requirements: {
    href: "/blog/massachusetts-fire-escape-inspection-requirements-2026",
    label: "Massachusetts inspection requirements",
    text: "The five-year rule in more depth: who certifies, what gets filed, how to prepare.",
  },
  failed: {
    href: "/blog/failed-fire-escape-inspection-boston",
    label: "If your Boston fire escape fails inspection",
    text: "What a failed report means and the path back to a filed affidavit.",
  },
  warning: {
    href: "/blog/warning-signs-fire-escape-needs-repair",
    label: "5 warning signs a fire escape needs repair",
    text: "What to look for from the sidewalk and from the platform.",
  },
  commercial: {
    href: "/blog/fire-escape-installation-commercial-buildings",
    label: "New fire escapes for commercial buildings",
    text: "Planning a new install on an apartment or commercial building.",
  },
};

export const FIRE_ESCAPE_PAGES: SeoPage[] = [
  {
    path: "/fire-escape",
    hub: "fire-escape",
    kind: "hub",
    shortName: "Fire Escapes",
    title: "Fire Escape Inspection, Repair & Installation in Boston",
    description:
      "Fire escape inspection, five-year certification, repair, painting and new fire escapes from our Everett, MA shop. Greater Boston. Call (617) 404-2589.",
    eyebrow: "Fire escapes · Greater Boston & Massachusetts",
    h1: "Fire Escape Inspection, Repair & Installation",
    intro:
      "We build fire escapes in our Everett shop, and we inspect, repair and repaint existing ones on brick walk-ups, triple-deckers and commercial buildings around Boston. The same crew can take a fire escape from the inspection, through the steel work, to the paperwork your city asks for.",
    shortAnswer:
      "In Massachusetts, existing fire escapes have to be examined and certified every five years, and Boston and Cambridge each take that on their own affidavit. If yours is due, has failed, or is rusting, text us photos or call (617) 404-2589. We tell you what it needs and do the steel work in-house.",
    hero: { key: "fire-escape-zigzag-brick", alt: "Black steel zigzag fire escape with landings at every floor on a brick apartment building, installed by King Iron Works" },
    serviceName: "Fire escape inspection, repair and installation",
    serviceType: "Fire escape contractor",
    sections: [
      {
        kind: "cards",
        h2: "What we do on fire escapes",
        intro: "Four kinds of work, each with its own page. Most jobs touch two or three of them.",
        items: [
          { title: "Inspection & certification", href: "/fire-escape/inspection-certification", text: "The five-year examination: every anchor, bracket, platform, stair and ladder, with a written list of findings and the affidavit when it passes." },
          { title: "Repair", href: "/fire-escape/repair", text: "Rusted-through platforms, loose anchors, cracked brackets, broken treads, seized drop ladders. Parts are made to fit in our Everett shop." },
          { title: "Painting & coating", href: "/fire-escape/painting-coating", text: "Scrape, treat the rust, prime and paint, with the steel checked first so the paint doesn't hide a problem." },
          { title: "New fire escapes & replacement", href: "/fire-escape/installation-replacement", text: "Stair-type fire escapes, balconies with drop ladders, exterior spirals and egress stairs, fabricated and installed by our own crew." },
          { title: "Fire escapes by city", href: "/fire-escape/boston", text: "What Boston, Cambridge, Somerville, Lynn and Worcester ask for, and where the rules differ." },
          { title: "Ironwork restoration", href: "/building-restoration", text: "Old railings, fences, gates and window grilles restored in the shop and reinstalled." },
        ],
      },
      {
        kind: "rules",
        id: "rules",
        h2: "The rules behind the five-year inspection",
        intro: "Most fire escape calls start with one of these. We cite the official page for each, so you can check it yourself.",
        rules: [MA_RULE, BOSTON_RULE, CAMBRIDGE_RULE, WORCESTER_RULE],
        note:
          "Rules change and every city files a little differently. Before any filing, confirm the current form and fee with your local building department. If you got a notice, send it to us with your photos and we will read it with you.",
      },
      {
        kind: "checklist",
        h2: "Signs a fire escape needs attention now",
        intro: "You can see most of these from the sidewalk or the window. Any one of them is worth a call before the next inspection.",
        groups: [
          { title: "Rust and steel", items: ["Rust that flakes in layers or leaves holes, not just surface staining", "Platform grating or bars that are thin, bent or missing", "Rust bleeding down the brick under a bracket"] },
          { title: "Connections to the building", items: ["Brackets or anchors that move, or cracked brick and mortar around them", "Gaps between a platform and the wall", "Bolts with heads rusted away"] },
          { title: "Stairs, rails and ladders", items: ["Loose or wobbling handrails and guards", "Treads that flex, crack or are missing", "A drop ladder that won't slide, or a counterweight that's stuck"] },
        ],
      },
      {
        kind: "steps",
        h2: "How a fire escape job runs with us",
        steps: [
          { title: "Photos or a visit", text: "Text photos of the whole fire escape and any notice or report. For certification or anything structural, we come out and look at it in person." },
          { title: "Inspection and written findings", text: "Every level, every connection. You get a plain list of what's sound and what isn't, with photos." },
          { title: "A quote by line item", text: "Each repair is priced on its own, so you can see what is required and what can wait." },
          { title: "Shop work in Everett", text: "Replacement brackets, platforms, stairs and rails are fabricated in our own shop to fit your fire escape." },
          { title: "Repair or install on site", text: "Our crew does the field work, including welding, anchoring and replacing members." },
          { title: "Paint and paperwork", text: "Prime and paint, then the filing your city asks for once the fire escape passes." },
        ],
      },
      {
        kind: "gallery",
        h2: "Fire escapes we have built",
        intro: "All of these were fabricated in our Everett shop and installed by our crew.",
        images: [
          { key: "fire-escape-four-story-wood-frame", alt: "Four-story steel fire escape with stacked landings on the side of a wood-frame apartment building", caption: "Stacked landings, wood-frame building" },
          { key: "fire-escape-brick-alley-zigzag", alt: "Tall black zigzag fire escape running up a narrow brick wall", caption: "Zigzag stair on a brick wall" },
          { key: "fire-escape-multi-level-red-brick", alt: "Multi-level steel fire escape with balconies on a red brick building", caption: "Balconies and stairs, red brick" },
          { key: "fire-escape-spiral-finished", alt: "Black exterior spiral fire escape stair rising beside a three-story house", caption: "Exterior spiral egress stair" },
          { key: "fire-escape-zigzag-between-buildings", alt: "Black steel egress stair between two buildings with landings at each floor", caption: "Rear egress stair" },
          { key: "fire-escape-three-story-wood-house", alt: "Three-story black fire escape with landings on a gray wood-frame house", caption: "Three-family house" },
          { key: "fire-escape-brick-multi-story", alt: "Steel fire escape with landings climbing a multi-story brick building", caption: "Multi-story brick building" },
          { key: "fire-escape-two-level-rear-stair", alt: "Two-level black steel rear stair and landing at a brick building", caption: "Two-level rear stair" },
        ],
      },
      {
        kind: "cases",
        h2: "On our schedule",
        intro: "From our job records. We list the town and the scope, not the owner.",
        cases: [
          {
            place: "Peabody, MA",
            status: "Booked",
            title: "Two fire escapes restored, plus a new railing",
            text: "Restoring two existing fire escapes on one property: repairing or replacing deteriorated members, treads and railings, then primer and black direct-to-metal paint. The same job includes a new vertical-picket exterior railing.",
          },
        ],
      },
      {
        kind: "prose",
        h2: "Repair it or replace it?",
        aside: { key: "fire-escape-spiral-install-scaffold", alt: "Exterior spiral fire escape stair being installed from scaffolding beside a house", caption: "Installing an exterior spiral stair" },
        body: [
          "Most fire escapes we look at can be repaired. Steel can be cut out and replaced one member at a time: a platform, a bracket, a stair stringer, a run of rail. The question is how much of it is left. When the platforms, the stairs and the connections to the wall are all failing at once, replacing the fire escape usually makes more sense than rebuilding every piece of the old one.",
          "We give you both options when both are real, with what each one involves. See [fire escape repair](/fire-escape/repair) and [new fire escapes and replacement](/fire-escape/installation-replacement).",
        ],
      },
      {
        kind: "prose",
        h2: "Where we work",
        body: [
          "Our shop is at 69 Norman St in Everett, so Greater Boston is home ground: [Boston](/fire-escape/boston), [Cambridge](/fire-escape/cambridge), [Somerville](/fire-escape/somerville), [Lynn](/fire-escape/lynn), Chelsea, Revere, Malden, Medford, Quincy and the [North Shore](/north-shore). We also work in [Worcester](/fire-escape/worcester), [Lowell](/lowell) and [Lawrence](/lawrence).",
          "Outside Massachusetts we serve [New Hampshire](/new-hampshire), [Rhode Island](/rhode-island), [Connecticut](/connecticut), [Maine](/maine) and [New York](/new-york). Each state has its own rules for fire escapes, so we start every out-of-state job by reading what your building department or notice asks for.",
        ],
      },
    ],
    faqs: [
      { q: "How often does a fire escape have to be inspected in Massachusetts?", a: "Every five years. The State Building Code requires existing fire escapes, egress balconies, exterior stairways and bridges to be examined and/or tested and certified every five years, and the certification is filed with the local building official." },
      { q: "Who can certify a fire escape in Boston?", a: "Boston Inspectional Services says re-certification is done by a Massachusetts registered professional engineer or a licensed fire escape installer." },
      { q: "My fire escape failed inspection. What now?", a: "Send us the report. Each item on it becomes a line on our quote. We make the repairs, it gets re-checked, and the affidavit is filed once it passes. See [fire escape repair](/fire-escape/repair)." },
      { q: "Can you just paint it?", a: "We can, but we check the steel first. Paint over rusted-through steel looks fine until someone stands on it. See [painting and coating](/fire-escape/painting-coating)." },
      { q: "How much does a fire escape repair cost?", a: "It depends on the height and access, how much steel has to be replaced, the condition of the brick the anchors sit in, and how much prep the paint needs. We price from photos when we can and from a site visit when it's structural, and every line is itemized." },
      { q: "Do you build new fire escapes?", a: "Yes. We design, fabricate and install new fire escapes and exterior egress stairs. In Boston, a new fire escape goes under a Long-Form Permit. See [new fire escapes and replacement](/fire-escape/installation-replacement)." },
    ],
    related: [GUIDES.requirements, GUIDES.failed, GUIDES.warning, { href: "/portfolio/fire-escapes", label: "Fire escape portfolio", text: "More photos of fire escapes we've built." }, { href: "/building-restoration", label: "Ironwork restoration", text: "Railings, fences and gates restored in our shop." }, { href: "/structural-steel", label: "Structural steel", text: "Beams, columns and steel framing from the same shop." }],
    form: { variant: "fire-escape", heading: "Get a fire escape quote" },
  },

  {
    path: "/fire-escape/inspection-certification",
    hub: "fire-escape",
    kind: "service",
    shortName: "Inspection & Certification",
    title: "Fire Escape Inspection & 5-Year Certification in MA",
    description:
      "What the Massachusetts five-year fire escape certification covers, what gets checked, how Boston and Cambridge file it, and what happens if it fails.",
    eyebrow: "Fire escapes · Inspection & certification",
    h1: "Fire Escape Inspection & Five-Year Certification",
    intro:
      "Massachusetts requires existing fire escapes to be examined and certified every five years. Here is what that inspection covers, how it gets filed in Boston and Cambridge, and what happens when something doesn't pass.",
    shortAnswer:
      "Every five years, someone qualified has to examine (and, where needed, test) each fire escape and certify it, and the affidavit goes to your city's building department. In Boston that person is a registered professional engineer or a licensed fire escape installer. If anything fails, it is repaired and re-checked before the affidavit is filed.",
    hero: { key: "fire-escape-brick-drop-ladder", alt: "Black steel fire escape with balcony and drop ladder on an older brick apartment building" },
    serviceName: "Fire escape inspection and five-year certification",
    serviceType: "Fire escape inspection",
    sections: [
      {
        kind: "rules",
        h2: "What the rule says",
        intro: "The statewide requirement comes from the State Building Code. Cities add their own forms, permits and fees.",
        rules: [MA_RULE, BOSTON_RULE, CAMBRIDGE_RULE, WORCESTER_RULE],
        note: "Check the current form and fee with your city before filing. Boston's certification page: [boston.gov](https://www.boston.gov/departments/inspectional-services/how-certify-your-fire-escape-balcony-or-exterior-bridge).",
      },
      {
        kind: "checklist",
        h2: "What gets checked",
        intro: "An inspection covers the whole fire escape, top to bottom, plus how it is held to the building.",
        groups: [
          { title: "Anchors and brackets", items: ["Each bracket and anchor where it enters the wall", "Cracked, loose or missing brick and mortar around anchors", "Bolts and rods: section loss, missing nuts, rust-jacking"] },
          { title: "Platforms and balconies", items: ["Grating or bars: rust-through, bends, missing pieces", "Frames and angles: sag, cracks, failed welds", "Connections between platforms and the stair"] },
          { title: "Stairs", items: ["Stringers: rust, cracks, bends", "Treads: loose, cracked or missing", "How the stair is fastened at top and bottom"] },
          { title: "Guards and handrails", items: ["Loose posts and rails", "Missing or broken pickets", "Rails that pull away under hand pressure"] },
          { title: "Drop ladder or counterbalanced stair", items: ["Slides freely through its guides", "Hooks, stops and counterweight hardware in place", "Nothing parked or built under it that would block it"] },
          { title: "Getting onto it", items: ["Windows and doors to the fire escape open from inside", "Platforms clear of grills, plants, storage and AC units", "Window gates (if any) release from inside without a key"] },
        ],
      },
      {
        kind: "prose",
        h2: "Examined and/or tested",
        body: [
          "The code's wording is \"examined and/or tested.\" Most of an inspection is close examination: hands on the steel, a hammer on suspect members, a look behind the brackets. Where a part's strength can't be judged by eye, the inspector can test it, for example by loading a platform. We'll tell you before the inspection if we expect anything on your building to need a test, and what that involves.",
          "The result is a written list of findings with photos. A fire escape that passes gets its affidavit. One that doesn't gets a repair list, and the affidavit waits until the repairs are done and checked.",
        ],
        aside: { key: "fire-escape-zigzag-closeup", alt: "Close view of black steel fire escape stairs, landings and guards between floors" },
      },
      {
        kind: "steps",
        h2: "How a certification goes with us",
        steps: [
          { title: "Book a time", text: "We set a date and tell you which windows or doors we need to get through. Tenants usually only need to unlock one window per floor." },
          { title: "Inspect and photograph", text: "Every level and every connection, with photos of anything we flag." },
          { title: "Written findings", text: "Pass, or a list of repairs. Each repair is described plainly and priced separately." },
          { title: "Repairs, if needed", text: "Done by our crew, with parts made in our Everett shop." },
          { title: "Re-check", text: "We go back over every repaired item." },
          { title: "File the affidavit", text: "On your city's form. In Boston, certification work goes under a Short-Form Permit with Inspectional Services." },
        ],
      },
      {
        kind: "prose",
        h2: "Before the inspection: what owners can do",
        body: [
          "Tell tenants the date and ask them to clear the platforms: grills, planters, bikes, storage and anything leaning on the rails. Boston's fire code bans grills on fire escapes and requires fire escapes to be kept unobstructed, so this is worth doing anyway.",
          "Find your last affidavit if you have one, and any repair invoices since. If your building has never been certified, or you can't find the paperwork, that's common. We start from the steel in front of us.",
          "If a notice from the city started this, send us a photo of it. It usually names the building, the deadline and what the city wants back.",
        ],
      },
    ],
    faqs: [
      { q: "How often does a fire escape need to be certified in Massachusetts?", a: "Every five years, under the State Building Code. Boston Inspectional Services states it the same way: all fire escapes must be re-certified every five years." },
      { q: "Who is allowed to certify it?", a: "In Boston, a Massachusetts registered professional engineer or a licensed fire escape installer. Other cities file through their own building departments; the affidavit goes to the local building official." },
      { q: "Does painting count as an inspection?", a: "No. Painting protects the steel, but the five-year certification is a separate examination of the structure. Paint can also hide rust-through, which is why we inspect before we paint." },
      { q: "Do tenants have to be home?", a: "We need access to the fire escape from inside on each floor, usually one window. Most owners arrange a date with tenants in advance; nobody needs to stay home for the whole visit." },
      { q: "What if it fails?", a: "You get a written list of what failed. Once those items are repaired and re-checked, the affidavit can be filed. See [fire escape repair](/fire-escape/repair) and [what happens after a failed inspection in Boston](/blog/failed-fire-escape-inspection-boston)." },
      { q: "Are balconies and exterior stairs included?", a: "The code covers exterior fire escapes, egress balconies, exterior stairways and bridges. Worcester's apartment inspection program also lists exterior porches." },
    ],
    related: [GUIDES.requirements, GUIDES.failed, { href: "/fire-escape/repair", label: "Fire escape repair", text: "Fixing what the inspection finds." }, { href: "/fire-escape/boston", label: "Fire escapes in Boston", text: "Boston's permits, affidavit and fire code." }, { href: "/fire-escape/cambridge", label: "Fire escapes in Cambridge", text: "Cambridge's own affidavit form." }, { href: "/fire-escape/worcester", label: "Fire escapes in Worcester", text: "Worcester's Certificate of Inspection program." }],
    form: { variant: "fire-escape", heading: "Get an inspection quote", need: "Inspection / certification" },
  },

  {
    path: "/fire-escape/repair",
    hub: "fire-escape",
    kind: "service",
    shortName: "Repair",
    title: "Fire Escape Repair in Boston & Greater Boston, MA",
    description:
      "Fire escape repair from our Everett shop: rusted platforms, loose anchors, cracked brackets, stairs, rails, drop ladders. Failed report? Text photos.",
    eyebrow: "Fire escapes · Repair",
    h1: "Fire Escape Repair",
    intro:
      "Most fire escapes can be repaired one piece at a time. We cut out what's failed, make the replacement in our Everett shop to fit, weld or bolt it in, and paint it so it lasts.",
    shortAnswer:
      "Rusted-through platforms, loose or cracked brackets, failing anchors, broken treads, loose rails and stuck drop ladders can all be repaired without replacing the whole fire escape. Send us the inspection report or violation notice and photos, and we'll price each item separately.",
    hero: { key: "fire-escape-stacked-balconies-brick", alt: "Stacked steel fire escape balconies with stairs on a brick building" },
    serviceName: "Fire escape repair",
    serviceType: "Fire escape repair",
    sections: [
      {
        kind: "cards",
        h2: "Repairs we make most",
        items: [
          { title: "Platforms and grating", text: "Rusted-through bars and grating cut out and replaced; bent or cracked frames rebuilt." },
          { title: "Brackets and anchors", text: "Cracked or rusted brackets replaced; anchors reset where the brick around them has failed. Masonry repairs are coordinated with your mason." },
          { title: "Stairs and treads", text: "New treads, repaired or replaced stringers, and new connections at the top and bottom of each run." },
          { title: "Guards and handrails", text: "Loose posts re-welded, missing pickets replaced, rails rebuilt to stand up to a hard push." },
          { title: "Drop ladders and counterweights", text: "Seized ladders freed or replaced, guides and hooks repaired, counterweight hardware reset." },
          { title: "Rust treatment and paint", text: "Every repair finished with rust treatment, primer and paint. See [painting and coating](/fire-escape/painting-coating)." },
        ],
      },
      {
        kind: "prose",
        h2: "Weld, bolt, or replace the piece",
        body: [
          "There's no single right method. Where the original steel is sound, a welded repair is usually the strongest and the neatest. Where the old metal is too thin or too contaminated to weld well, we cut the piece out and replace it. On some older fire escapes the original connections were bolted and the cleanest repair is to bolt the new piece the same way.",
          "We tell you which method we're using for each item and why, in the quote. Because we make the parts in our own shop, a replacement bracket or platform section is built to fit your fire escape, not adapted from a catalog part.",
        ],
        aside: { key: "shop-welder-at-work", alt: "King Iron Works welder fabricating steel in the Everett, MA shop" },
      },
      {
        kind: "steps",
        h2: "Got a failed report or a violation notice?",
        intro: "Here's how we take it from the paper to a filed affidavit.",
        steps: [
          { title: "Send us the paperwork", text: "Text a photo of the report or notice and photos of the fire escape to (617) 404-2589." },
          { title: "We read it with you", text: "Every item on the report becomes a line on our quote, with anything we see that the report missed listed separately." },
          { title: "Schedule around the deadline", text: "Tell us the date on the notice; we plan the shop work so parts are ready when the crew arrives." },
          { title: "Repair and paint", text: "Field work by our crew, then rust treatment, primer and paint on everything we touched." },
          { title: "Re-check and file", text: "Repaired items are re-checked and the certification is filed once it passes." },
        ],
      },
      {
        kind: "checklist",
        h2: "What changes the price of a repair",
        intro: "We don't publish prices because two fire escapes with the same problem can cost very different amounts. These are the things that move the number.",
        groups: [
          { title: "Access", items: ["Height and number of floors", "Whether we need a lift, scaffold or a sidewalk permit", "Cars, fences or roofs underneath"] },
          { title: "The steel", items: ["How much has rusted through", "Whether parts can be repaired in place or must come to the shop", "Welded or bolted connections"] },
          { title: "The building", items: ["Condition of the brick or framing the anchors sit in", "Lead paint on an older fire escape (more prep and containment)", "The permit and filing your city requires"] },
        ],
      },
      {
        kind: "cases",
        h2: "On our schedule",
        cases: [
          { place: "Peabody, MA", status: "Booked", title: "Two fire escapes restored", text: "Repair or replacement of deteriorated members, treads and railings on two existing fire escapes, then primer and black direct-to-metal paint, plus a new vertical-picket exterior railing." },
        ],
      },
    ],
    faqs: [
      { q: "Can a rusty fire escape be repaired, or does it need replacing?", a: "Most can be repaired. Rusted members are cut out and replaced one at a time. Replacement makes more sense when the platforms, stairs and connections are all failing at once. See [new fire escapes and replacement](/fire-escape/installation-replacement)." },
      { q: "Do I need a permit to repair a fire escape in Boston?", a: "Yes. Boston's permitting page says repairs to an existing fire escape go under a Short-Form Permit from Inspectional Services." },
      { q: "Should people stop using a fire escape that failed?", a: "If we find a part that is unsafe to stand on, we tell you on the spot and in writing, and recommend keeping people off it until it's fixed. Follow anything your inspection report or the city says about use." },
      { q: "Do you fix the brick around the anchors?", a: "We do the steel: brackets, anchors and everything attached. Masonry repairs around anchors are done by a mason; we coordinate with yours so the anchors go back into sound brick." },
      { q: "Can you repair it in winter?", a: "Steel repairs can be done most of the year. Paint has temperature limits, so in cold weather we may prime repairs and finish the topcoat when it warms up." },
    ],
    related: [GUIDES.failed, GUIDES.warning, { href: "/fire-escape/inspection-certification", label: "Inspection & certification", text: "The five-year examination and affidavit." }, { href: "/fire-escape/painting-coating", label: "Painting & coating", text: "How we prep and paint a fire escape." }, { href: "/fire-escape/boston", label: "Fire escapes in Boston", text: "Boston's permits, affidavit and fire code." }, { href: "/structural-steel", label: "Structural steel", text: "Our shop's structural work." }],
    form: { variant: "fire-escape", heading: "Get a repair quote", need: "Repair (rust, loose rails, stairs, ladder)" },
  },

  {
    path: "/fire-escape/painting-coating",
    hub: "fire-escape",
    kind: "service",
    shortName: "Painting & Coating",
    title: "Fire Escape Painting & Rust Coating in Boston, MA",
    description:
      "Fire escape painting by ironworkers: steel checked first, rust removed, primer and topcoat, lead-safe prep on older buildings. Greater Boston, MA.",
    eyebrow: "Fire escapes · Painting & coating",
    h1: "Fire Escape Painting & Rust Protection",
    intro:
      "Paint is what keeps a fire escape from rusting away between inspections. We paint them as ironworkers: the steel gets checked first, the rust comes off, and the coating goes on bare, clean metal.",
    shortAnswer:
      "A good fire escape paint job is mostly prep: remove loose rust and paint, treat and prime bare steel, then topcoat. Before any of that, we check the steel, because paint can hide parts that have rusted through. On older buildings, old paint layers may contain lead and are handled under lead-safe rules.",
    hero: { key: "fire-escape-four-story-wood-frame", alt: "Freshly finished black steel fire escape with landings on four floors of a wood-frame building" },
    serviceName: "Fire escape painting and coating",
    serviceType: "Fire escape painting",
    sections: [
      {
        kind: "prose",
        h2: "Check the steel before the paint",
        body: [
          "A fresh coat makes a fire escape look new, and that's the risk: paint can cover a bracket that has lost half its thickness or a platform bar that's rusted through on the underside. Painters aren't asked to judge that. We are. Before we paint, we go over the fire escape the way an inspection would and tell you about anything that needs repair first.",
          "If your five-year certification is coming up, do it in this order: inspection, repairs, then paint. Painting first means scraping again around every repair. See [inspection and certification](/fire-escape/inspection-certification).",
        ],
        aside: { key: "fire-escape-balcony-stack-stair", alt: "Stacked black fire escape balconies with a connecting stair on a brick building" },
      },
      {
        kind: "steps",
        h2: "How we paint a fire escape",
        steps: [
          { title: "Protect what's below", text: "Drop cloths and covers over walkways, cars, plantings and windows; we tell tenants which windows to keep shut." },
          { title: "Remove loose rust and paint", text: "Scrapers, wire brushes and power tools take off everything loose. Sound, well-bonded old paint can stay; flaking paint cannot." },
          { title: "Treat and prime bare steel", text: "Every spot of bare metal gets a rust-inhibiting primer the same day it's exposed, so new rust doesn't start under the paint." },
          { title: "Full coats", text: "Primer over the whole fire escape where needed, then the topcoat. Our standard finish is a direct-to-metal (DTM) industrial paint." },
          { title: "Moving parts", text: "Drop ladder guides and hinges are cleaned and kept free so paint doesn't seize them." },
          { title: "Walk-through", text: "We go over every level with you or your manager before we leave." },
        ],
      },
      {
        kind: "prose",
        h2: "Lead paint on older fire escapes",
        body: [
          "Many fire escapes in Boston-area buildings carry decades of paint, and older layers can contain lead. Scraping or sanding that paint makes lead dust and chips. On homes built before 1978, scraping more than a small patch of exterior paint counts as regulated renovation work. Massachusetts runs its own EPA-authorized lead-safe renovation program through the [Department of Labor Standards](https://www.mass.gov/info-details/lead-safe-renovation-for-contractors), with set work practices: open-flame burning of painted surfaces is prohibited, and power sanding, grinding or blasting is allowed only with HEPA-filtered dust collection.",
          "In practice this means containment under the work area, collecting chips and debris instead of letting them fall, and cleanup at the end of each day. It adds time and cost, which is why we ask the age of the building when we quote.",
        ],
      },
      {
        kind: "checklist",
        h2: "What decides how long the paint lasts",
        groups: [
          { title: "Prep", items: ["How much loose rust and paint was removed", "Whether bare steel was primed the same day", "Clean, dry steel when coated"] },
          { title: "Exposure", items: ["Salt air near the coast and road salt below", "Standing water on platforms and in corners", "Sun on south and west walls"] },
          { title: "Upkeep", items: ["Touching up chips before rust spreads", "Keeping planters and storage off the grating", "Clearing leaves and ice-melt residue"] },
        ],
      },
      {
        kind: "prose",
        h2: "Fire escapes in New York City",
        body: [
          "If you own a building in New York City, painting is written into the rules: the Housing Maintenance Code (§27-2014) requires owners to keep fire escapes painted with two coats of contrasting colors and to scrape and repaint them when they corrode, and the Fire Code (FC 1027.7.1) requires every fire escape component to be painted or otherwise protected from deterioration. See our [New York page](/new-york).",
        ],
      },
    ],
    faqs: [
      { q: "How often should a fire escape be painted?", a: "When the paint starts to fail: flaking, chalking, or rust spots breaking through. Coastal exposure, road salt and standing water shorten that. Touching up chips each year makes a full repaint last longer." },
      { q: "Can you paint a fire escape in winter?", a: "Paint has minimum temperature limits for the steel and the air, printed on the product. In cold months we can do repairs and prime, and topcoat when it's warm enough." },
      { q: "Does painting renew the certification?", a: "No. The five-year certification is a structural examination, separate from painting. We often do both on the same job: inspect, repair, paint, then file." },
      { q: "Is lead paint a problem?", a: "On older buildings it can be. Old layers may contain lead, so removal is done with containment and cleanup under lead-safe rules. Tell us the year the building was built when you ask for a quote." },
      { q: "What color do fire escapes come in?", a: "Black is most common in the Boston area, and it's our usual finish. We can match another color; in a historic district, check whether the commission has a say." },
    ],
    related: [{ href: "/fire-escape/repair", label: "Fire escape repair", text: "Fix the steel before it gets painted." }, { href: "/fire-escape/inspection-certification", label: "Inspection & certification", text: "The five-year examination and affidavit." }, GUIDES.warning, { href: "/building-restoration/sandblasting-powder-coating", label: "Blasting, galvanizing & powder coating", text: "Shop finishes for railings, fences and gates." }, { href: "/blog/maintain-iron-railings-new-england-winters", label: "Iron through New England winters", text: "Season-by-season upkeep for exterior ironwork." }, { href: "/new-york", label: "New York", text: "Our New York service page." }],
    form: { variant: "fire-escape", heading: "Get a painting quote", need: "Scrape, prime and paint" },
  },

  {
    path: "/fire-escape/installation-replacement",
    hub: "fire-escape",
    kind: "service",
    shortName: "New & Replacement",
    title: "New Fire Escape Installation & Replacement in MA",
    description:
      "New fire escapes and full replacements, built in our Everett, MA shop and installed by our crew: stair fire escapes, balconies, spirals, egress stairs.",
    eyebrow: "Fire escapes · New & replacement",
    h1: "New Fire Escape Installation & Replacement",
    intro:
      "When a fire escape is too far gone to repair, or a building needs a second way out, we build a new one. Every fire escape we install is fabricated in our Everett shop and put up by our own crew.",
    shortAnswer:
      "A new fire escape starts with measurements and drawings, goes through a building permit (in Boston, a Long-Form Permit), is fabricated in the shop, and is anchored to the building by the install crew. Replacement makes sense when the platforms, stairs and wall connections are failing together.",
    hero: { key: "fire-escape-spiral-install-scaffold", alt: "King Iron Works crew installing a black exterior spiral egress stair from scaffolding beside a house" },
    serviceName: "Fire escape installation and replacement",
    serviceType: "Fire escape installation",
    sections: [
      {
        kind: "cards",
        h2: "What we build",
        items: [
          { title: "Stair-type fire escapes", text: "Landings at each floor connected by stairs, the zigzag you see on brick walk-ups." },
          { title: "Balconies with drop ladders", text: "Platforms at the upper floors with a counterbalanced or sliding ladder to the ground." },
          { title: "Exterior spiral stairs", text: "A compact egress stair where there isn't room for straight runs." },
          { title: "Rear egress stairs and landings", text: "Steel stairs for two- and three-family houses and small commercial buildings." },
          { title: "Fixed and caged ladders", text: "Roof and access ladders with safety cages." },
          { title: "Railings to match", text: "New guards and handrails on existing stairs and porches. See [exterior railings](/exterior-railing)." },
        ],
      },
      {
        kind: "steps",
        h2: "From survey to installed",
        steps: [
          { title: "Survey and measure", text: "We measure the building, the openings and the ground below, and look at what the anchors will go into." },
          { title: "Design and drawings", text: "Layout of landings, stairs and connections. Your building department may require stamped drawings; we work with the engineer when it does." },
          { title: "Permit", text: "In Boston, a new fire escape goes under a Long-Form Permit with Inspectional Services. Other cities have their own process." },
          { title: "Fabrication in Everett", text: "Platforms, stairs, rails and brackets are cut, welded and primed in our shop." },
          { title: "Removal and installation", text: "Our crew removes the old fire escape if there is one and installs the new one, anchoring each level." },
          { title: "Finish and sign-off", text: "Paint, a walk-through, and the inspection and paperwork the permit calls for." },
        ],
      },
      {
        kind: "gallery",
        h2: "New fire escapes and egress stairs we've installed",
        images: [
          { key: "fire-escape-spiral-finished", alt: "Completed black exterior spiral egress stair beside a three-story house", caption: "Exterior spiral" },
          { key: "fire-escape-four-story-wood-frame", alt: "Four-story steel fire escape with landings on a wood-frame building", caption: "Four stories, stacked landings" },
          { key: "fire-escape-zigzag-brick", alt: "Black steel zigzag fire escape on a brick apartment building", caption: "Zigzag stair, brick building" },
          { key: "fire-escape-three-story-wood-house", alt: "Three-story black fire escape on a gray wood-frame house", caption: "Three-family house" },
          { key: "fire-escape-rowhouse-rear", alt: "Steel rear stairs and landings at the back of a brick rowhouse", caption: "Rowhouse rear stair" },
          { key: "fire-escape-caged-ladder", alt: "Black steel fixed ladder with safety cage on the side of a building", caption: "Caged access ladder" },
          { key: "fire-escape-zigzag-between-buildings", alt: "Black steel egress stair with landings between two buildings", caption: "Rear egress stair" },
          { key: "fire-escape-two-level-rear-stair", alt: "Two-level black steel rear stair and landing at a brick building", caption: "Two-level stair" },
        ],
      },
      {
        kind: "checklist",
        h2: "What shapes the cost and timeline",
        intro: "We don't publish prices. These are the things that decide them.",
        groups: [
          { title: "Design", items: ["Number of floors and landings", "Stair type: zigzag, spiral or ladder", "Whether stamped engineering drawings are required"] },
          { title: "Site", items: ["Access for a lift or crane", "What the anchors go into: brick, block or wood framing", "Removing and hauling away an old fire escape"] },
          { title: "Paperwork", items: ["Permit review time in your city", "Historic district review, if your building is in one", "Final inspection and filing"] },
        ],
      },
    ],
    faqs: [
      { q: "When should a fire escape be replaced instead of repaired?", a: "When the platforms, stairs and wall connections are failing together, or the layout no longer works for the building. If only some members are bad, repair is usually the better choice. See [fire escape repair](/fire-escape/repair)." },
      { q: "Do I need a permit for a new fire escape?", a: "Yes. In Boston, a new fire escape needs a Long-Form Permit from Inspectional Services. Other cities issue building permits through their own departments." },
      { q: "Do I need an engineer?", a: "Often, for a new fire escape. Many building departments want stamped drawings for new structural work. We work with the engineer and build to the approved drawings." },
      { q: "How long does a new fire escape take?", a: "The permit and drawings usually take longer than the steel. Once those are approved, shop fabrication and installation are scheduled together so the crew arrives with everything ready." },
      { q: "Can you build a spiral fire escape?", a: "Yes. Exterior spiral egress stairs are in our portfolio and on this page." },
    ],
    related: [GUIDES.commercial, { href: "/fire-escape/inspection-certification", label: "Inspection & certification", text: "Your new fire escape's five-year clock." }, { href: "/staircases", label: "Custom staircases", text: "Interior and exterior stairs from the same shop." }, { href: "/floating-exterior-staircase", label: "Floating exterior staircases", text: "Exterior stairs designed to be seen." }, { href: "/portfolio/fire-escapes", label: "Fire escape portfolio", text: "More fire escapes we've built." }, { href: "/structural-steel", label: "Structural steel", text: "Beams, columns and framing." }],
    form: { variant: "fire-escape", heading: "Get a new fire escape quote", need: "New fire escape or full replacement" },
  },
];
