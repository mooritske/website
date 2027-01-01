(() => {
  const GA_ID = "G-GFP9VFEF1E";
  const STORAGE_KEY = "moorits_cookie_consent";
  const MAX_AGE = 180 * 24 * 60 * 60;

  let analyticsStarted = false;

  window["ga-disable-" + GA_ID] = true;

  function getConsent() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      if (
        saved &&
        saved.expires > Date.now() &&
        ["accepted", "rejected"].includes(saved.choice)
      ) {
        return saved.choice;
      }
    } catch (error) {}

    return null;
  }

  function saveConsent(choice) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          choice: choice,
          expires: Date.now() + MAX_AGE * 1000
        })
      );
    } catch (error) {}
  }

  function startAnalytics() {
    if (analyticsStarted) return;

    analyticsStarted = true;
    window["ga-disable-" + GA_ID] = false;

    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });

    window.gtag("consent", "update", {
      analytics_storage: "granted"
    });

    window.gtag("js", new Date());

    window.gtag("config", GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: MAX_AGE,
      cookie_update: false
    });

    const script = document.createElement("script");

    script.async = true;
    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      GA_ID;

    document.head.appendChild(script);
  }

  function deleteAnalyticsCookies() {
    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();

      if (name === "_ga" || name.startsWith("_ga_")) {
        const expired =
          name + "=; Max-Age=0; path=/";

        document.cookie = expired;

        document.cookie =
          expired + "; domain=" + location.hostname;

        document.cookie =
          expired + "; domain=.moorits.com";
      }
    });
  }

  function stopAnalytics() {
    window["ga-disable-" + GA_ID] = true;

    deleteAnalyticsCookies();

    if (analyticsStarted) {
      location.reload();
    }
  }

  // KÜPSISTE AKNA KUJUNDUS

  const style = document.createElement("style");

  style.textContent = `

    #moorits-cookie-banner[hidden] {
      display: none !important;
    }

    #moorits-cookie-banner {
      position: fixed;
      bottom: 24px;
      left: 24px;
      z-index: 99999;
      width: 410px;
      max-width: calc(100vw - 48px);
      max-height: calc(100vh - 48px);
      overflow-y: auto;
      box-sizing: border-box;
      padding: 28px;
      background: #fffdf9;
      border: 1px solid #e7dbcf;
      box-shadow: 0 8px 40px rgba(33, 27, 25, 0.12);
      color: #211b19;
      font-family: Poppins, sans-serif;
      text-align: left;
    }

    #moorits-cookie-banner h2 {
      margin: 0 0 12px;
      font-size: 23px;
      font-weight: 600;
      letter-spacing: -0.035em;
      line-height: 1.2;
      color: #54202b;
    }

    #moorits-cookie-banner p {
      margin: 0 0 18px;
      font-size: 12px;
      line-height: 1.8;
      color: #756c67;
    }

    #moorits-cookie-banner .cookie-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    #moorits-cookie-banner button {
      padding: 14px 8px;
      border: 1px solid #54202b;
      border-radius: 0;
      background: #54202b;
      color: #fffdf9;
      font-family: inherit;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      line-height: 1.4;
      cursor: pointer;
    }

    #moorits-cookie-banner button:hover {
      background: #361018;
    }

    #moorits-cookie-banner button:focus-visible,
    #moorits-cookie-settings:focus-visible {
      outline: 2px solid #54202b;
      outline-offset: 4px;
    }

    #moorits-cookie-banner details {
      margin-top: 16px;
      font-size: 11px;
      line-height: 1.7;
      color: #756c67;
    }

    #moorits-cookie-banner summary {
      cursor: pointer;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    #moorits-cookie-banner details p {
      margin: 10px 0 0;
      font-size: 11px;
    }

    #moorits-cookie-banner details a {
      color: #54202b;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    #moorits-cookie-settings {
      background: transparent;
      border: none;
      padding: 0;
      color: inherit;
      font-family: inherit;
      font-size: 10px;
      letter-spacing: 0.06em;
      cursor: pointer;
    }

    #moorits-cookie-settings:hover {
      text-decoration: underline;
    }

    #moorits-cookie-settings.cookie-floating {
      position: fixed;
      bottom: 12px;
      left: 12px;
      z-index: 9998;
      background: #fffdf9;
      color: #54202b;
      border: 1px solid #e7dbcf;
      padding: 10px 14px;
    }

    footer .cookie-footer-links {
      flex-wrap: wrap;
      justify-content: center;
    }

    @media (max-width: 600px) {

      #moorits-cookie-banner {
        bottom: 12px;
        left: 12px;
        right: 12px;
        width: auto;
        max-width: none;
        max-height: calc(100vh - 24px);
        padding: 22px;
      }

    }

  `;

  document.head.appendChild(style);

  // KÜPSISTE AKNA SISU

  const banner = document.createElement("section");

  banner.id = "moorits-cookie-banner";

  banner.setAttribute(
    "aria-label",
    "Küpsiste seaded"
  );

  banner.innerHTML = `

    <h2>Sinu privaatsus.</h2>

    <p>
      Kasutan veebilehel vajalikke küpsiseid ja
      sinu nõusolekul analüütikaküpsiseid, et
      mõista veebilehe kasutamist ning parandada
      selle kasutuskogemust.
      Oma valikut saad igal ajal muuta.
    </p>

    <div class="cookie-actions">

      <button id="moorits-accept" type="button">
        NÕUSTUN KÕIGIGA
      </button>

      <button id="moorits-reject" type="button">
        AINULT VAJALIKUD
      </button>

    </div>

    <details>

      <summary>Lisateave küpsiste kohta</summary>

      <p>
        <strong>Vajalikud:</strong>
        sinu küpsise-eelistus salvestatakse
        brauserisse 180 päevaks.
      </p>

      <p>
        <strong>Analüütika:</strong>
        Google Analytics aitab mõõta veebilehe
        külastatavust. Analüütikaküpsiste
        (_ga ja _ga_*) kehtivus on 180 päeva.
        Analüütikaandmeid edastatakse Google'ile
        ainult sinu nõusolekul.
      </p>

      <p>
        <a
          href="/privaatsus/"
        >
          Privaatsustingimused ja küpsised
        </a>
      </p>

      <p>
        <a
          href="https://policies.google.com/privacy?hl=et"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google'i privaatsuseeskirjad
        </a>
      </p>

    </details>

  `;

  banner.hidden = true;

  document.body.appendChild(banner);

  // KÜPSISTE SEADED

  const settings = document.createElement("button");

  settings.id = "moorits-cookie-settings";
  settings.type = "button";
  settings.textContent = "KÜPSISTE SEADED";

  settings.setAttribute(
    "aria-controls",
    "moorits-cookie-banner"
  );

  // PRIVAATSUSTINGIMUSTE LINK JALUSES

  const footerLinks =
    document.querySelector("footer > div");

  if (footerLinks) {

    footerLinks.classList.add("cookie-footer-links");

    if (!footerLinks.querySelector(
      'a[href="/privaatsus/"]'
    )) {

      const privacyLink =
        document.createElement("a");

      privacyLink.href = "/privaatsus/";

      privacyLink.textContent =
        "PRIVAATSUSTINGIMUSED";

      footerLinks.appendChild(privacyLink);

    }

    footerLinks.appendChild(settings);

  } else {

    settings.classList.add("cookie-floating");

    document.body.appendChild(settings);

  }

  // NUPUD

  const acceptButton =
    document.getElementById("moorits-accept");

  const rejectButton =
    document.getElementById("moorits-reject");

  function showBanner() {

    banner.hidden = false;

    settings.setAttribute(
      "aria-expanded",
      "true"
    );

  }

  function hideBanner() {

    banner.hidden = true;

    settings.setAttribute(
      "aria-expanded",
      "false"
    );

  }

  acceptButton.addEventListener("click", () => {

    saveConsent("accepted");

    startAnalytics();

    hideBanner();

    settings.focus({
      preventScroll: true
    });

  });

  rejectButton.addEventListener("click", () => {

    saveConsent("rejected");

    hideBanner();

    stopAnalytics();

    settings.focus({
      preventScroll: true
    });

  });

  settings.addEventListener("click", () => {

    if (banner.hidden) {

      showBanner();

      acceptButton.focus({
        preventScroll: true
      });

    } else {

      hideBanner();

    }

  });

  // KÜPSISTE NÕUSOLEKU KONTROLL

  function applyConsent() {

    const consent = getConsent();

    if (consent === "accepted") {

      startAnalytics();

      hideBanner();

    } else if (consent === "rejected") {

      hideBanner();

      stopAnalytics();

    } else {

      showBanner();

      stopAnalytics();

    }

  }

  window.addEventListener("storage", (event) => {

    if (
      event.key === STORAGE_KEY ||
      event.key === null
    ) {

      applyConsent();

    }

  });

  applyConsent();

})();
