/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: AT&T site-wide cleanup.
 * Removes non-authorable content (header, footer, nav, breadcrumbs, chat, tracking, ads).
 * All DOM selectors verified in captured HTML of https://www.att.com/why-att/guarantee/
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove global navigation header (mega-nav structure)
    // Found in captured HTML: <div id="gnavSSR" class="staticGNAV">
    WebImporter.DOMUtils.remove(element, ['#gnavSSR']);

    // Remove feedback/opinion lab button
    // Found in captured HTML: <button id="oo_tab" class="oo_tab_right">Feedback...
    WebImporter.DOMUtils.remove(element, ['#oo_tab']);

    // Remove chat widget container
    // Found in captured HTML: <div id="nuanMessagingFrame" class="nuance-chat-floating-container">
    WebImporter.DOMUtils.remove(element, ['#nuanMessagingFrame']);

    // Remove GPC privacy banner container
    // Found in captured HTML: <div id="gpc-banner-container">
    WebImporter.DOMUtils.remove(element, ['#gpc-banner-container']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove global footer
    // Found in captured HTML: <attwc-globalnav-footer>
    WebImporter.DOMUtils.remove(element, ['attwc-globalnav-footer']);

    // Remove breadcrumbs
    // Found in captured HTML: <div class="jsx-3480501444 duc-footer-breadcrumbs border-bottom border-gray-400 rel">
    WebImporter.DOMUtils.remove(element, ['.duc-footer-breadcrumbs']);

    // Remove cart/IDP widgets
    // Found in captured HTML: <attwc-globalnav-idp-cart> and <att-gnav-cart-widget>
    WebImporter.DOMUtils.remove(element, ['attwc-globalnav-idp-cart', 'att-gnav-cart-widget']);

    // Remove route announcer (Next.js internal)
    // Found in captured HTML: <next-route-announcer>
    WebImporter.DOMUtils.remove(element, ['next-route-announcer']);

    // Remove tracking/ad iframes and link elements
    // Found in captured HTML: multiple iframes (flashtalking, doubleclick, recaptcha, inqChatStage)
    WebImporter.DOMUtils.remove(element, ['iframe', 'link']);

    // Remove tracking beacon containers
    // Found in captured HTML: <div id="batBeacon759834213005">
    const beacons = element.querySelectorAll('[id^="batBeacon"]');
    beacons.forEach((el) => el.remove());

    // Remove chat-related divs
    // Found in captured HTML: <div id="inqTestDiv">, <div id="inqDivResizeCorner">, etc.
    WebImporter.DOMUtils.remove(element, [
      '#inqTestDiv',
      '#inqDivResizeCorner',
      '#inqResizeBox',
      '#inqTitleBar',
      '#injectTargetScreenReader',
    ]);

    // Remove ad/monetization containers
    // Found in captured HTML: <div id="attmonetization_ftr_unit_0">
    WebImporter.DOMUtils.remove(element, ['[id^="attmonetization"]']);

    // Remove noscript elements if present
    WebImporter.DOMUtils.remove(element, ['noscript']);
  }
}
