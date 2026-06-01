/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-showcase
 * Base block: columns
 * Source: https://www.att.com/why-att/guarantee/
 * Generated: 2026-06-01
 *
 * Two-column layout with text content (eyebrow, heading, description, legal, CTAs)
 * on one side and an image on the other. Columns blocks do NOT require field hints
 * per xwalk hinting rules (Rule 4 exception for Columns blocks).
 *
 * Instances:
 *   - div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-accent-bg > .container > .row.flex-items-center
 *   - div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-base-bg > .container > .row.flex-items-center
 *   - .mar-t-none.pad-t-lg.bg-att-blue-000 .row.flex-items-stretch.justify-center .row.flex-items-stretch.row.flex.flex-column-sm
 */
export default function parse(element, { document }) {
  // Identify the two main column containers
  // Pattern 1: .grid-col-6 based layout (instances 1 & 2)
  // Pattern 2: flex-column-sm based layout (instance 3)
  const columns = element.querySelectorAll(':scope > div[class*="grid-col"], :scope > div.flex');

  // Build content for left column (text side)
  const textContainer = element.querySelector('.grid-col-6:not(.zoom-on-hover), .grid-col-6.flex, div.flex.grid-col-6');
  const imageContainer = element.querySelector('.zoom-on-hover, .grid-col-6:last-child');

  // Extract text content elements
  const eyebrow = element.querySelector('.type-eyebrow-xxl, .type-eyebrow-xl, [class*="type-eyebrow"]');
  const heading = element.querySelector('h2, h1, h3, [class*="heading-xxl"], [class*="heading-xl"]');
  const description = element.querySelector('.rte-styles, .type-base, [class*="type-base"]');
  const legalText = element.querySelector('.type-legal, [class*="type-legal"]');
  const ctaButtons = Array.from(element.querySelectorAll('a[class*="btn-primary"], a[class*="btn-secondary"], a.btn-primary, a.btn-secondary'));

  // Extract image
  const image = element.querySelector('img');

  // Build the text column content
  const textCell = [];
  if (eyebrow) textCell.push(eyebrow);
  if (heading) textCell.push(heading);
  if (description) textCell.push(description);
  if (legalText) textCell.push(legalText);
  if (ctaButtons.length > 0) textCell.push(...ctaButtons);

  // Build the image column content
  const imageCell = [];
  if (image) imageCell.push(image);

  // Determine column order based on source DOM structure
  // In source HTML, text is on the left and image is on the right
  const cells = [];
  if (textCell.length > 0 || imageCell.length > 0) {
    // Check if image comes first in DOM (image-left variant)
    const firstCol = element.querySelector(':scope > div');
    const firstColHasImage = firstCol && firstCol.querySelector('img') && !firstCol.querySelector('h2, h1, h3, [class*="heading"]');

    if (firstColHasImage) {
      cells.push([imageCell, textCell]);
    } else {
      cells.push([textCell, imageCell]);
    }
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-showcase', cells });
  element.replaceWith(block);
}
