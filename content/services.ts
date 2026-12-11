import type { PlateId } from "./imagery";

/**
 * The firm's eight fields of practice, in the order of its company profile
 * ("Nature of our work"). The eighth, "Property law, notaries and
 * conveyancers", is one page that covers all three, as the profile groups them.
 *
 * How this copy is written. Each page explains what the work involves, the
 * matters it addresses, who it serves, why a client might need it and what
 * the firm brings to it. Two kinds of statement are kept apart:
 *
 *   Statements about the firm and Mr Ponoane (what the firm practises, the
 *   forums, admissions, appointments, clients and years of experience) are
 *   the company profile's. Nothing is said of the firm that the profile does
 *   not support, and no service is claimed that it does not name.
 *
 *   Statements about the law (what a field covers, how a matter ordinarily
 *   runs, when people need it) are general explanation. They describe the
 *   field, not a promise by the firm, and state no time limits, costs or
 *   outcomes.
 *
 * The profile names two fields (forensic and compliance work; environmental
 * and medico-legal work) without describing them. Those pages explain the
 * field and say only that the firm practises in it. What the firm has still
 * to supply is listed in content/awaiting.ts and is not shown anywhere.
 *
 * No statement here is legal advice.
 */

export type Row = { title: string; note: string };
export type Side = { heading: string; intro: string; items: readonly string[] };

export type Block =
  /** Courts or forums, the highest last: set as a ladder. */
  | { kind: "ladder"; heading: string; intro?: string; rows: readonly Row[] }
  /** The stages of a matter, in order. */
  | { kind: "steps"; heading: string; intro?: string; rows: readonly Row[] }
  /** Two or three things side by side. */
  | { kind: "cells"; heading: string; intro?: string; rows: readonly Row[] }
  /** Two audiences, each with its own list. */
  | { kind: "split"; heading: string; sides: readonly [Side, Side] }
  /** A short list of names: places, courts, instruments. */
  | { kind: "names"; heading: string; intro: string; names: readonly string[] };

export type Service = {
  slug: string;
  /** The full title, as the navigation and the page give it. */
  name: string;
  shortName: string;
  /** Two lines for a card. */
  summary: string;
  /** Where the work is done: courts, forums or offices. */
  forums: readonly string[];
  /** The opening of the page, set in the display face: what the work is. */
  lead: string;
  /** The matters the field addresses, and the firm's place in it. */
  body: readonly string[];
  /** What the work covers. */
  scope: readonly string[];
  /**
   * The people and situations the work serves. Labour law has none here: its
   * two audiences are set side by side in a block of their own.
   */
  clients?: { heading: string; intro?: string; items: readonly string[] };
  blocks: readonly Block[];
  /** What the firm's assistance brings. */
  value: { heading: string; body: readonly string[] };
  /** One line under the page's second photograph. */
  note: string;
  /** For the practitioner panel: the standing and experience that bear on this field. */
  practitioner: { standing: readonly string[]; years: readonly { field: string; years: number }[] };
  plate: PlateId;
  companion: PlateId;
  meta: { title: string; description: string };
};

