/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: AT&T section breaks and section metadata.
 * Inserts <hr> between sections and adds Section Metadata blocks for sections with styles.
 * Selectors verified against captured HTML of https://www.att.com/why-att/guarantee/
 *
 * Sections from page-templates.json (guarantee-page template):
 *   1. Hero Section - selector: .hero-panel.theme-dark-accent-bg (style: null)
 *   2. Announcement Banner - selector: .theme-accent-bg.bgcolor.max-width-background .microbanner (style: accent)
 *   3. Features Cards Section - selector: .max-width-background.pad-t-lg.pad-b-lg > .container (style: null)
 *   4. Internet Backup Section - selector: div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-accent-bg (style: accent)
 *   5. Comparison Table Section - selector: .max-width-background.pad-b-md.pad-t-md.bg-white (style: null)
 *   6. Business Section - selector: div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-base-bg (style: null)
 *   7. Customer Testimonials Section - selector: .mar-t-none.pad-t-lg.bg-att-blue-000 (style: accent-light)
 *   8. FAQ Section - selector: .max-width-background.pad-t-lg.pad-b-lg.bgcolor.theme-base-bg > .container (style: null)
 *   9. Legal Disclaimer Section - selector: .container.bgcolor.theme-base-bg > .row.justify-center > .grid-col-10 (style: null)
 *  10. Program Terms Section - selector: #seo-collapse-\:ro\:-button (style: null)
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const { template } = payload || {};
    const sections = template && template.sections;

    if (!sections || sections.length < 2) return;

    const document = element.ownerDocument;

    // Process sections in reverse order to avoid shifting DOM positions
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const selector = section.selector;

      if (!selector) continue;

      let sectionEl;
      try {
        sectionEl = element.querySelector(selector);
      } catch (e) {
        // Selector may contain special chars that fail querySelector
        continue;
      }

      if (!sectionEl) continue;

      // Add Section Metadata block if section has a style
      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(sectionMetadata);
      }

      // Insert <hr> before each section that is not the first
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
