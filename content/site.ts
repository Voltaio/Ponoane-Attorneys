import { pending, type Fact } from "./types";

/**
 * Facts about the firm. Confirmed facts are plain values. Everything else is
 * pending(...) and shows on the site as a marked placeholder until the firm
 * supplies it. Replace a pending(...) with the confirmed value and the
 * placeholder disappears everywhere it is used.
 *
 * The authority for the firm's facts is its company profile ("Company Profile
 * for Ponoane Attorneys", supplied by Thabo Mabotsa on 11 December 2026).
 * Where a line below comes from it, the comment says so.
 */
export const site = {
  name: "Ponoane Attorneys, Notaries & Conveyancers",
  shortName: "Ponoane Attorneys",
  descriptor: "Attorneys, Notaries & Conveyancers",
  /** Company profile, "The origin of the firm". */
  legalName: "Ponoane Attorneys (Pty) Ltd",
  founder: "Monise Jacob Ponoane",
  founded: { year: 2003, month: "January", iso: "2003-01" },
  city: "Bloemfontein",
  province: "Free State",
  country: "South Africa",
  countryCode: "ZA",
  locale: "en_ZA",
  language: "en-ZA",

  /**
   * "draft" marks proposed copy as awaiting the firm's review wherever it
   * appears. Set to "approved" once the firm has reviewed all copy.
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
   * Contact details. The address, telephone number and email address were
   * confirmed by Thabo Mabotsa on 11 December 2026; the address is worded as
   * he gave it (the company profile says "Suite 110, First Floor"). The
   * postal address, fax number and contact person are from the company
   * profile. The profile also lists two mobile numbers, which are left off
   * the public site until the firm asks for them. Office hours and the map
   * position are still pending.
   */
  contact: {
    /** The address as it is set on the page, one line each. */
    addressLines: ["Room 110, 1st Floor, Library House", "44 West Burger Street", "Bloemfontein, 9301"],
    streetAddress: "Room 110, 1st Floor, Library House, 44 West Burger Street",
    building: "Library House",
    street: "44 West Burger Street",
    suite: "Room 110, 1st Floor",
    postalCode: "9301",
    telephone: "051 430 7700",
    /** The same number in international form, for links and structured data. */
    telephoneE164: "+27514307700",
    email: "ponoaneattorneys@gmail.com",
    postalLines: ["P.O. Box 1445", "Bloemfontein"],
    fax: "051 430 7701",
    faxE164: "+27514307701",
    person: "Mr M.J. Ponoane",
    /** Company profile, "Current physical location". */
    district: "Central Business District",
    officeHours: pending("office hours") as Fact,
    /**
     * Opens the address in Google Maps in a new tab. Nothing from Google is
     * loaded until a visitor follows the link.
     */
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=Library+House%2C+44+West+Burger+Street%2C+Bloemfontein%2C+9301",
    /** Latitude and longitude, for an embedded map if one is ever wanted. */
    geo: pending("map position, if an embedded map is wanted") as Fact<{ lat: number; lng: number }>,
  },

  legal: {
    registrations: pending(
      "registration details the firm must or wishes to display, for example Legal Practice Council and VAT numbers",
    ) as Fact,
    informationOfficer: pending("name and contact details of the firm's Information Officer") as Fact,
    paiaManual: pending("link to the firm's access-to-information manual, if it has one") as Fact,
  },
} as const;

export const copyIsDraft = site.copyStatus === "draft";
