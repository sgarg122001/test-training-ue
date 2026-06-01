/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroGuaranteeParser from './parsers/hero-guarantee.js';
import cardsFeatureParser from './parsers/cards-feature.js';
import columnsShowcaseParser from './parsers/columns-showcase.js';
import tableComparisonParser from './parsers/table-comparison.js';
import accordionFaqParser from './parsers/accordion-faq.js';

// TRANSFORMER IMPORTS
import attCleanupTransformer from './transformers/att-cleanup.js';
import attSectionsTransformer from './transformers/att-sections.js';

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'guarantee-page',
  description: 'AT&T guarantee promotional page showcasing service commitments and customer promises',
  urls: [
    'https://www.att.com/why-att/guarantee/'
  ],
  blocks: [
    {
      name: 'hero-guarantee',
      instances: ['.hero-panel.theme-dark-accent-bg']
    },
    {
      name: 'cards-feature',
      instances: ['.row.flex-row.flex-wrap.flex-items-stretch.justify-center.justify-start-md']
    },
    {
      name: 'columns-showcase',
      instances: [
        '.pad-t-xl.pad-b-xl.bgcolor .container > .row.flex-items-center',
        '.pad-t-xl.pad-b-xl.theme-base-bg .container > .row.flex-items-center',
        '.bg-att-blue-000 .row.flex-column-sm'
      ]
    },
    {
      name: 'table-comparison',
      instances: ['.marketing-table-panel']
    },
    {
      name: 'accordion-faq',
      instances: ['.border-top.border-gray-300', 'button[id^="seo-collapse"]']
    }
  ],
  sections: [
    {
      id: 'section-1-hero',
      name: 'Hero Section',
      selector: '.hero-panel.theme-dark-accent-bg',
      style: null,
      blocks: ['hero-guarantee'],
      defaultContent: []
    },
    {
      id: 'section-2-announcement',
      name: 'Announcement Banner',
      selector: '.theme-accent-bg.bgcolor.max-width-background .microbanner',
      style: 'accent',
      blocks: [],
      defaultContent: ['.overlay-heading-bottom h2', '.overlay-content-bottom .rte-styles']
    },
    {
      id: 'section-3-features',
      name: 'Features Cards Section',
      selector: '.max-width-background.pad-t-lg.pad-b-lg > .container',
      style: null,
      blocks: ['cards-feature'],
      defaultContent: ['.grid-col-10.text-center h2']
    },
    {
      id: 'section-4-internet-backup',
      name: 'Internet Backup Section',
      selector: 'div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-accent-bg',
      style: 'accent',
      blocks: ['columns-showcase'],
      defaultContent: []
    },
    {
      id: 'section-5-comparison',
      name: 'Comparison Table Section',
      selector: '.max-width-background.pad-b-md.pad-t-md.bg-white',
      style: null,
      blocks: ['table-comparison'],
      defaultContent: ['.marketing-table-panel h2', '.marketing-table-panel .pad-b-xs .rte-styles']
    },
    {
      id: 'section-6-business',
      name: 'Business Section',
      selector: 'div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-base-bg',
      style: null,
      blocks: ['columns-showcase'],
      defaultContent: []
    },
    {
      id: 'section-7-testimonials',
      name: 'Customer Testimonials Section',
      selector: '.mar-t-none.pad-t-lg.bg-att-blue-000',
      style: 'accent-light',
      blocks: ['columns-showcase'],
      defaultContent: ['.grid-col-10.text-center h2']
    },
    {
      id: 'section-8-faq',
      name: 'FAQ Section',
      selector: '.max-width-background.pad-t-lg.pad-b-lg.bgcolor.theme-base-bg > .container',
      style: null,
      blocks: ['accordion-faq'],
      defaultContent: ['.heading-xl']
    },
    {
      id: 'section-9-legal',
      name: 'Legal Disclaimer Section',
      selector: '.container.bgcolor.theme-base-bg > .row.justify-center > .grid-col-10',
      style: null,
      blocks: [],
      defaultContent: ['#lgl_Legal']
    },
    {
      id: 'section-10-terms',
      name: 'Program Terms Section',
      selector: '#seo-collapse-\\:ro\\:-button',
      style: null,
      blocks: ['accordion-faq'],
      defaultContent: []
    }
  ]
};

// PARSER REGISTRY
const parsers = {
  'hero-guarantee': heroGuaranteeParser,
  'cards-feature': cardsFeatureParser,
  'columns-showcase': columnsShowcaseParser,
  'table-comparison': tableComparisonParser,
  'accordion-faq': accordionFaqParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  attCleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [attSectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach(blockDef => {
    blockDef.instances.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach(element => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  preProcess: async ({ page }) => {
    // AT&T uses heavy lazy-loading (IntersectionObserver + React hydration).
    // Scroll slowly through the page multiple times to trigger all content.
    const scroll = async () => {
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let pos = 0; pos <= height; pos += 400) {
        await page.evaluate((y) => window.scrollTo(0, y), pos);
        await new Promise((r) => setTimeout(r, 800));
      }
    };
    // First scroll pass
    await scroll();
    await new Promise((r) => setTimeout(r, 3000));
    // Second scroll pass (page height may have grown after first pass)
    await scroll();
    await new Promise((r) => setTimeout(r, 2000));
    // Verify lazy placeholders are gone
    const remaining = await page.evaluate(() =>
      document.querySelectorAll('.lazyload-placeholder').length
    );
    if (remaining > 0) {
      // Third pass if placeholders remain
      await scroll();
      await new Promise((r) => setTimeout(r, 3000));
    }
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 500));
  },

  transform: (payload) => {
    const { document, url, html, params } = payload;

    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach(block => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. Execute afterTransform transformers (final cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '')
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map(b => b.name),
      }
    }];
  }
};
