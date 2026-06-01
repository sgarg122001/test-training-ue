/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-feature
 * Base block: cards
 * Source: https://www.att.com/why-att/guarantee/
 * Selector: .row.flex-row.flex-wrap.flex-items-stretch.justify-center.justify-start-md
 * Generated: 2026-06-01T00:00:00Z
 *
 * UE Model: container block with child "card" items
 * Each card has fields: image (reference), text (richtext)
 * Each card = 1 row with 2 columns: [image, text]
 */
export default function parse(element, { document }) {
  // Find all card containers within the grid columns
  const cards = element.querySelectorAll('[class*="grid-col"] > .card');

  const cells = [];

  cards.forEach((card) => {
    // Extract image from card-img container
    const image = card.querySelector('.card-img img, img.zoomable');

    // Extract text content: eyebrow, heading, description, legal, and CTA
    const eyebrow = card.querySelector('p.type-eyebrow-heading-md');
    const heading = card.querySelector('h3.heading-heading-md, h3 .heading-md');
    const description = card.querySelector('.pad-t-xs p.type-sm, .pad-t-xs .type-base, .pad-t-xs h5');
    const legal = card.querySelector('.type-legal');
    const cta = card.querySelector('a.btn-primary, a[class*="btn-"]');

    // Build image cell with field hint
    const imageCell = document.createDocumentFragment();
    imageCell.appendChild(document.createComment(' field:image '));
    if (image) {
      imageCell.appendChild(image);
    }

    // Build text cell with field hint - combine eyebrow, heading, description, legal, and CTA
    const textCell = document.createDocumentFragment();
    textCell.appendChild(document.createComment(' field:text '));
    if (eyebrow) textCell.appendChild(eyebrow);
    if (heading) {
      // Get the parent h3 if we matched the inner span
      const h3 = heading.closest('h3') || heading;
      textCell.appendChild(h3);
    }
    if (description) {
      // Get the paragraph or h5 containing the description
      const descEl = description.closest('p') || description.closest('h5') || description;
      textCell.appendChild(descEl);
    }
    if (legal) textCell.appendChild(legal);
    if (cta) textCell.appendChild(cta);

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-feature', cells });
  element.replaceWith(block);
}
