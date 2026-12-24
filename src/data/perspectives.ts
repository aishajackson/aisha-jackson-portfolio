export type PerspectiveId = "home" | "engineer" | "creative" | "community";

export type Perspective = {
  id: PerspectiveId;
  path: string;
  documentTitle: string;
  eyebrow: string;
  headline: [display: string, expressive: string];
  intro: string;
};

export const perspectives: Record<PerspectiveId, Perspective> = {
  home: {
    id: "home",
    path: "/",
    documentTitle: "Aisha Jackson",
    eyebrow: "Engineer · Creative technologist · Atlanta",
    headline: ["Aisha", "Jackson."],
    intro:
      "I build digital experiences where technology, creativity and community meet.",
  },
  engineer: {
    id: "engineer",
    path: "/engineer",
    documentTitle: "The engineer | Aisha Jackson",
    eyebrow: "The engineer",
    headline: ["I build", "things."],
    intro:
      "Senior software engineer working across product, systems and experience.",
  },
  creative: {
    id: "creative",
    path: "/creative",
    documentTitle: "The creative | Aisha Jackson",
    eyebrow: "The creative",
    headline: ["What", "if?"],
    intro:
      "Playing with possibilities between sport, music, culture and emerging technology.",
  },
  community: {
    id: "community",
    path: "/community",
    documentTitle: "The community builder | Aisha Jackson",
    eyebrow: "The community builder",
    headline: ["We go", "further."],
    intro: "The people and communities that shape what technology can be.",
  },
};
