/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // tools/importer/import-guarantee-page.js
  var import_guarantee_page_exports = {};
  __export(import_guarantee_page_exports, {
    default: () => import_guarantee_page_default
  });

  // tools/importer/parsers/hero-guarantee.js
  function parse(element, { document: document2 }) {
    const bgImageContainer = element.querySelector('.absolute-fill.bg-no-repeat, [id*="heropanel"][id*="background"]');
    const bgImage = bgImageContainer ? bgImageContainer.querySelector("img") : element.querySelector(".bg-art img");
    const bgImageAlt = bgImageContainer ? bgImageContainer.getAttribute("title") || "" : "";
    const heading = element.querySelector('h2.heading-xxxl, h1.heading-xxxl, h2[class*="heading-"], h1, h2');
    const description = element.querySelector('.type-base.rte-styles, .rte-styles, [class*="type-base"]');
    const cells = [];
    const imageCell = document2.createDocumentFragment();
    imageCell.appendChild(document2.createComment(" field:image "));
    if (bgImage) {
      if (bgImageAlt && !bgImage.getAttribute("alt")) {
        bgImage.setAttribute("alt", bgImageAlt);
      }
      imageCell.appendChild(bgImage);
    }
    cells.push([imageCell]);
    const textCell = document2.createDocumentFragment();
    textCell.appendChild(document2.createComment(" field:text "));
    if (heading) textCell.appendChild(heading);
    if (description) textCell.appendChild(description);
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-guarantee", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-feature.js
  function parse2(element, { document: document2 }) {
    const cards = element.querySelectorAll('[class*="grid-col"] > .card');
    const cells = [];
    cards.forEach((card) => {
      const image = card.querySelector(".card-img img, img.zoomable");
      const eyebrow = card.querySelector("p.type-eyebrow-heading-md");
      const heading = card.querySelector("h3.heading-heading-md, h3 .heading-md");
      const description = card.querySelector(".pad-t-xs p.type-sm, .pad-t-xs .type-base, .pad-t-xs h5");
      const legal = card.querySelector(".type-legal");
      const cta = card.querySelector('a.btn-primary, a[class*="btn-"]');
      const imageCell = document2.createDocumentFragment();
      imageCell.appendChild(document2.createComment(" field:image "));
      if (image) {
        imageCell.appendChild(image);
      }
      const textCell = document2.createDocumentFragment();
      textCell.appendChild(document2.createComment(" field:text "));
      if (eyebrow) textCell.appendChild(eyebrow);
      if (heading) {
        const h3 = heading.closest("h3") || heading;
        textCell.appendChild(h3);
      }
      if (description) {
        const descEl = description.closest("p") || description.closest("h5") || description;
        textCell.appendChild(descEl);
      }
      if (legal) textCell.appendChild(legal);
      if (cta) textCell.appendChild(cta);
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-showcase.js
  function parse3(element, { document: document2 }) {
    const columns = element.querySelectorAll(':scope > div[class*="grid-col"], :scope > div.flex');
    const textContainer = element.querySelector(".grid-col-6:not(.zoom-on-hover), .grid-col-6.flex, div.flex.grid-col-6");
    const imageContainer = element.querySelector(".zoom-on-hover, .grid-col-6:last-child");
    const eyebrow = element.querySelector('.type-eyebrow-xxl, .type-eyebrow-xl, [class*="type-eyebrow"]');
    const heading = element.querySelector('h2, h1, h3, [class*="heading-xxl"], [class*="heading-xl"]');
    const description = element.querySelector('.rte-styles, .type-base, [class*="type-base"]');
    const legalText = element.querySelector('.type-legal, [class*="type-legal"]');
    const ctaButtons = Array.from(element.querySelectorAll('a[class*="btn-primary"], a[class*="btn-secondary"], a.btn-primary, a.btn-secondary'));
    const image = element.querySelector("img");
    const textCell = [];
    if (eyebrow) textCell.push(eyebrow);
    if (heading) textCell.push(heading);
    if (description) textCell.push(description);
    if (legalText) textCell.push(legalText);
    if (ctaButtons.length > 0) textCell.push(...ctaButtons);
    const imageCell = [];
    if (image) imageCell.push(image);
    const cells = [];
    if (textCell.length > 0 || imageCell.length > 0) {
      const firstCol = element.querySelector(":scope > div");
      const firstColHasImage = firstCol && firstCol.querySelector("img") && !firstCol.querySelector('h2, h1, h3, [class*="heading"]');
      if (firstColHasImage) {
        cells.push([imageCell, textCell]);
      } else {
        cells.push([textCell, imageCell]);
      }
    }
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-showcase", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/table-comparison.js
  function parse4(element, { document: document2 }) {
    const columnFields = ["column1text", "column2text", "column3text", "column4text"];
    const table = element.querySelector("table");
    if (!table) {
      const block2 = WebImporter.Blocks.createBlock(document2, { name: "table-comparison", cells: [] });
      element.replaceWith(block2);
      return;
    }
    const cells = [];
    function buildCell(cellEl, colIndex) {
      const frag = document2.createDocumentFragment();
      const fieldName = columnFields[colIndex];
      const rteContent = cellEl.querySelector(".rte-styles");
      const img = cellEl.querySelector("img");
      const strong = cellEl.querySelector("strong");
      if (rteContent) {
        frag.appendChild(document2.createComment(` field:${fieldName} `));
        frag.appendChild(rteContent.cloneNode(true));
      } else if (strong && !rteContent) {
        frag.appendChild(document2.createComment(` field:${fieldName} `));
        const p = document2.createElement("p");
        p.appendChild(strong.cloneNode(true));
        frag.appendChild(p);
      } else if (img) {
        frag.appendChild(document2.createComment(` field:${fieldName} `));
        frag.appendChild(img.cloneNode(true));
      }
      return frag;
    }
    const headerCells = table.querySelectorAll("thead tr th");
    if (headerCells.length > 0) {
      const headerRow = [];
      headerCells.forEach((th, index) => {
        if (index < columnFields.length) {
          headerRow.push(buildCell(th, index));
        }
      });
      cells.push(headerRow);
    }
    const bodyRows = table.querySelectorAll("tbody tr");
    bodyRows.forEach((tr) => {
      const tds = tr.querySelectorAll("td");
      const row = [];
      tds.forEach((td, index) => {
        if (index < columnFields.length) {
          row.push(buildCell(td, index));
        }
      });
      cells.push(row);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "table-comparison", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse5(element, { document: document2 }) {
    const cells = [];
    const faqItems = element.querySelectorAll(":scope > .border-bottom.border-gray-300");
    if (faqItems.length > 0) {
      faqItems.forEach((item) => {
        const questionBtn = item.querySelector("button.accordion-cta .reading-width");
        const questionText = questionBtn ? questionBtn.textContent.trim() : "";
        const answerRegion = item.querySelector('[data-comp="accordion-item-duc"]');
        const answerContent = answerRegion ? answerRegion.querySelector(".rte-styles") : null;
        const summaryFrag = document2.createDocumentFragment();
        summaryFrag.appendChild(document2.createComment(" field:summary "));
        if (questionText) {
          summaryFrag.appendChild(document2.createTextNode(questionText));
        }
        const textFrag = document2.createDocumentFragment();
        textFrag.appendChild(document2.createComment(" field:text "));
        if (answerContent) {
          textFrag.appendChild(answerContent.cloneNode(true));
        }
        cells.push([summaryFrag, textFrag]);
      });
    }
    if (faqItems.length === 0) {
      const tray = element.querySelector('[id$="-tray"]');
      if (tray) {
        const gridItems = tray.querySelectorAll(".grid-col-6, .grid-col-12.centered");
        gridItems.forEach((item) => {
          const heading = item.querySelector("h3");
          const content = item.querySelector(".rte-styles");
          if (heading || content) {
            const summaryFrag = document2.createDocumentFragment();
            summaryFrag.appendChild(document2.createComment(" field:summary "));
            if (heading) {
              summaryFrag.appendChild(document2.createTextNode(heading.textContent.trim()));
            }
            const textFrag = document2.createDocumentFragment();
            textFrag.appendChild(document2.createComment(" field:text "));
            if (content) {
              textFrag.appendChild(content.cloneNode(true));
            }
            cells.push([summaryFrag, textFrag]);
          }
        });
      }
    }
    const block = WebImporter.Blocks.createBlock(document2, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/att-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, ["#gnavSSR"]);
      WebImporter.DOMUtils.remove(element, ["#oo_tab"]);
      WebImporter.DOMUtils.remove(element, ["#nuanMessagingFrame"]);
      WebImporter.DOMUtils.remove(element, ["#gpc-banner-container"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, ["attwc-globalnav-footer"]);
      WebImporter.DOMUtils.remove(element, [".duc-footer-breadcrumbs"]);
      WebImporter.DOMUtils.remove(element, ["attwc-globalnav-idp-cart", "att-gnav-cart-widget"]);
      WebImporter.DOMUtils.remove(element, ["next-route-announcer"]);
      WebImporter.DOMUtils.remove(element, ["iframe", "link"]);
      const beacons = element.querySelectorAll('[id^="batBeacon"]');
      beacons.forEach((el) => el.remove());
      WebImporter.DOMUtils.remove(element, [
        "#inqTestDiv",
        "#inqDivResizeCorner",
        "#inqResizeBox",
        "#inqTitleBar",
        "#injectTargetScreenReader"
      ]);
      WebImporter.DOMUtils.remove(element, ['[id^="attmonetization"]']);
      WebImporter.DOMUtils.remove(element, ["noscript"]);
    }
  }

  // tools/importer/transformers/att-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const { template } = payload || {};
      const sections = template && template.sections;
      if (!sections || sections.length < 2) return;
      const document2 = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const selector = section.selector;
        if (!selector) continue;
        let sectionEl;
        try {
          sectionEl = element.querySelector(selector);
        } catch (e) {
          continue;
        }
        if (!sectionEl) continue;
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document2, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMetadata);
        }
        if (i > 0) {
          const hr = document2.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-guarantee-page.js
  var PAGE_TEMPLATE = {
    name: "guarantee-page",
    description: "AT&T guarantee promotional page showcasing service commitments and customer promises",
    urls: [
      "https://www.att.com/why-att/guarantee/"
    ],
    blocks: [
      {
        name: "hero-guarantee",
        instances: [".hero-panel.theme-dark-accent-bg"]
      },
      {
        name: "cards-feature",
        instances: [".row.flex-row.flex-wrap.flex-items-stretch.justify-center.justify-start-md"]
      },
      {
        name: "columns-showcase",
        instances: [
          ".pad-t-xl.pad-b-xl.bgcolor .container > .row.flex-items-center",
          ".pad-t-xl.pad-b-xl.theme-base-bg .container > .row.flex-items-center",
          ".bg-att-blue-000 .row.flex-column-sm"
        ]
      },
      {
        name: "table-comparison",
        instances: [".marketing-table-panel"]
      },
      {
        name: "accordion-faq",
        instances: [".border-top.border-gray-300", 'button[id^="seo-collapse"]']
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero Section",
        selector: ".hero-panel.theme-dark-accent-bg",
        style: null,
        blocks: ["hero-guarantee"],
        defaultContent: []
      },
      {
        id: "section-2-announcement",
        name: "Announcement Banner",
        selector: ".theme-accent-bg.bgcolor.max-width-background .microbanner",
        style: "accent",
        blocks: [],
        defaultContent: [".overlay-heading-bottom h2", ".overlay-content-bottom .rte-styles"]
      },
      {
        id: "section-3-features",
        name: "Features Cards Section",
        selector: ".max-width-background.pad-t-lg.pad-b-lg > .container",
        style: null,
        blocks: ["cards-feature"],
        defaultContent: [".grid-col-10.text-center h2"]
      },
      {
        id: "section-4-internet-backup",
        name: "Internet Backup Section",
        selector: "div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-accent-bg",
        style: "accent",
        blocks: ["columns-showcase"],
        defaultContent: []
      },
      {
        id: "section-5-comparison",
        name: "Comparison Table Section",
        selector: ".max-width-background.pad-b-md.pad-t-md.bg-white",
        style: null,
        blocks: ["table-comparison"],
        defaultContent: [".marketing-table-panel h2", ".marketing-table-panel .pad-b-xs .rte-styles"]
      },
      {
        id: "section-6-business",
        name: "Business Section",
        selector: "div.max-width-background.pad-t-xl.pad-b-xl.bgcolor.theme-base-bg",
        style: null,
        blocks: ["columns-showcase"],
        defaultContent: []
      },
      {
        id: "section-7-testimonials",
        name: "Customer Testimonials Section",
        selector: ".mar-t-none.pad-t-lg.bg-att-blue-000",
        style: "accent-light",
        blocks: ["columns-showcase"],
        defaultContent: [".grid-col-10.text-center h2"]
      },
      {
        id: "section-8-faq",
        name: "FAQ Section",
        selector: ".max-width-background.pad-t-lg.pad-b-lg.bgcolor.theme-base-bg > .container",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: [".heading-xl"]
      },
      {
        id: "section-9-legal",
        name: "Legal Disclaimer Section",
        selector: ".container.bgcolor.theme-base-bg > .row.justify-center > .grid-col-10",
        style: null,
        blocks: [],
        defaultContent: ["#lgl_Legal"]
      },
      {
        id: "section-10-terms",
        name: "Program Terms Section",
        selector: "#seo-collapse-\\:ro\\:-button",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-guarantee": parse,
    "cards-feature": parse2,
    "columns-showcase": parse3,
    "table-comparison": parse4,
    "accordion-faq": parse5
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document2, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document2.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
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
  var import_guarantee_page_default = {
    preProcess: (_0) => __async(void 0, [_0], function* ({ page }) {
      const scroll = () => __async(void 0, null, function* () {
        const height = yield page.evaluate(() => document.body.scrollHeight);
        for (let pos = 0; pos <= height; pos += 400) {
          yield page.evaluate((y) => window.scrollTo(0, y), pos);
          yield new Promise((r) => setTimeout(r, 800));
        }
      });
      yield scroll();
      yield new Promise((r) => setTimeout(r, 3e3));
      yield scroll();
      yield new Promise((r) => setTimeout(r, 2e3));
      const remaining = yield page.evaluate(
        () => document.querySelectorAll(".lazyload-placeholder").length
      );
      if (remaining > 0) {
        yield scroll();
        yield new Promise((r) => setTimeout(r, 3e3));
      }
      yield page.evaluate(() => window.scrollTo(0, 0));
      yield new Promise((r) => setTimeout(r, 500));
    }),
    transform: (payload) => {
      const { document: document2, url, html, params } = payload;
      const main = document2.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document2, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document: document2, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document2.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document2);
      WebImporter.rules.transformBackgroundImages(main, document2);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document2.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_guarantee_page_exports);
})();
