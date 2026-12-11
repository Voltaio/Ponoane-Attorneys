/**
 * Facts about the firm. Every value here is confirmed: it comes from the
 * firm's representative, Thabo Mabotsa, or from the firm's company profile
 * (supplied by him on 11 December 2026). Where the two differ, his word wins.
 *
 * Nothing unknown is shown on the site. What the firm has still to supply is
 * kept in content/awaiting.ts and is never rendered.
 */
export const site = {
  name: "Ponoane Attorneys, Notaries & Conveyancers",
  shortName: "Ponoane Attorneys",
  descriptor: "Attorneys, Notaries & Conveyancers",
  /**
   * The registered name, confirmed by Thabo Mabotsa on 11 December 2026. It
   * is "Inc.", not the "(Pty) Ltd" that the company profile gives.
   */
  legalName: "Ponoane Attorneys Inc.",
  founder: "Monise Jacob Ponoane",
  founded: { year: 2003, month: "January", iso: "2003-01" },
  city: "Bloemfontein",
  province: "Free State",
  country: "South Africa",
  countryCode: "ZA",
  locale: "en_ZA",
  language: "en-ZA",

  /**
   * A record of where the copy stands. It is "draft" until the firm has
   * reviewed all of it. No page that is switched on shows this status.
   */
  copyStatus: "draft" as "draft" | "approved",

  /**
   * Parts of the site that can be switched off without removing their pages.
   *
   * insights: off until there are articles the firm has written or approved.
   * While it is off the section is absent from the navigation, the homepage,
   * the service pages and the sitemap, and its addresses answer "not found".
   * The three outlines in content/insights are kept for when it returns.
   *
   * clientNames: the company profile names clients. They are shown as the
   * profile gives them. A law firm should publish a client's name only with
   * that client's consent, so set this to false to show the kinds of client
   * instead until each one has agreed.
   */
  features: { insights: false as boolean, clientNames: true as boolean },

  /**
   * Contact details, exactly as Thabo Mabotsa supplied them on 11 December
   * 2026, including the two contact persons and their mobile numbers, which
   * he asked to have published. Nothing has been added to them.
   */
  contact: {
    /** The address as it is set on the page, one line each. */
    addressLines: ["Room 110, 1st Floor, Library House", "44 West Burger Street", "Bloemfontein, 9301"],
    streetAddress: "Room 110, 1st Floor, Library House, 44 West Burger Street",
    building: "Library House",
    street: "44 West Burger Street",
    suite: "Room 110, 1st Floor",
    postalCode: "9301",
    postalLines: ["P.O. Box 1445", "Bloemfontein"],
    telephone: "051 430 7700",
    /** The same number in international form, for links and structured data. */
    telephoneE164: "+27514307700",
    fax: "051 430 7701",
    faxE164: "+27514307701",
    /** The people to ask for. No role is given for either, because none was supplied. */
    persons: [
      { name: "Mr M.J. Ponoane", mobile: "083 381 3881", mobileE164: "+27833813881" },
      { name: "Ms Keneuwe Ponoane", mobile: "083 863 3912", mobileE164: "+27838633912" },
    ],
    email: "ponoaneattorneys@gmail.com",
    /** Company profile, "Current physical location". */
    district: "Central Business District",
    /**
     * Opens the address in Google Maps in a new tab. Nothing from Google is
     * loaded until a visitor follows the link.
     */
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=Library+House%2C+44+West+Burger+Street%2C+Bloemfontein%2C+9301",
  },
} as const;

export const copyIsDraft = site.copyStatus === "draft";
