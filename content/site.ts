import { pending, type Fact } from "./types";

/**
 * Facts about the firm. Confirmed facts are plain values. Everything else is
 * pending(...) and shows on the site as a marked placeholder until the firm
 * supplies it. Replace a pending(...) with the confirmed value and the
 * placeholder disappears everywhere it is used.
 */
export const site = {
  name: "Ponoane Attorneys, Notaries & Conveyancers",
  shortName: "Ponoane Attorneys",
  descriptor: "Attorneys, Notaries & Conveyancers",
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

  contact: {
    streetAddress: pending("street address") as Fact,
    postalCode: pending("postal code") as Fact,
    telephone: pending("telephone number") as Fact,
    email: pending("email address") as Fact,
    officeHours: pending("office hours") as Fact,
    /** Latitude and longitude, used for the map once the address is confirmed. */
    geo: pending("map location, once the address is confirmed") as Fact<{ lat: number; lng: number }>,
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
