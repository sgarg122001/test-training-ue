/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq
 * Base block: accordion
 * Source: https://www.att.com/why-att/guarantee/
 * Generated: 2026-06-01
 * Validated against live DOM via Playwright inspection (selectors confirmed)
 *
 * Handles two accordion patterns on the source page:
 * 1. FAQ accordion: div.border-top.border-gray-300 with .border-bottom items containing
 *    h3 > button.accordion-cta (question) and [data-comp="accordion-item-duc"] (answer)
 * 2. SEO panel accordion: div[data-comp="seo-panel-duc"] with grid-col items containing
 *    h3 (heading) and .rte-styles (content)
 *
 * UE Model: accordion-faq-item with fields: summary (string), text (richtext)
 * Structure: Container block - one row per item, columns: [summary, text]
 */
export default function parse(element, { document }) {
  const cells = [];

  // Pattern 1: FAQ-style accordion (div.border-top.border-gray-300)
  // Each item is in a .border-bottom.border-gray-300 wrapper
  const faqItems = element.querySelectorAll(':scope > .border-bottom.border-gray-300');

  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      // Extract question from the accordion button
      const questionBtn = item.querySelector('button.accordion-cta .reading-width');
      const questionText = questionBtn ? questionBtn.textContent.trim() : '';

      // Extract answer from the accordion region content
      const answerRegion = item.querySelector('[data-comp="accordion-item-duc"]');
      const answerContent = answerRegion ? answerRegion.querySelector('.rte-styles') : null;

      // Build the row with field hints
      const summaryFrag = document.createDocumentFragment();
      summaryFrag.appendChild(document.createComment(' field:summary '));
      if (questionText) {
        summaryFrag.appendChild(document.createTextNode(questionText));
      }

      const textFrag = document.createDocumentFragment();
      textFrag.appendChild(document.createComment(' field:text '));
      if (answerContent) {
        textFrag.appendChild(answerContent.cloneNode(true));
      }

      cells.push([summaryFrag, textFrag]);
    });
  }

  // Pattern 2: SEO panel accordion (div[data-comp="seo-panel-duc"])
  // Items are in grid columns within the tray
  if (faqItems.length === 0) {
    const tray = element.querySelector('[id$="-tray"]');
    if (tray) {
      const gridItems = tray.querySelectorAll('.grid-col-6, .grid-col-12.centered');
      gridItems.forEach((item) => {
        const heading = item.querySelector('h3');
        const content = item.querySelector('.rte-styles');

        if (heading || content) {
          const summaryFrag = document.createDocumentFragment();
          summaryFrag.appendChild(document.createComment(' field:summary '));
          if (heading) {
            summaryFrag.appendChild(document.createTextNode(heading.textContent.trim()));
          }

          const textFrag = document.createDocumentFragment();
          textFrag.appendChild(document.createComment(' field:text '));
          if (content) {
            textFrag.appendChild(content.cloneNode(true));
          }

          cells.push([summaryFrag, textFrag]);
        }
      });
    }
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
