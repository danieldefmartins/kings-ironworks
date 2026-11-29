import type { SeoPage } from "./types";

/**
 * Job notes ("cases" sections: town + scope from the shop's job records) are hidden until the
 * owner approves publishing them (owner, 11/29). The data and the renderer stay in place: set this
 * to true to show them again. Prose and FAQs must not refer to specific jobs while this is false.
 */
export const SHOW_JOB_NOTES = false;

export function withJobNotes(page: SeoPage, show: boolean = SHOW_JOB_NOTES): SeoPage {
  if (show) return page;
  return { ...page, sections: page.sections.filter((s) => s.kind !== "cases") };
}
