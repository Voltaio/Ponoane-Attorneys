import { pending } from "./types";

/**
 * What the firm has still to supply or confirm before the site is made
 * public. NOTHING in this list is shown on the site. Every page is written
 * from what is known, and where a fact is missing the page says nothing about
 * it instead of showing a gap. `npm run placeholders` prints this list.
 *
 * When the firm supplies an item, write it into the content file it belongs
 * to and delete its line here.
 */
export const awaiting = {
  contact: [
    pending("office hours, to add to the contact page"),
    pending("the role of Ms Keneuwe Ponoane, if the firm wishes one shown beside her name"),
  ],
  firm: [
    pending("registration details the firm must or wishes to display, for example Legal Practice Council and VAT numbers"),
    pending("the firm's other directors and staff, with their roles, if it wishes them profiled"),
    pending("each named client's consent to being listed on the site"),
    pending("the firm's confirmation of the statement that it is among the very few black-owned firms rendering conveyancing and notarial services"),
    pending("the firm's confirmation of the statement about its trust and business banking accounts"),
    pending("confirmation that the years of experience by field below 27 are current (27 years overall is confirmed)"),
  ],
  privacy: [
    pending("the name of the firm's Information Officer"),
    pending("a link to the firm's access-to-information manual, if it has one"),
    pending("how long the firm keeps enquiries that do not become matters"),
    pending("the date on which the firm approves the privacy notice"),
    pending("the service providers that carry enquiry email and host the website, once they are chosen"),
  ],
  services: [
    pending("citations of the firm's reported cases, if it wishes to list them"),
    pending("the ombud offices before which the firm acts, and the kinds of complaint it takes on"),
    pending("the kinds of forensic investigation the firm undertakes, and for whom"),
    pending("the areas of legal compliance on which the firm advises"),
    pending("the environmental matters the firm takes on, and for whom"),
    pending("the medico-legal matters the firm takes on, in its own words"),
    pending("whether the firm acts for both employers and employees, and how conflicts of interest are handled"),
    pending("what the firm does in the administration of estates, in its own words"),
    pending("fees and typical timings, if the firm wishes to state any"),
  ],
} as const;
