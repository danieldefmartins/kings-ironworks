import { BOSTON_RULE, CAMBRIDGE_RULE, MA_RULE, WORCESTER_RULE } from "./fire-escape";
import { CASES } from "./restoration";
import { SRC } from "./rules";
import type { SeoPage } from "./types";

const FE_LINKS = {
  inspection: { href: "/fire-escape/inspection-certification", label: "Inspection & certification", text: "What the five-year examination covers." },
  repair: { href: "/fire-escape/repair", label: "Fire escape repair", text: "Fixing what an inspection finds." },
  painting: { href: "/fire-escape/painting-coating", label: "Painting & coating", text: "Steel checked first, then prep, primer and paint." },
  install: { href: "/fire-escape/installation-replacement", label: "New & replacement", text: "New fire escapes from our Everett shop." },
};

const PEABODY_CASE = {
  place: "Peabody, MA",
  status: "Booked" as const,
  title: "Two fire escapes restored",
  text: "Repair or replacement of deteriorated members, treads and railings on two existing fire escapes, then primer and black direct-to-metal paint, plus a new vertical-picket exterior railing.",
};

export const CITY_PAGES: SeoPage[] = [
  {
    path: "/fire-escape/boston",
    hub: "fire-escape",
    kind: "city",
    shortName: "Boston",
    title: "Fire Escape Inspection & Repair in Boston, MA",
    description:
      "Boston fire escape certification, repair and painting: ISD's five-year filing, Short-Form and Long-Form permits, historic district rules. (617) 404-2589.",
    eyebrow: "Fire escapes · Boston, MA",
    h1: "Fire Escape Inspection & Repair in Boston",
    intro:
      "Boston has thousands of fire escapes, on brick walk-ups in the North End, Back Bay and South End and on wood triple-deckers in Dorchester and Jamaica Plain. Our shop is across the river in Everett, and here's what Boston asks of owners and how we handle it.",
    shortAnswer:
      "Boston Inspectional Services requires fire escapes, balconies and exterior bridges to be inspected and registered every five years. A licensed fire escape installer or registered professional engineer does the inspection, and the affidavit is filed with ISD with a $50 fee. Repairs go under a Short-Form Permit; a new fire escape needs a Long-Form Permit.",
    hero: { key: "fire-escape-brick-alley-zigzag", alt: "Tall black steel zigzag fire escape on a narrow brick wall between buildings" },
    serviceName: "Fire escape inspection and repair in Boston",
    serviceType: "Fire escape contractor",
    areaServed: ["Boston"],
    sections: [
      {
        kind: "rules",
        h2: "What Boston requires",
        rules: [
          { where: "Five-year registration", text: "ISD: if you own or maintain property with a fire escape, balcony or exterior bridge, you must register the structure with Inspectional Services every five years. The inspection is done by a licensed fire escape installer or registered professional engineer, and the filing fee is $50. ISD takes it in person or by mail at 1010 Massachusetts Ave (5th floor), or by email.", source: SRC.bostonCertify },
          BOSTON_RULE,
          { where: "Rental registration", text: "Boston's rental registration asks owners whether the building has any exterior fire escapes attached.", source: SRC.bostonRental },
          MA_RULE,
        ],
        note: "Boston's Fire Prevention Code also requires fire escapes to be kept unobstructed, bars motor vehicles and other obstructions under fire escape cantilevers, and prohibits grill use or storage on fire escapes and fire escape balconies.",
      },
      {
        kind: "rules",
        h2: "Fire escapes in Boston's historic districts",
        intro: "If your building is in one of these districts, the commission has a say before any exterior work, fire escapes included.",
        rules: [
          { where: "Beacon Hill", text: "Fire escapes must be required by ISD and be as simple and unobtrusive as possible. Shop drawings are submitted for approval, and removing a fire escape needs documentation from ISD.", source: SRC.beaconHill },
          { where: "Back Bay", text: "Fire escapes and fire balconies on primary elevations are inappropriate and fixed diagonal fire stairways are not allowed; exterior solutions are limited to secondary elevations.", source: SRC.backBay },
          { where: "South End", text: "New fire escapes on street facades are permitted only when required for safety and an alternative egress route is clearly not possible.", source: SRC.southEnd },
        ],
        note: "We prepare the shop drawings these commissions ask for. More on [historic ironwork in Boston](/building-restoration/historic-ironwork).",
      },
      {
        kind: "prose",
        h2: "Boston buildings, and what we usually find",
        body: [
          "On brick walk-ups, the weak point is usually where the fire escape meets the wall: brackets and anchors set in old brick and mortar, with rust working into both. On wood-frame triple-deckers, it's often the stairs and landings at the back of the house. Platforms rust where water and leaves sit, and drop ladders seize when nobody has pulled one in years.",
          "Boston's records show how often the five-year filing gets missed: a 2022 Boston.com report counted 9,637 fire escapes in the city and 3,267 affidavit filings from 2016 to 2020. If you can't find your last affidavit, you're far from alone; we start from the steel.",
        ],
        aside: { key: "fire-escape-rowhouse-rear", alt: "Steel rear stairs and landings at the back of a brick rowhouse" },
      },
      {
        kind: "steps",
        h2: "How we handle a Boston fire escape",
        steps: [
          { title: "Photos or a visit", text: "Text photos and any ISD notice to (617) 404-2589, or book an inspection." },
          { title: "Inspect every component", text: "Anchors, brackets, platforms, stairs, guards and ladders, with photos. King Iron Works is a licensed fire escape installer." },
          { title: "Itemized quote", text: "Each repair priced on its own; required items separated from recommendations." },
          { title: "Permit and repairs", text: "Repairs under a Short-Form Permit, with parts made in our Everett shop." },
          { title: "Paint", text: "Rust and loose paint removed, then primer and paint." },
          { title: "Affidavit to ISD", text: "Filed once the fire escape passes." },
        ],
      },
      {
        kind: "cases",
        h2: "Our recent ironwork in Boston",
        intro: "Restoration jobs from our records, town and scope only.",
        cases: [CASES.bostonFence, CASES.bostonBayWindow, CASES.bostonDeck],
      },
    ],
    faqs: [
      { q: "How often does a fire escape need to be certified in Boston?", a: "Every five years. ISD requires fire escapes, balconies and exterior bridges to be inspected and registered every five years." },
      { q: "How much is Boston's fire escape filing fee?", a: "ISD lists a $50 fee for the five-year registration. The inspection and any repairs are separate, priced by the contractor or engineer you hire." },
      { q: "Do I need a permit to repair a fire escape in Boston?", a: "Yes. Boston's permitting page says repairs go under a Short-Form Permit, and a new fire escape needs a Long-Form Permit." },
      { q: "Can I keep a grill on my fire escape in Boston?", a: "No. Boston's Fire Prevention Code prohibits grill use or storage on fire escapes and fire escape balconies, and requires fire escapes to be kept unobstructed." },
      { q: "My building is in Back Bay. Can the fire escape be on the front?", a: "Back Bay's guidelines call fire escapes on primary elevations inappropriate and limit exterior solutions to secondary elevations. Talk to the commission early; we'll prepare drawings for the application." },
    ],
    related: [FE_LINKS.inspection, FE_LINKS.repair, { href: "/blog/failed-fire-escape-inspection-boston", label: "Failed a Boston inspection?", text: "What happens next and how to get back to a filed affidavit." }, FE_LINKS.painting, { href: "/building-restoration/historic-ironwork", label: "Historic ironwork in Boston", text: "Railings, fences and grilles in landmark districts." }, { href: "/fire-escape/cambridge", label: "Fire escapes in Cambridge", text: "Cambridge files on its own form." }],
    form: { variant: "fire-escape", heading: "Get a Boston fire escape quote" },
  },

  {
    path: "/fire-escape/cambridge",
    hub: "fire-escape",
    kind: "city",
    shortName: "Cambridge",
    title: "Fire Escape Inspection & Repair in Cambridge, MA",
    description:
      "Cambridge fire escape certification and repair: the city's own affidavit form, historic district review, and our shop nearby in Everett. (617) 404-2589.",
    eyebrow: "Fire escapes · Cambridge, MA",
    h1: "Fire Escape Inspection & Repair in Cambridge",
    intro:
      "Cambridge follows the state's five-year rule but takes the certification on its own affidavit form. A lot of its fire escapes are on older multi-family houses and brick apartment buildings, and some sit in historic districts where the Historical Commission reviews exterior work.",
    shortAnswer:
      "Cambridge fire escapes need the Massachusetts five-year examination and certification, filed with Cambridge Inspectional Services on the city's fire escape and fire balcony affidavit. If the building is in a historic district, check with the Cambridge Historical Commission before exterior repairs or changes.",
    hero: { key: "fire-escape-wood-frame-balconies", alt: "Black steel fire escape balconies and stairs on a wood-frame multi-family building" },
    serviceName: "Fire escape inspection and repair in Cambridge",
    serviceType: "Fire escape contractor",
    areaServed: ["Cambridge"],
    sections: [
      {
        kind: "rules",
        h2: "What Cambridge requires",
        rules: [
          CAMBRIDGE_RULE,
          MA_RULE,
          { where: "Historic districts", text: "In Cambridge historic districts, all exterior changes are reviewed, fences included, whether or not a building permit is needed. Work done in kind can qualify for a Certificate of Non-Applicability, often issued by Historical Commission staff on the spot.", source: SRC.cambridgeHC },
          { where: "Deck guardrails", text: "Cambridge ISD's permit FAQ: on one- and two-family houses, a deck more than 30 inches above grade must have a guardrail at least 36 inches high.", source: { label: "Cambridge ISD: Permit FAQ", url: "https://www.cambridgema.gov/inspection/buildingelectricplumbingpermits/frequentlyaskedquestions" } },
        ],
        note: "Confirm the current affidavit form and fee with Cambridge Inspectional Services before filing.",
      },
      {
        kind: "prose",
        h2: "Cambridge buildings",
        body: [
          "Much of what we see in Cambridge is wood-frame two- and three-family houses with exterior stairs and landings at the back, and brick apartment buildings with stair-type fire escapes. On wood houses, the steel is often sound but its connections to the framing need attention; on brick, it's the anchors in the masonry.",
          "We've worked in Cambridge on railings as well as stairs: an exterior steel railing that we removed, repaired, painted and reinstalled with new anchors. That job is in our [railing restoration](/building-restoration/railing-restoration) records.",
        ],
        aside: { key: "fire-escape-two-level-rear-stair", alt: "Two-level black steel rear stair and landing at a brick building" },
      },
      {
        kind: "cases",
        h2: "Our recent work in Cambridge",
        cases: [CASES.cambridgeRailing],
      },
    ],
    faqs: [
      { q: "Does Cambridge have its own fire escape affidavit?", a: "Yes. Cambridge Inspectional Services takes the five-year certification on its own fire escape and fire balcony affidavit, with its own fee." },
      { q: "How often must Cambridge fire escapes be certified?", a: "Every five years, under the Massachusetts State Building Code." },
      { q: "My building is in a Cambridge historic district. Do repairs need approval?", a: "All exterior changes in Cambridge historic districts are reviewed. Repairs done in kind can qualify for a Certificate of Non-Applicability, which staff often issue on the spot. Check with the Historical Commission first." },
      { q: "How far is your shop from Cambridge?", a: "Our shop is at 69 Norman St, Unit 20 in Everett, a short drive from Cambridge." },
    ],
    related: [FE_LINKS.inspection, FE_LINKS.repair, FE_LINKS.painting, { href: "/building-restoration/railing-restoration", label: "Railing restoration", text: "Including our Cambridge railing job." }, { href: "/fire-escape/somerville", label: "Fire escapes in Somerville", text: "Next door to Cambridge." }, { href: "/fire-escape/boston", label: "Fire escapes in Boston", text: "Boston's permits and affidavit." }],
    form: { variant: "fire-escape", heading: "Get a Cambridge fire escape quote" },
  },

  {
    path: "/fire-escape/somerville",
    hub: "fire-escape",
    kind: "city",
    shortName: "Somerville",
    title: "Fire Escape Inspection & Repair in Somerville, MA",
    description:
      "Fire escape and rear stair inspection, repair and painting for Somerville triple-deckers and apartment buildings, from our shop next door in Everett.",
    eyebrow: "Fire escapes · Somerville, MA",
    h1: "Fire Escape Inspection & Repair in Somerville",
    intro:
      "Somerville is triple-decker country: wood-frame three-family houses with exterior stairs, landings and fire escapes at the back and sides. Our shop is the next town over in Everett, so Somerville jobs are close to home for us.",
    shortAnswer:
      "Somerville fire escapes fall under the Massachusetts five-year examination and certification, and Somerville's Inspectional Services Building Division inspects fire escapes as part of its field inspections. If yours is due, failed or rusting, text photos to (617) 404-2589.",
    hero: { key: "fire-escape-four-story-apartment", alt: "Steel fire escape with stacked landings on a four-story apartment building" },
    serviceName: "Fire escape inspection and repair in Somerville",
    serviceType: "Fire escape contractor",
    areaServed: ["Somerville"],
    sections: [
      {
        kind: "rules",
        h2: "The rules in Somerville",
        rules: [
          MA_RULE,
          { where: "Somerville", text: "The ISD Building Division's responsibilities include field inspections on building permits, certificates of occupancy, certificates of inspection and fire escapes.", source: SRC.somervilleISD },
        ],
        note: "Somerville's rental registration ordinance was still a draft when we checked, so we don't describe it here. Confirm current requirements with Somerville ISD.",
      },
      {
        kind: "prose",
        h2: "Triple-deckers and what we usually find",
        body: [
          "On a wood triple-decker, the fire escape or rear stair is fastened to wood framing, not brick. The steel itself is often in better shape than its connections: lag bolts and ledgers that have loosened or rotted, landings that have started to tilt away from the house. Steel stairs and landings rust first where water sits, at the bottom of stringers and in the corners of platforms.",
          "We check the steel and its connections together, and if the framing behind a connection is rotten, we tell you, so your carpenter can repair it before we re-fasten.",
        ],
        aside: { key: "fire-escape-spiral-finished", alt: "Black exterior spiral stair beside wood-frame houses" },
      },
      {
        kind: "steps",
        h2: "How a Somerville job goes",
        steps: [
          { title: "Photos", text: "Text photos of the whole stair or fire escape from the yard, and close-ups of rust and connections." },
          { title: "Visit and inspection", text: "We're the next town over, so a site visit is easy to fit in." },
          { title: "Itemized quote", text: "Steel repairs, connections and paint, each priced separately." },
          { title: "Repair, paint, certify", text: "Shop-made parts, field repair, primer and paint, then the certification once it passes." },
        ],
      },
    ],
    faqs: [
      { q: "Does Somerville inspect fire escapes?", a: "Yes. Somerville's ISD Building Division lists fire escapes among its field inspections, and the Massachusetts five-year certification applies." },
      { q: "Are triple-decker rear stairs covered by the five-year rule?", a: "The State Building Code covers exterior fire escapes, egress balconies, exterior stairways and bridges. Ask Somerville ISD how it applies to your building." },
      { q: "Do you repair wood stairs and porches?", a: "We do the steel. Wood porch and framing repairs are carpentry; we work alongside your carpenter where the two meet." },
      { q: "How close is your shop?", a: "Our shop is at 69 Norman St, Unit 20 in Everett, next to Somerville." },
    ],
    related: [FE_LINKS.inspection, FE_LINKS.repair, FE_LINKS.install, { href: "/fire-escape/cambridge", label: "Fire escapes in Cambridge", text: "Cambridge's own affidavit." }, { href: "/everett", label: "Our home base: Everett", text: "Our shop and the towns around it." }, { href: "/exterior-railing", label: "Exterior railings", text: "Steel railings for porches and stairs." }],
    form: { variant: "fire-escape", heading: "Get a Somerville fire escape quote" },
  },

  {
    path: "/fire-escape/lynn",
    hub: "fire-escape",
    kind: "city",
    shortName: "Lynn",
    title: "Fire Escape Inspection & Repair in Lynn, MA",
    description:
      "Lynn fire escape, porch stair and railing repair, with Lynn's five-year rental inspections in mind. North Shore fire escape work. (617) 404-2589.",
    eyebrow: "Fire escapes · Lynn & the North Shore",
    h1: "Fire Escape Inspection & Repair in Lynn",
    intro:
      "Lynn has a lot of older multi-family housing with exterior stairs, porches and fire escapes, and a rental inspection program that looks at porches, handrails, steps and exits every five years. We work across the North Shore from our Everett shop.",
    shortAnswer:
      "Lynn fire escapes need the Massachusetts five-year examination and certification. Separately, Lynn's rental registration program inspects apartments every five years, and its checklist covers exterior porches, handrails, steps and egress. If anything on yours is loose, rusted or failed, text photos to (617) 404-2589.",
    hero: { key: "fire-escape-stacked-balconies-brick", alt: "Stacked black steel fire escape balconies with stairs on a brick building" },
    serviceName: "Fire escape inspection and repair in Lynn",
    serviceType: "Fire escape contractor",
    areaServed: ["Lynn", "Peabody", "Salem", "Swampscott", "Saugus"],
    sections: [
      {
        kind: "rules",
        h2: "The rules in Lynn",
        rules: [
          MA_RULE,
          { where: "Lynn rentals", text: "Lynn's Long-Term Apartment Rental Registration and Inspection Program inspects every five years and issues a Certificate of Compliance; the city lists a $100 inspection fee and $25 for a reinspection. Its checklist includes an exterior, yard and porch section (handrails, steps, doors) and egress.", source: SRC.lynnRental },
        ],
        note: "The rental inspection and the fire escape certification are separate. A loose porch railing or a blocked exit can hold up a Certificate of Compliance, so it's worth fixing both at once.",
      },
      {
        kind: "prose",
        h2: "What we usually fix before an inspection",
        body: [
          "Loose handrails and guards on rear stairs and porches, rusted stair stringers and landings, missing pickets, and fire escape platforms and ladders that haven't been looked at in years. Most of it is repair, done with parts made in our shop.",
          "We're working on the North Shore now: two fire escapes in Peabody are on our schedule to be restored, with new members, treads and railings where needed, then primer and paint.",
        ],
        aside: { key: "egress-stair-two-landings-brick", alt: "Black steel stair with two landings beside a brick building" },
      },
      { kind: "cases", h2: "Nearby on our schedule", cases: [PEABODY_CASE] },
    ],
    faqs: [
      { q: "Does Lynn inspect rental porches and stairs?", a: "Yes. Lynn's rental inspection program runs every five years and its checklist covers exterior porches, handrails, steps and egress." },
      { q: "Is that the same as the fire escape certification?", a: "No. The fire escape certification comes from the State Building Code. The rental inspection is Lynn's own program. A building with fire escapes may need both." },
      { q: "Do you work in Peabody, Salem and Swampscott?", a: "Yes. We work across the North Shore; two Peabody fire escapes are on our schedule now." },
    ],
    related: [FE_LINKS.inspection, FE_LINKS.repair, { href: "/north-shore", label: "North Shore", text: "Our North Shore service page." }, { href: "/exterior-railing", label: "Exterior railings", text: "New porch and stair railings." }, FE_LINKS.painting, { href: "/fire-escape/boston", label: "Fire escapes in Boston", text: "Boston's permits and affidavit." }],
    form: { variant: "fire-escape", heading: "Get a Lynn fire escape quote" },
  },

  {
    path: "/fire-escape/worcester",
    hub: "fire-escape",
    kind: "city",
    shortName: "Worcester",
    title: "Fire Escape Inspection & Repair in Worcester, MA",
    description:
      "Fire escape and porch inspection and repair for Worcester apartment buildings in the city's Certificate of Inspection program. Call (617) 404-2589.",
    eyebrow: "Fire escapes · Worcester, MA",
    h1: "Fire Escape Inspection & Repair in Worcester",
    intro:
      "Worcester spells out fire escapes in its own inspection program for apartment buildings. If you own a building of three or more units, here's what the city looks at and how we help you get ready.",
    shortAnswer:
      "Worcester's Certificate of Inspection program for apartment buildings of three or more units lists fire escapes, exterior porches, egress doors and stairways among the items its inspector checks, on a five-year cycle, alongside the state's five-year fire escape certification. We inspect, repair and paint fire escapes and porch steelwork ahead of it.",
    hero: { key: "fire-escape-multi-level-red-brick", alt: "Multi-level steel fire escape with balconies on a red brick apartment building" },
    serviceName: "Fire escape inspection and repair in Worcester",
    serviceType: "Fire escape contractor",
    areaServed: ["Worcester"],
    sections: [
      {
        kind: "rules",
        h2: "What Worcester requires",
        rules: [
          WORCESTER_RULE,
          { where: "Fees and occupancy", text: "Worcester lists $190 plus $5 per unit for buildings of four or more units and a $200 flat fee for three-unit buildings, and states that buildings shall not be occupied or continue to be occupied without a valid Certificate of Inspection.", source: SRC.worcesterCOI },
          { where: "Rental inspections", text: "Worcester inspects rental units on a five-year cycle under an ordinance passed in 2022, coordinated with the State Building Code's periodic inspections. Inspectors check for open and clear means of egress and guards of the required height on porches, decks and balconies.", source: SRC.worcesterRental },
          MA_RULE,
        ],
        note: "Confirm current fees and schedules with Worcester Inspectional Services.",
      },
      {
        kind: "prose",
        h2: "Getting ready for Worcester's inspection",
        body: [
          "The items on Worcester's list are the ones that fail most: fire escape platforms and ladders, porch guards that are too low or loose, stair handrails, and exits that are blocked. Fixing them before the inspector's visit is cheaper than a re-inspection.",
          "Send us photos of each fire escape, porch and rear stair, and we'll tell you what we'd fix and what looks fine. For larger buildings we come out and walk it with you. See also our [Worcester page](/worcester).",
        ],
        aside: { key: "fire-escape-zigzag-closeup", alt: "Close view of black steel fire escape stairs and landings on a brick building" },
      },
    ],
    faqs: [
      { q: "Does Worcester inspect fire escapes?", a: "Yes. Worcester's Certificate of Inspection program for apartment buildings of three or more units lists fire escapes, exterior porches, egress doors and stairways." },
      { q: "How often?", a: "Worcester's fee schedule lists R-2 multi-family buildings on a five-year cycle, and the state's fire escape certification is also every five years." },
      { q: "Can I keep renting without a Certificate of Inspection?", a: "Worcester's program states that buildings shall not be occupied or continue to be occupied without a valid Certificate of Inspection." },
      { q: "Do you travel to Worcester?", a: "Yes. We serve Worcester and Worcester County from our shop in Everett." },
    ],
    related: [FE_LINKS.inspection, FE_LINKS.repair, { href: "/worcester", label: "Worcester ironwork", text: "Our Worcester service page." }, FE_LINKS.painting, { href: "/exterior-railing", label: "Exterior railings", text: "Porch and stair guards to today's heights." }, FE_LINKS.install],
    form: { variant: "fire-escape", heading: "Get a Worcester fire escape quote" },
  },
];
