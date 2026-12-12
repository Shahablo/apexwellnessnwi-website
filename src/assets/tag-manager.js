// Google Tag Manager container GTM-KXG4NF6G (owner decision November 24, 2026).
// Advertising tags (Google Ads, conversions) are managed in Tag Manager, not here.
// This file only:
//   1. turns off ad personalization and Google signals before any tag runs, and sets up Google Ads
//      website call tracking (Google forwarding number for visitors from an ad),
//   2. tells Tag Manager when a Book online button or a phone link is clicked, or when a
//      visitor starts using the embedded scheduler on a booking page
//      (dataLayer events apex_book_online_click and apex_call_click, which carries
//      call_location "header", "pricing" or "page"), and
//   3. loads the container.
// It never sends form values, contact details or the number dialed.
// The site's Content-Security-Policy only lets Google's ad and tag hosts run,
// so tags from other vendors added in Tag Manager will not load without a
// reviewed change to scripts/build.mjs.
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('set', 'allow_ad_personalization_signals', false);
gtag('set', 'allow_google_signals', false);
// Google Ads website call tracking (requested by Khalid at Atlas Digital, owner approval December 12, 2026).
// A visitor who arrived from a Google ad may see a temporary Google forwarding number in place of
// (219) 525-5100, and its tel: link changes with it, so a call from the site can be credited to the ad.
// Everyone else keeps the clinic number, and calls still ring the clinic.
// This calls Google's call tracking loader (www.gstatic.com/wcm/loader.js, allowed for script-src in
// buildHeaders() in scripts/build.mjs) directly with the Google Ads account, the call conversion label and the
// number as the site shows it (clinicPhone.display; a test keeps them in step). It is the same call Google's tag
// makes for a gtag config call with phone_conversion_number. That gtag config form was live briefly on
// December 12: through this Tag Manager setup it never started call tracking, and it made Google send remarketing
// hits with ad personalization on (npa=0), so it was replaced. npa '1' keeps ad personalization off.
// Google's #google-wcc-debug panel works with this; the site's style policy leaves the panel unstyled.
(function () {
  var callTracking = { ak: '18529444653', cl: 'RyaJCMDT8b4dEK3Gw4NF', autoreplace: '(219) 525-5100', npa: '1' };
  window._googWcmImpl = window._googWcmImpl || function () {
    (window._googWcmImpl.q = window._googWcmImpl.q || []).push(arguments);
  };
  window._googWcmAk = window._googWcmAk || callTracking.ak;
  var loader = document.createElement('script');
  loader.async = true;
  loader.src = 'https://www.gstatic.com/wcm/loader.js';
  document.head.appendChild(loader);
  window._googWcmGet = function (callback, number, options) {
    window._googWcmImpl(2, callback, callTracking, number || callTracking.autoreplace, 0, Date.now(), options);
  };
  window._googWcmGet();
})();

document.addEventListener('click', function (event) {
  var link = event.target && event.target.closest ? event.target.closest('a[data-book-online], a[href^="tel:"]') : null;
  if (!link) return;
  if (link.hasAttribute('data-book-online')) {
    window.dataLayer.push({ event: 'apex_book_online_click' });
    return;
  }
  // call_location says which call link was tapped: "header" for the header Call now button, "pricing" for the
  // Call for pricing links on the Pricing page, "page" for the rest. It is a fixed label, never the number dialed.
  var location = link.getAttribute('data-call-location');
  window.dataLayer.push({ event: 'apex_call_click', call_location: location === 'header' || location === 'pricing' ? location : 'page' });
});

// Booking pages embed Tebra's scheduler in a frame (#schedule). A frame from another site cannot report its
// clicks, but when a visitor clicks into it, focus moves into the frame and this window blurs. The first time
// that happens on a page counts once as apex_book_online_click, the same Google Ads conversion as a Book online
// button, so the conversion keeps working without a Tag Manager change. Nothing typed in the frame is visible here.
var bookingFrameCounted = false;
window.addEventListener('blur', function () {
  setTimeout(function () {
    var frame = document.activeElement;
    if (bookingFrameCounted || !frame || frame.tagName !== 'IFRAME' || !frame.hasAttribute('data-booking-frame')) return;
    bookingFrameCounted = true;
    window.dataLayer.push({ event: 'apex_book_online_click' });
  }, 0);
});

(function () {
  var container = document.createElement('script');
  container.async = true;
  container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KXG4NF6G';
  document.head.appendChild(container);
})();
