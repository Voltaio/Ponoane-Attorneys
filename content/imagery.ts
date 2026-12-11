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
  brief: string;
  photo: Fact<Photo>;
};

const slot = (id: string, kind: ImageSlot["kind"], page: string, ratio: ImageSlot["ratio"], brief: string): ImageSlot => ({
  id,
  kind,
  page,
  ratio,
  brief,
  photo: pending(`${kind === "firm" ? "photograph from the firm" : "supporting photograph"}: ${brief}`),
});

/**
 * One photographic language for every slot: natural, neutral light from one
 * side; stone, paper, brass and dark timber; deep shadow that reads as navy;
 * no people looking at the camera, no gavels, no courtroom, no handshake.
 */
export const imagery = {
  "home-firm": slot("home-firm", "editorial", "Home, the firm", "3 / 2", "an architectural interior in stone: a colonnade or corridor in raking side light, no people"),
  "about-architecture": slot("about-architecture", "editorial", "About, band", "21 / 9", "a long view down a stone corridor or arcade, deep shadow, one source of daylight"),
  "about-detail": slot("about-detail", "editorial", "About, margin", "4 / 5", "a close detail of a fountain pen resting on laid paper, shallow focus"),
  "conveyancing-documents": slot("conveyancing-documents", "editorial", "Conveyancing", "3 / 2", "a title deed or bound documents with a brass key on a stone or timber surface, from above"),
  "notarial-seal": slot("notarial-seal", "editorial", "Notarial services", "1 / 1", "a notarial seal or embossing press with a sheet of heavy paper, close, side light"),
  "litigation-architecture": slot("litigation-architecture", "editorial", "Litigation", "21 / 9", "monumental columns or a stair in near darkness, light catching the edges"),
  "labour-meeting": slot("labour-meeting", "editorial", "Labour law", "16 / 9", "an empty meeting table with two chairs in window light, no people, no screens"),
  "contact-office": slot("contact-office", "firm", "Contact", "3 / 2", "the firm's own entrance or reception in Bloemfontein, early or late light"),
} satisfies Record<string, ImageSlot>;

export type ImageSlotId = keyof typeof imagery;
