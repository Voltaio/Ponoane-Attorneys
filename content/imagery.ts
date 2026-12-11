/**
 * The plate register: every photograph on the site, the position it holds and
 * whether that position is meant to move.
 *
 * The seventeen photographs were supplied by the client on 11 December 2026
 * as the site's campaign ("ponoane-website-photos.zip", with a note of the
 * position each one holds). The client made them with Google's AI image tools;
 * the files in public/media are the supplied files, byte for byte, under
 * plainer names. They are atmosphere. None of them is a photograph of the
 * firm, its premises, its people or a real court, and no caption says
 * otherwise.
 *
 * FILM. Each plate can carry a short silent loop made from its still. Add a
 * `film` to a plate and the site plays it over the still wherever that plate
 * appears, once it is in view and the visitor's settings allow it; nothing
 * else needs to change. `direction` records the intent for each position:
 * "film" where genuine movement would add something, "still" where the
 * photograph is stronger left alone. `shot` is the brief for the clip.
 * No plate has a film yet: clips are made with an image-to-video tool, and
 * none has been approved or paid for.
 */
export type Film = {
  /** H.264 MP4, the source every browser plays. */
  mp4: string;
  /** Optional smaller WebM (VP9 or AV1), offered first. */
  webm?: string;
  /** Optional lighter cut for phones. Left out, phones keep the still. */
  mp4Small?: string;
};

export type Plate = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position, when a centre crop would lose the subject. */
  focus?: string;
  direction: "film" | "still";
  /** The brief for the clip, or why the plate stays still. */
  shot: string;
  film?: Film;
};

const wide = { width: 1376, height: 768 } as const;
const standard = { width: 1200, height: 896 } as const;

export const plates = {
  statue: {
    src: "/media/statue.jpg",
    ...wide,
    alt: "A marble statue of Justice in a stone hall, holding a pair of brass scales level in her raised hand.",
    direction: "film",
    shot: "Already moving: only the scales swing, half a degree each way, on layers cut from this photograph. A film is not needed here.",
  },
  highCourt: {
    src: "/media/high-court-facade.jpg",
    ...wide,
    alt: "A sandstone court building with a carved pediment and a portico of tall columns above a wide flight of steps.",
    direction: "film",
    shot: "Locked-off camera. Thin cloud drifts slowly left to right behind the pediment and a soft band of sunlight crosses the columns. The building does not move.",
  },
  courtroom: {
    src: "/media/appellate-courtroom.jpg",
    ...wide,
    alt: "An empty panelled courtroom with tall arched windows, seen from the public benches towards the bench.",
    direction: "film",
    shot: "Locked-off camera. Daylight from the tall windows strengthens and eases as cloud passes; dust drifts in the shafts of light. Nothing in the room moves.",
  },
  constitutional: {
    src: "/media/practice-constitutional.jpg",
    ...wide,
    alt: "A marble statue's hand writing on a sheet of paper with a quill, a bound book held in its other hand.",
    focus: "40% 50%",
    direction: "still",
    shot: "Stays still. A marble hand that moves stops being marble.",
  },
  civilLitigation: {
    src: "/media/practice-civil-litigation.jpg",
    ...standard,
    alt: "A marble statue seen over its shoulder, its hand resting a gavel on a marble and brass block in a vaulted hall.",
    focus: "50% 60%",
    direction: "film",
    shot: "Locked-off camera, over the shoulder. Light from the arched window slides slowly across the far wall and the dust in the air turns. The statue and the gavel do not move.",
  },
  commercial: {
    src: "/media/practice-commercial.jpg",
    ...wide,
    alt: "A long stone hall with arches along one side and tall windows along the other, its dark floor polished.",
    direction: "film",
    shot: "Locked-off camera down the hall. The window light on the polished floor brightens and fades as cloud passes outside. Architecture perfectly rigid.",
  },
  disciplinary: {
    src: "/media/practice-disciplinary.jpg",
    ...standard,
    alt: "A wooden gavel with engraved brass bands resting on a round marble and brass plinth, with shelves of books behind.",
    focus: "50% 62%",
    direction: "film",
    shot: "Locked-off camera. One slow glint of light travels along the brass band of the gavel and fades; the books behind stay in shadow. Nothing moves.",
  },
  labour: {
    src: "/media/practice-labour.jpg",
    ...wide,
    alt: "A marble statue's hands working a block of stone with a mallet and a chisel.",
    direction: "still",
    shot: "Stays still. The hands must not move.",
  },
  forensic: {
    src: "/media/practice-forensic.jpg",
    ...wide,
    alt: "A brass magnifying glass lying on an open ledger on a slate desk, with white gloves and a pen beside it.",
    direction: "film",
    shot: "Locked-off camera. A slow change of window light travels across the open ledger and glints once on the rim of the glass. No object moves.",
  },
  environmental: {
    src: "/media/practice-environmental.jpg",
    ...standard,
    alt: "A marble hand resting on a marble and brass plinth, beside a brass inkwell, a fountain pen and a document closed with a wax seal.",
    focus: "50% 58%",
    direction: "still",
    shot: "Stays still.",
  },
  property: {
    src: "/media/practice-property.jpg",
    ...standard,
    alt: "A marble statue holding open a parchment scroll closed with a red wax seal, above a marble and brass plinth.",
    focus: "45% 55%",
    direction: "film",
    shot: "Locked-off camera. Light from the high window drifts across the vault and the parchment; dust in the air. The statue and the scroll do not move.",
  },
  deedsDesk: {
    src: "/media/deeds-desk.jpg",
    ...standard,
    alt: "A desk by a window with an open book, a sheaf of papers in a brass clip, a laptop, and a fountain pen beside a wax seal on a leather folder.",
    direction: "still",
    shot: "Stays still. A screen that flickers would cheapen it.",
  },
  nocturne: {
    src: "/media/nocturne-folios.jpg",
    ...wide,
    alt: "A stack of deckle-edged papers under a brass rule on a dark stone ledge, in a single shaft of light.",
    focus: "70% 50%",
    direction: "film",
    shot: "Locked-off camera. The single shaft of light breathes very slowly and fine dust drifts through it. The papers and the rule do not move.",
  },
  boardroom: {
    src: "/media/boardroom-briefs.jpg",
    ...standard,
    alt: "A boardroom table with ribbon-tied bundles of papers, a set of plans, a small brass balance and a pair of spectacles on a leather folder.",
    focus: "0% 100%",
    direction: "still",
    shot: "Stays still.",
  },
  contactDesk: {
    src: "/media/contact-desk.jpg",
    ...standard,
    alt: "A desk by a window with a pair of brass scales, an open laptop, an open book and a document with a pen on a clipboard.",
    direction: "still",
    shot: "Stays still.",
  },
  sealStatue: {
    src: "/media/notarial-seal-statue.jpg",
    ...standard,
    alt: "A marble statue holding a brass seal above a stepped marble and brass plinth in a vaulted hall.",
    direction: "film",
    shot: "Locked-off low angle. Light from the round windows shifts across the coffered vault; dust in the beams. The statue and the seal do not move.",
  },
  statutes: {
    src: "/media/marble-statutes.jpg",
    ...standard,
    alt: "Three marble-bound volumes with a red ribbon marker beside a cast-iron embossing press, on a marble base.",
    focus: "50% 60%",
    direction: "film",
    shot: "Locked-off camera. A soft raking light crosses the marble volumes from left to right and settles; fine dust in the air. The ribbon and the embosser do not move.",
  },
} satisfies Record<string, Plate>;

export type PlateId = keyof typeof plates;
