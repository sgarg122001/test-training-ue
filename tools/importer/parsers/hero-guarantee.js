/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-guarantee
 * Base block: hero
 * Source: https://www.att.com/why-att/guarantee/
 * Selector: .hero-panel.theme-dark-accent-bg
 * UE Model fields: image (reference), imageAlt (collapsed), text (richtext)
 * Generated: 2026-06-01
 */
export default function parse(element, { document }) {
  // Extract background image from the hero panel
  const bgImageContainer = element.querySelector('.absolute-fill.bg-no-repeat, [id*="heropanel"][id*="background"]');
  const bgImage = bgImageContainer ? bgImageContainer.querySelector('img') : element.querySelector('.bg-art img');
  const bgImageAlt = bgImageContainer ? bgImageContainer.getAttribute('title') || '' : '';

  // Extract heading (h2 with heading-xxxl class, fallback to h1, h2, h3)
  const heading = element.querySelector('h2.heading-xxxl, h1.heading-xxxl, h2[class*="heading-"], h1, h2');

  // Extract description text
  const description = element.querySelector('.type-base.rte-styles, .rte-styles, [class*="type-base"]');

  // Build cells matching UE model: row 1 = image, row 2 = text (richtext)
  const cells = [];

  // Row 1: image field (imageAlt is collapsed into img alt attribute per hinting rules)
  const imageCell = document.createDocumentFragment();
  imageCell.appendChild(document.createComment(' field:image '));
  if (bgImage) {
    // Set alt on image from parent container title attribute
    if (bgImageAlt && !bgImage.getAttribute('alt')) {
      bgImage.setAttribute('alt', bgImageAlt);
    }
    imageCell.appendChild(bgImage);
  }
  cells.push([imageCell]);

  // Row 2: text field (richtext containing heading + description)
  const textCell = document.createDocumentFragment();
  textCell.appendChild(document.createComment(' field:text '));
  if (heading) textCell.appendChild(heading);
  if (description) textCell.appendChild(description);
  cells.push([textCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-guarantee', cells });
  element.replaceWith(block);
}
