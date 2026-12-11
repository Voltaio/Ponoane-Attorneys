import { pending, type Fact } from "./types";

/**
 * The asset register for supporting photography.
 *
 * "firm" slots show the real firm, its premises or its people. They are only
 * ever filled with photography the firm supplies, so nothing misrepresents it.
 * "editorial" slots are atmosphere: architecture, paper, instruments, light.
 * They may be filled with a correctly licensed photograph that passes the
 * brief, and the source and licence are recorded here when one is used.
 *
 * Until a slot has an approved photograph it renders as a drawn, labelled
 * panel at its final ratio, so the layout does not shift when the image arrives.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  source: string;
  licence: string;
  /** CSS object-position, when the default centre crop loses the subject. */
  focus?: string;
};

export type ImageSlot = {
  id: string;
  kind: "firm" | "editorial";
  page: string;
  ratio: `${number} / ${number}`;
  /** A taller ratio for phones, where a panoramic band would shrink to a strip. */
  ratioSmall?: `${number} / ${number}`;
  brief: string;
  photo: Fact<Photo>;
};

type SlotOptions = { ratioSmall?: ImageSlot["ratio"]; photo?: Photo };

const slot = (
  id: string,
  kind: ImageSlot["kind"],
  page: string,
  ratio: ImageSlot["ratio"],
  brief: string,
  options: SlotOptions = {},
): ImageSlot => ({
  id,
  kind,
  page,
  ratio,
  ratioSmall: options.ratioSmall,
  brief,
  photo: options.photo ?? pending(`${kind === "firm" ? "photograph from the firm" : "supporting photograph"}: ${brief}`),
});

/*
  Images supplied by the client on 11 December 2026. The client made them with
  an AI image tool and has not yet said which one, so the licence line stays
  open until the tool's terms for commercial use are confirmed. The files in
  public/media are the supplied files, byte for byte, except where a line
  below says a file is a crop.
*/
const suppliedSource = "Supplied by the client on 11 December 2026. Made with an AI image tool; the tool has not been stated.";
const suppliedLicence = "Client-supplied. The generating tool's terms for commercial use are still to be confirmed by the client.";

const stillLife: Photo = {
  src: "/media/still-life-hand.jpg",
  width: 1200,
  height: 896,
  alt: "A marble hand resting on a marble and brass plinth, beside a brass inkwell, a fountain pen and a document closed with a wax seal.",
  source: suppliedSource,
  licence: suppliedLicence,
};

const penDetail: Photo = {
  src: "/media/still-life-pen-detail.jpg",
  width: 520,
  height: 650,
  alt: "A fountain pen lying beside an open brass inkwell on a marble plinth.",
  source: `${suppliedSource} This file is a crop of still-life-hand.jpg and is otherwise unaltered.`,
  licence: suppliedLicence,
};

const statueSeal: Photo = {
  src: "/media/statue-seal.jpg",
  width: 1200,
  height: 896,
  alt: "A marble statue holding a brass seal above a stepped marble and brass plinth in a vaulted hall.",
  source: suppliedSource,
  licence: suppliedLicence,
};

/**
 * One photographic language for every slot: natural, neutral light from one
 * side; stone, paper, brass and dark timber; deep shadow that reads as navy;
 * no people looking at the camera, no gavels, no courtroom, no handshake.
 */
export const imagery = {
  "home-firm": slot("home-firm", "editorial", "Home, the firm", "3 / 2", "a still life in stone and brass that rewards a close look", { photo: stillLife }),
  "about-architecture": slot("about-architecture", "editorial", "About, before the stairway", "21 / 9", "a stone stairway rising towards daylight, seen from its foot, deep shadow, no people. The profile heads the firm's achievements 'walking up the stairway'", { ratioSmall: "4 / 3" }),
  "about-detail": slot("about-detail", "editorial", "About, margin", "4 / 5", "a close detail of a fountain pen, shallow focus", { photo: penDetail }),
  "conveyancing-documents": slot("conveyancing-documents", "editorial", "Property law and conveyancing", "3 / 2", "a title deed or bound documents with a brass key on a stone or timber surface, from above"),
  "notarial-seal": slot("notarial-seal", "editorial", "Notarial services", "4 / 3", "a notarial seal about to be impressed, close, side light", { photo: statueSeal }),
  "litigation-architecture": slot("litigation-architecture", "editorial", "Civil litigation", "21 / 9", "the Supreme Court of Appeal in Bloemfontein, where the firm appears: the real building in early or late light, not a stock courthouse", { ratioSmall: "4 / 3" }),
  "labour-meeting": slot("labour-meeting", "editorial", "Labour law", "16 / 9", "an empty meeting table with two chairs in window light, no people, no screens", { ratioSmall: "4 / 3" }),
  "contact-office": slot("contact-office", "firm", "Contact", "3 / 2", "Library House at 44 West Burger Street, or the firm's own entrance or reception on its first floor, early or late light"),
} satisfies Record<string, ImageSlot>;

export type ImageSlotId = keyof typeof imagery;
