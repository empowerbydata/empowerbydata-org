/* Google Analytics 4 for empowerbydata.com
   1. Replace GA_MEASUREMENT_ID below with your real ID (Admin > Data streams > Measurement ID).
   2. Nothing loads until it is replaced, and nothing loads on localhost. */
(() => {
  "use strict";

  const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";

  const isConfigured = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID) && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";
  const isLocal = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  if (!isConfigured || isLocal) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  // Consent Mode: analytics cookies are denied by default for the EEA, UK and Switzerland,
  // where prior consent is required. Elsewhere analytics runs normally.
  gtag("consent", "default", {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    region: ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"]
  });
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(tag);

  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, { allow_google_signals: false });

  // Fire an event when a page loads, e.g. <body data-ga-event="generate_lead"> on thank-you.html
  document.addEventListener("DOMContentLoaded", () => {
    const pageEvent = document.body.dataset.gaEvent;
    if (pageEvent) gtag("event", pageEvent, { page_location: location.href });
  });

  // Track clicks on any element with data-ga-event, e.g.
  // <a data-ga-event="book_discovery_call" data-ga-label="contact">
  document.addEventListener("click", (event) => {
    const el = event.target.closest("[data-ga-event]");
    if (!el) return;
    gtag("event", el.dataset.gaEvent, {
      link_text: (el.textContent || "").trim().slice(0, 80),
      link_url: el.href || undefined,
      event_label: el.dataset.gaLabel || undefined
    });
  });
})();
