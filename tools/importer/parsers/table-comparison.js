/* eslint-disable */
/* global WebImporter */

/**
 * Parser for table-comparison
 * Base block: table
 * Source: https://www.att.com/why-att/guarantee/
 * Selector: .marketing-table-panel
 * Generated: 2026-06-01
 *
 * Extracts a comparison table from AT&T marketing panel.
 * Source structure: thead with 4 column headers + tbody with provider rows (check/X icons).
 * Target: table-comparison block with 4 columns per row.
 * UE Model: table-comparison-col-4 (container block with richtext fields:
 *   column1text, column2text, column3text, column4text).
 */
export default function parse(element, { document }) {
  // Field names from the UE model (table-comparison-col-4)
  const columnFields = ['column1text', 'column2text', 'column3text', 'column4text'];

  // Extract the table element from the marketing panel
  const table = element.querySelector('table');
  if (!table) {
    // Fallback: create empty block if no table found
    const block = WebImporter.Blocks.createBlock(document, { name: 'table-comparison', cells: [] });
    element.replaceWith(block);
    return;
  }

  const cells = [];

  // Helper: extract cell content and wrap with field hint
  function buildCell(cellEl, colIndex) {
    const frag = document.createDocumentFragment();
    const fieldName = columnFields[colIndex];

    const rteContent = cellEl.querySelector('.rte-styles');
    const img = cellEl.querySelector('img');
    const strong = cellEl.querySelector('strong');

    if (rteContent) {
      frag.appendChild(document.createComment(` field:${fieldName} `));
      frag.appendChild(rteContent.cloneNode(true));
    } else if (strong && !rteContent) {
      frag.appendChild(document.createComment(` field:${fieldName} `));
      const p = document.createElement('p');
      p.appendChild(strong.cloneNode(true));
      frag.appendChild(p);
    } else if (img) {
      frag.appendChild(document.createComment(` field:${fieldName} `));
      frag.appendChild(img.cloneNode(true));
    }
    // Empty cells get no field hint per hinting rules
    return frag;
  }

  // Extract header row from thead
  const headerCells = table.querySelectorAll('thead tr th');
  if (headerCells.length > 0) {
    const headerRow = [];
    headerCells.forEach((th, index) => {
      if (index < columnFields.length) {
        headerRow.push(buildCell(th, index));
      }
    });
    cells.push(headerRow);
  }

  // Extract body rows from tbody
  const bodyRows = table.querySelectorAll('tbody tr');
  bodyRows.forEach((tr) => {
    const tds = tr.querySelectorAll('td');
    const row = [];
    tds.forEach((td, index) => {
      if (index < columnFields.length) {
        row.push(buildCell(td, index));
      }
    });
    cells.push(row);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'table-comparison', cells });
  element.replaceWith(block);
}
