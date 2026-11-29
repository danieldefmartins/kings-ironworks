import type { SeoPage } from "./types";

/**
 * Job notes ("cases" sections: town + scope from the shop's job records). The owner approved
 * mentioning jobs by town (11/29): town and scope only, never client names. Set this to false to
 * hide them again; prose and FAQs that point at a job by town must then be reworded too.
 */
export const SHOW_JOB_NOTES = true;

export function withJobNotes(page: SeoPage, show: boolean = SHOW_JOB_NOTES): SeoPage {
  if (show) return page;
  return { ...page, sections: page.sections.filter((s) => s.kind !== "cases") };
}
