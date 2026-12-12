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
// Everyone else keeps the clinic number, and calls still ring the clinic. Google loads its helper script from
// www.gstatic.com (allowed in buildHeaders() in scripts/build.mjs). The number below must match the number
// as it appears on the site (clinicPhone.display); a test keeps them in step.
gtag('config', 'AW-18529444653/RyaJCMDT8b4dEK3Gw4NF', {
  'phone_conversion_number': '(219) 525-5100'
});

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