export const services: readonly Service[] = [
  {
    slug: "constitutional-law",
    name: "Constitutional Law & Bill of Rights",
    shortName: "Constitutional law",
    summary: "Protecting the rights the Bill of Rights gives every person, in the High Court, the Supreme Court of Appeal and the Constitutional Court.",
    forums: ["High Court", "Supreme Court of Appeal", "Constitutional Court"],
    lead: "The Constitution is the supreme law of South Africa, and its Bill of Rights belongs to everyone in the country. Constitutional practice is the work of giving those rights effect when they are limited, ignored or denied.",
    body: [
      "Rights on paper do not enforce themselves. When a law, a decision of the state or the conduct of another person cuts across a right the Constitution protects, such as equality, dignity, fair administrative action or access to the courts, the remedy lies with the courts. A court may set a decision aside, declare conduct unlawful and grant whatever relief is just.",
      "This field stands first among the firm's practice areas and at the centre of its mission: to stand for its clients against marginalisation and discrimination in any form, and to defend for them the gains of South Africa's democracy. The firm regards the Constitution and the Bill of Rights as its principal tool in protecting its clients' integrity, families and prosperity.",
    ],
    scope: [
      "Advice on the rights the Bill of Rights protects, and how they apply to a client's circumstances",
      "Challenges to unfair discrimination and unequal treatment",
      "Applications to court where a right has been infringed or is under threat",
      "Appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court",
    ],
    clients: {
      heading: "Who turns to this work",
      intro: "Constitutional matters seldom announce themselves as such. They tend to begin as something closer to home.",
      items: [
        "A person or family treated unfairly or unequally by a public body, or by someone with more power",
        "A decision by an official or an organ of state, taken without a fair process or without lawful authority",
        "A community or organisation whose members' rights are at stake",
        "A dispute in another field of law that turns on a constitutional question",
      ],
    },
    blocks: [
      {
        kind: "ladder",
        heading: "Three courts, one right of appearance.",
        intro: "A constitutional matter can travel the full height of the court system. Mr Ponoane holds right of appearance at each level.",
        rows: [
          { title: "High Court", note: "Where a constitutional matter ordinarily begins." },
          { title: "Supreme Court of Appeal", note: "Hears appeals from the High Court. It sits in Bloemfontein, where the firm practises." },
          { title: "Constitutional Court", note: "The highest court in South Africa, and the final word on the Constitution." },
        ],
      },
    ],
    value: {
      heading: "Prepared for every court the matter can reach.",
      body: [
        "A constitutional case rests on careful preparation: the facts properly established, the right precisely identified and the relief framed so that a court is able to grant it.",
        "The firm brings to that work a director admitted to appear in every court a constitutional matter can reach, and 25 years of experience in litigation. It also brings its location. Appeals to the Supreme Court of Appeal are heard in Bloemfontein, the city in which the firm practises.",
      ],
    },
    note: "The Constitution and the Bill of Rights: in the words of the firm's mission, its major tool.",
    practitioner: {
      standing: ["Right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court"],
      years: [{ field: "Litigation", years: 25 }],
    },
    plate: "constitutional",
    companion: "statutes",
    meta: {
      title: "Constitutional law and Bill of Rights attorneys, Bloemfontein",
      description:
        "Constitutional law and Bill of Rights work from a Bloemfontein firm whose director has right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court.",
    },
  },
  {
    slug: "civil-litigation",
    name: "Civil Litigation & Appellate Practice",
    shortName: "Civil litigation",
    summary: "Disputes resolved through the courts, from the lower courts to the Supreme Court of Appeal: civil and commercial claims, Road Accident Fund claims and the recovery of debt.",
    forums: ["Lower courts", "High Court", "Supreme Court of Appeal"],
    lead: "Litigation is the resolution of a dispute through the courts. Most of the work is done long before anyone enters a courtroom, and many matters are settled without reaching one.",
    body: [
      "The firm conducts civil litigation at every level of the ordinary courts: the lower courts, where most claims begin, the High Court and the Supreme Court of Appeal. Its matters include reportable judgments.",
      "Mr Ponoane's practice takes in civil and commercial disputes, criminal matters, claims against the Road Accident Fund, the recovery of debt and matters of municipal law. He currently has matters before the High Court and the Supreme Court of Appeal.",
      "Because the Supreme Court of Appeal sits in Bloemfontein, attorneys elsewhere in South Africa instruct the firm as their correspondent, relying on it to attend to their matters before the courts that sit in the city.",
    ],
    scope: [
      "Civil claims and defences in the lower courts and the High Court",
      "Appeals, including appeals to the Supreme Court of Appeal",
      "Commercial disputes",
      "Criminal matters",
      "Claims against the Road Accident Fund",
      "Debt collection",
      "Matters of municipal law",
      "Correspondent work in Bloemfontein for attorneys elsewhere in South Africa",
    ],
    clients: {
      heading: "Who turns to this work",
      intro: "People come to a litigation attorney at a difficult moment. It is usually one of these.",
      items: [
        "You are owed money, or performance of an agreement, and your requests have gone unanswered",
        "You have been served with a summons or an application and must respond in time",
        "You have been injured in a road accident and need to claim from the Road Accident Fund",
        "You, or someone close to you, face a criminal charge",
        "A judgment has been given and an appeal is being considered",
        "You are an attorney outside Bloemfontein with a matter before a court in the city",
      ],
    },
    blocks: [
      {
        kind: "steps",
        heading: "How a dispute ordinarily runs.",
        intro: "Every matter is different, and settlement remains possible at each stage. In broad terms, these are the steps.",
        rows: [
          { title: "Assessment", note: "The firm hears what happened, reads the documents and says plainly where the client stands before any step is taken." },
          { title: "Demand and discussion", note: "Most disputes begin with a letter. Many are resolved at this point, by correspondence or a meeting, without proceedings being issued." },
          { title: "Pleadings", note: "If the matter proceeds, each side sets out its case in writing: a summons or an application, and the answer to it." },
          { title: "Preparation", note: "Documents are exchanged, witnesses are consulted and the evidence is put in order." },
          { title: "Hearing", note: "The matter is argued before the court, or resolved by an agreement that is made an order of court." },
          { title: "Judgment and after", note: "The court decides. Where an order must be carried out, the steps to enforce it follow. Where it should be challenged, an appeal is considered." },
        ],
      },
    ],
    value: {
      heading: "Candour first, then the case.",
      body: [
        "Litigation rewards preparation and candour. A client is entitled to know early how strong the case is, what pursuing it is likely to involve, and whether a negotiated outcome would serve better than a judgment.",
        "The firm's litigation practice rests on 25 years of experience, and 22 in the recovery of debt.",
      ],
    },
    note: "From the lower courts to the Supreme Court of Appeal, which sits in Bloemfontein.",
    practitioner: {
      standing: ["Right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court"],
      years: [
        { field: "Litigation", years: 25 },
        { field: "Debt collection", years: 22 },
      ],
    },
    plate: "civilLitigation",
    companion: "nocturne",
    meta: {
      title: "Civil litigation attorneys in Bloemfontein",
      description:
        "Civil and commercial litigation, appeals, Road Accident Fund claims and debt collection, from the lower courts to the Supreme Court of Appeal in Bloemfontein.",
    },
  },
  {
    slug: "commercial-banking-insurance",
    name: "Commercial, Banking & Insurance Law",
    shortName: "Commercial, banking & insurance",
    summary: "Contracts drafted and interpreted, and disputes with banks and insurers resolved through the ombud offices and the courts.",
    forums: ["Ombud offices", "The courts"],
    lead: "Commercial law governs the agreements on which business runs. Banking and insurance law govern a client's dealings with the institutions that hold their money and carry their risk, and what can be done when those dealings go wrong.",
    body: [
      "Much of this work is preventive. A well-drafted contract, clear about what each party must do and what follows if they do not, prevents most disputes before they begin. The firm drafts and interprets contracts, a discipline in which it has 23 years of experience.",
      "When a dispute does arise with a bank or an insurer, there are two routes. A complaint may be referred to the relevant ombud, a process designed to resolve matters without the cost of litigation. Or the matter may be taken to court. The firm practises on both routes, and advises on which of them suits the matter.",
    ],
    scope: [
      "The drafting and interpretation of contracts",
      "Disputes with banks and other lenders",
      "Disputes with insurers",
      "Complaints referred to the ombud offices",
      "Commercial litigation in the courts",
      "The recovery of commercial debt",
    ],
    clients: {
      heading: "Who turns to this work",
      items: [
        "A business entering an agreement on which it needs to be able to rely",
        "A party to a contract whose meaning or performance is now in dispute",
        "A policyholder whose claim an insurer has rejected or reduced",
        "A bank customer or borrower who believes an account has been wrongly handled",
        "A company or public body owed money that ordinary requests have not recovered",
      ],
    },
    blocks: [
      {
        kind: "cells",
        heading: "Two routes to a resolution.",
        rows: [
          {
            title: "Through the ombud offices",
            note: "A complaint against a bank or an insurer can be referred to the relevant ombud before, or instead of, going to court. The process is less formal than litigation, and it rewards a complaint that has been properly prepared.",
          },
          {
            title: "Through the courts",
            note: "Where a matter cannot be resolved there, or does not belong there, it proceeds as civil or commercial litigation in the appropriate court.",
          },
        ],
      },
    ],
    value: {
      heading: "Advice that begins with the documents.",
      body: [
        "Commercial disputes are decided on documents: what the contract says, what the policy covers, what the correspondence shows. The firm reads them closely before it advises, because that reading usually decides whether a matter should be negotiated, referred to an ombud or taken to court.",
      ],
    },
    note: "The drafting and interpretation of contracts: 23 years of experience.",
    practitioner: {
      standing: ["Commercial litigation is among the matters he attends to"],
      years: [
        { field: "Contracts: drafting and interpretation", years: 23 },
        { field: "Litigation", years: 25 },
        { field: "Debt collection", years: 22 },
      ],
    },
    plate: "commercial",
    companion: "deedsDesk",
    meta: {
      title: "Commercial, banking and insurance law attorneys, Bloemfontein",
      description:
        "Commercial, banking and insurance law in Bloemfontein: contracts drafted and interpreted, and disputes resolved through the ombud offices and the courts.",
    },
  },
  {
    slug: "disciplinary-proceedings",
    name: "Disciplinary Proceedings",
    shortName: "Disciplinary proceedings",
    summary: "Disciplinary hearings prepared, presented and chaired for the union, corporate and government sectors.",
    forums: ["Unions", "Corporate", "Government"],
    lead: "A disciplinary hearing decides whether an employee has committed misconduct, and what should follow. To withstand challenge afterwards, it must be fair in both its process and its outcome.",
    body: [
      "The firm acts in disciplinary proceedings across the union, corporate and government sectors. It prepares and presents cases, it represents those who must answer them and, where an independent person is needed, Mr Ponoane chairs the hearing.",
      "He comes to that chair with experience of presiding and adjudicating in different forums. As a former part-time Commissioner of the CCMA, of the Public Health and Social Development Sectoral Bargaining Council and of the Dispute Resolution Centre for the Free State and Northern Cape, he knows how a hearing is examined when its outcome is later challenged.",
    ],
    scope: [
      "Chairing disciplinary hearings as an independent chairperson",
      "Preparing and presenting a case at a hearing",
      "Representing employees and union members who face charges",
      "Proceedings in the union, corporate and government sectors",
    ],
    clients: {
      heading: "Who turns to this work",
      items: [
        "An employer that needs a hearing properly run, and an outcome that will stand",
        "A municipality or government department applying its disciplinary code to a serious charge",
        "A trade union representing a member who has been charged",
        "An organisation that needs an independent chairperson because a matter is senior, sensitive or contested",
      ],
    },
    blocks: [
      {
        kind: "cells",
        heading: "Three sectors, seen from each side.",
        rows: [
          {
            title: "Unions",
            note: "Mr Ponoane served as Legal Officer to the Food and Allied Workers Union, and the firm counts a trade union among its clients.",
          },
          { title: "Corporate", note: "The firm acts for a number of corporate clients, for whom a fair hearing is both a legal duty and sound management." },
          { title: "Government", note: "Its clients include Free State municipalities and provincial government departments, where discipline follows its own codes and collective agreements." },
        ],
      },
    ],
    value: {
      heading: "Fair the first time.",
      body: [
        "A flawed hearing is costly for everyone concerned. The employer must defend it, the employee must live with it, and the dispute moves on to the CCMA or a bargaining council instead of ending.",
        "The firm's part is to see that the process is fair the first time, whichever side of it the client is on.",
      ],
    },
    note: "Mr Ponoane chairs disciplinary hearings, and formerly sat as a part-time Commissioner of the CCMA.",
    practitioner: {
      standing: [
        "Chairman of disciplinary hearings",
        "Formerly part-time Commissioner at the CCMA, the PHSDSBC and the Dispute Resolution Centre for the Free State and Northern Cape",
      ],
      years: [{ field: "Labour law: the CCMA and the Labour Court", years: 25 }],
    },
    plate: "disciplinary",
    companion: "statutes",
    meta: {
      title: "Disciplinary hearings and proceedings, Bloemfontein",
      description:
        "Disciplinary proceedings for trade unions, companies and government, from a Bloemfontein attorney who chairs disciplinary hearings and has sat as a part-time CCMA commissioner.",
    },
  },
  {
    slug: "labour-employment-law",
    name: "Labour & Employment Law",
    shortName: "Labour & employment",
    summary: "Workplace disputes and employment contracts, at the CCMA, in bargaining councils, and in the Labour Court and Labour Appeal Court.",
    forums: ["CCMA", "Bargaining councils", "Labour Court", "Labour Appeal Court"],
    lead: "Labour law governs the relationship between employers and the people who work for them, from the contract that begins it to the way it ends.",
    body: [
      "It is a field with its own forums and its own pace. Most disputes go first to the CCMA or a bargaining council for conciliation and, if they do not settle, arbitration. Others belong in the Labour Court, with an appeal to the Labour Appeal Court. Time limits are short, and a referral made late or to the wrong forum can put a sound case at risk.",
      "The firm practises in all of these forums, and its matters in the Labour Court and the Labour Appeal Court include reportable judgments.",
      "Mr Ponoane came to private practice from the trade union movement, as Legal Officer to the Food and Allied Workers Union, and continues to represent individual employees at the CCMA and in bargaining councils. He has been an accredited Employee Assessor with the Office of the Compensation Commissioner, in the Department of Labour, since 2001.",
    ],
    scope: [
      "Representation at the CCMA and in bargaining councils",
      "Matters in the Labour Court and the Labour Appeal Court",
      "The drafting and interpretation of employment contracts",
      "Disciplinary hearings, and the disputes that follow them",
    ],
    blocks: [
      {
        kind: "split",
        heading: "For those who employ, and those who are employed.",
        sides: [
          {
            heading: "For employers",
            intro: "Getting the process right the first time costs less than defending it afterwards.",
            items: [
              "Employment contracts drafted and interpreted",
              "Disciplinary hearings prepared, presented or chaired",
              "Representation at conciliation and arbitration",
              "Matters in the Labour Court and Labour Appeal Court",
            ],
          },
          {
            heading: "For employees",
            intro: "When something at work has gone wrong, the first step is to understand what the law allows and how soon you must act.",
            items: [
              "A dismissal you believe was unfair",
              "Unfair treatment that falls short of dismissal",
              "A dispute referred to the right forum, in time",
              "Representation at the CCMA or your bargaining council",
            ],
          },
        ],
      },
      {
        kind: "ladder",
        heading: "The labour forums.",
        rows: [
          { title: "CCMA and bargaining councils", note: "Where most labour disputes are conciliated and, if they do not settle, arbitrated." },
          { title: "Labour Court", note: "Hears the labour matters that fall outside arbitration, and reviews of arbitration awards." },
          { title: "Labour Appeal Court", note: "Hears appeals from the Labour Court." },
        ],
      },
    ],
    value: {
      heading: "Seen from more than one side.",
      body: [
        "Labour disputes move quickly, and turn on procedure as much as on merit. The firm's practice in this field rests on 25 years of experience in the CCMA and the Labour Court, and in the drafting and interpretation of labour contracts.",
        "It is led by a director who has worked within a national trade union, sat as a part-time commissioner and chaired disciplinary hearings. He has seen the process from more than one side.",
      ],
    },
    note: "The CCMA, the bargaining councils, the Labour Court and the Labour Appeal Court.",
    practitioner: {
      standing: [
        "Right of appearance in the Labour Court and the Labour Appeal Court",
        "Accredited Employee Assessor, Department of Labour, since 2001",
      ],
      years: [
        { field: "Labour law: the CCMA and the Labour Court", years: 25 },
        { field: "Labour contracts: drafting and interpretation", years: 25 },
      ],
    },
    plate: "labour",
    companion: "nocturne",
    meta: {
      title: "Labour law attorneys in Bloemfontein",
      description:
        "Labour and employment law in Bloemfontein: representation at the CCMA, in bargaining councils, and in the Labour Court and Labour Appeal Court.",
    },
  },
  {
    slug: "forensic-compliance",
    name: "Forensic Investigations & Legal Compliance",
    shortName: "Forensic & compliance",
    summary: "Investigations that establish the facts and the evidence for them, and compliance work that keeps an organisation within the law.",
    forums: ["Investigations", "Legal compliance"],
    lead: "A forensic investigation establishes what happened, and gathers the evidence in a form that will stand in a hearing or a court. Legal compliance is the discipline of knowing what the law requires of an organisation, and being able to show that it has been done.",
    body: [
      "The two belong together. An investigation usually begins where compliance has failed, or is suspected to have failed: money or assets unaccounted for, a process that was not followed, a duty that was not met.",
      "What distinguishes an investigation led by legal practitioners is the end it keeps in view. Findings may have to support a disciplinary charge, a civil claim or a report to the authorities, and evidence gathered without regard to how it will later be tested is easily lost. The firm comes to this work as practitioners who also litigate, chair disciplinary hearings and have experience of presiding and adjudicating.",
      "Compliance work looks the other way, forward. Its purpose is that an organisation knows what the law requires of it, arranges its affairs accordingly and can demonstrate as much when asked.",
    ],
    scope: [
      "Forensic investigation of suspected irregularities and misconduct",
      "Findings and evidence prepared to be tested in a hearing or a court",
      "Legal compliance: what the law requires of an organisation, and whether it is being met",
    ],
    clients: {
      heading: "When this work is called for",
      items: [
        "An organisation suspects that money, assets or authority have been misused, and needs the facts established",
        "A disciplinary or legal process is in prospect and must rest on evidence that will hold",
        "Those responsible for an organisation need an independent account of what occurred",
        "An organisation wants to know whether it is meeting its legal obligations before a regulator, an auditor or a court asks",
      ],
    },
    blocks: [
      {
        kind: "cells",
        heading: "Two disciplines that depend on each other.",
        rows: [
          {
            title: "Forensic investigation",
            note: "Looks back. It establishes the facts of what has happened and secures the evidence for them, so that whatever follows rests on firm ground.",
          },
          {
            title: "Legal compliance",
            note: "Looks forward. It sets out what the law requires, and puts an organisation in a position to show that the requirement has been met.",
          },
        ],
      },
    ],
    value: {
      heading: "Scope agreed before the work begins.",
      body: [
        "No two instructions of this kind are alike. The scope of an investigation or a compliance review is settled with the client at the outset: what is to be established, what is to be examined, and to whom the findings will go.",
        "A first conversation with the firm is the place to begin.",
      ],
    },
    note: "Forensic investigators and legal compliance practitioners.",
    practitioner: {
      standing: ["Experience of presiding and adjudicating in different forums", "Chairman of disciplinary hearings"],
      years: [{ field: "Litigation", years: 25 }],
    },
    plate: "forensic",
    companion: "deedsDesk",
    meta: {
      title: "Forensic investigation and legal compliance, Bloemfontein",
      description:
        "Forensic investigations and legal compliance work from Ponoane Attorneys Inc. in Bloemfontein: the facts established, and the evidence prepared to stand in a hearing or a court.",
    },
  },
  {
    slug: "environmental-medico-legal",
    name: "Environmental & Medico-Legal Law",
    shortName: "Environmental & medico-legal",
    summary: "Environmental law, and the rights that arise where medicine and the law meet.",
    forums: ["Environmental law", "Medico-legal rights"],
    lead: "Environmental law governs how land, water and air may be used, and who must answer when they are harmed. Medico-legal work lies where the law meets medicine: where a person's rights depend on what the medical evidence shows.",
    body: [
      "The two fields share a foundation. The Constitution gives everyone the right to an environment that is not harmful to their health or well-being, and it protects each person's bodily integrity and access to health care. When those rights are compromised, both fields ask the same question: what harm was done, and who is responsible for it.",
      "They also share a method. Matters of this kind are built on expert evidence, from medical practitioners in the one field and environmental specialists in the other, and much depends on how carefully that evidence is assembled and presented.",
      "The firm's wider practice covers neighbouring ground. Road Accident Fund claims and compensation for occupational injuries both turn on medical evidence, and Mr Ponoane has been an accredited Employee Assessor with the Office of the Compensation Commissioner since 2001.",
    ],
    scope: ["Environmental law", "Medico-legal rights", "Claims against the Road Accident Fund, which rest on medical evidence"],
    clients: {
      heading: "When this work is called for",
      items: [
        "Harm to land, water or air on which a person or a community depends",
        "An activity or development carried on without regard to environmental law",
        "An injury whose legal consequences depend on medical evidence",
        "A question about a person's rights in relation to medical treatment or care",
      ],
    },
    blocks: [
      {
        kind: "cells",
        heading: "Two fields, one question: what harm was done, and who answers for it.",
        rows: [
          {
            title: "Environmental law",
            note: "The law of land, water and air: how they may be used, the duties of those whose activities affect them, and the remedies when they are harmed.",
          },
          {
            title: "Medico-legal rights",
            note: "The meeting point of medicine and the law, where the outcome of a matter depends on medical facts properly established and understood.",
          },
        ],
      },
    ],
    value: {
      heading: "Begin with what can be shown.",
      body: [
        "Matters in these fields are seldom simple and never generic. The firm begins by establishing what happened and what evidence exists, and advises on that footing whether there is a case and how it should be pursued.",
        "A first conversation with the firm is the place to begin.",
      ],
    },
    note: "Everyone has the right to an environment that is not harmful to their health or well-being. Section 24 of the Constitution.",
    practitioner: {
      standing: ["Right of appearance in the High Court, the Supreme Court of Appeal and the Constitutional Court"],
      years: [{ field: "Litigation", years: 25 }],
    },
    plate: "environmental",
    companion: "statutes",
    meta: {
      title: "Environmental law and medico-legal rights, Bloemfontein",
      description:
        "Environmental law and medico-legal rights work from Ponoane Attorneys Inc. in Bloemfontein, a firm whose practice also covers Road Accident Fund claims.",
    },
  },
  {
    slug: "property-notaries-conveyancing",
    name: "Property Law, Notaries & Conveyancing",
    shortName: "Property, notarial & conveyancing",
    summary: "Property transfers and registrations at the Deeds Office in Bloemfontein, notarial documents and the administration of estates.",
    forums: ["Deeds Office, Bloemfontein", "Notary public", "Conveyancer"],
    lead: "Conveyancing transfers the ownership of land or a home from one person to another and records it at the Deeds Office. A notary draws and attests the documents that the law will accept from no one else.",
    body: [
      "For most people a home is the largest transaction of their lives, and ownership passes only on registration at the Deeds Office. Between the signed agreement and that moment lie the documents, clearances, guarantees and payments that a conveyancer must bring together in the right order.",
      "Both offices are in the firm's name. Mr Ponoane was admitted as a conveyancer in September 2000 and as a notary public on 16 September 2004, and the firm counts itself among the very few black-owned firms rendering conveyancing and notarial services in the Free State and in Bloemfontein.",
      "The practice extends to the administration of estates, in which the firm has 20 years of experience.",
    ],
    scope: [
      "The transfer of property between seller and buyer",
      "The registration of property at the Deeds Office in Bloemfontein",
      "Registrations under BNG housing projects of the Department of Human Settlement",
      "Notarial documents drawn and attested",
      "The administration of estates",
    ],
    clients: {
      heading: "Who turns to this work",
      items: [
        "You are buying or selling a home or land and need the transfer attended to",
        "A municipality or department needs homes registered in the names of their owners",
        "You need a document that only a notary may draw, such as an antenuptial contract",
        "A member of your family has died and the estate must be administered",
      ],
    },
    blocks: [
      {
        kind: "names",
        heading: "Registered at the Deeds Office, Bloemfontein.",
        intro: "Under BNG projects of the Department of Human Settlement, Mr Ponoane has attended to the registration of properties at the Deeds Office in Bloemfontein for these places.",
        names: [
          "Mangaung (Botshabelo)",
          "Bloemfontein (Heidedal)",
          "Nala Local Municipality",
          "Tswelopele Local Municipality",
          "Metsimaholo Local Municipality",
        ],
      },
      {
        kind: "steps",
        heading: "How a transfer ordinarily runs.",
        intro: "In broad terms, from the signed agreement to registration.",
        rows: [
          { title: "Instruction", note: "The signed agreement of sale reaches the conveyancer, who opens the matter and writes to both parties to explain what happens next." },
          { title: "Documents and identity", note: "Buyer and seller provide proof of identity and the other documents the law requires before a transfer can proceed." },
          { title: "Bonds and guarantees", note: "If the property is bonded, cancellation figures are requested. If the buyer is borrowing, the bank's attorneys prepare the new bond and guarantees are issued for the purchase price." },
          { title: "Signature", note: "Both parties sign the transfer documents with the conveyancer, who explains each one." },
          { title: "Clearances", note: "Transfer duty is attended to with the revenue service, and the municipality and any levy body confirm that the amounts owing on the property are settled." },
          { title: "Lodgement", note: "The documents are lodged at the Deeds Office, where they are examined." },
          { title: "Registration", note: "On registration the buyer becomes the owner, the purchase price is paid across and final accounts are sent to both parties." },
        ],
      },
      {
        kind: "cells",
        heading: "Documents only a notary may draw.",
        intro: "Certain documents must by law be drawn or attested by a notary. These are the most common.",
        rows: [
          { title: "Antenuptial contracts", note: "The contract a couple signs before marriage to choose how their property will be owned." },
          { title: "Servitudes", note: "A registered right over another person's land, such as a right of way." },
          { title: "Notarial leases", note: "Long leases that are registered against the title of a property." },
          { title: "Notarial bonds", note: "Security registered over movable property, such as equipment or stock." },
          { title: "Authentication for use abroad", note: "Documents prepared so that they are recognised outside South Africa." },
          { title: "Notarial certification", note: "Copies and signatures certified by a notary where an institution asks for it." },
        ],
      },
    ],
    value: {
      heading: "From signature to registration.",
      body: [
        "A transfer goes smoothly when each party knows what is needed from them, and when. The firm's part is to explain each document before it is signed, to keep the parties informed as the matter moves, and to see it through to registration.",
        "It brings to that work 24 years of experience in the registration of property and 20 in notarial practice.",
      ],
    },
    note: "Admitted as a conveyancer in September 2000, and as a notary public on 16 September 2004.",
    practitioner: {
      standing: ["Admitted as a conveyancer, September 2000", "Admitted as a notary public, 16 September 2004"],
      years: [
        { field: "Conveyancing: registration of property", years: 24 },
        { field: "Notary public", years: 20 },
        { field: "Estates", years: 20 },
      ],
    },
    plate: "property",
    companion: "sealStatue",
    meta: {
      title: "Conveyancers and notaries in Bloemfontein",
      description:
        "Property transfers and registrations at the Deeds Office in Bloemfontein, notarial documents and the administration of estates, from a conveyancer admitted in 2000 and a notary admitted in 2004.",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
