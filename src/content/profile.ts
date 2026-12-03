/**
 * Single source of truth for identity and contact.
 * Every page reads from here so the CV and the home page cannot drift apart.
 */

export const profile = {
  name: "Chengdong (Peter) Zhou",
  shortName: "Peter Zhou",
  initials: "C·Z",

  /** The first viewport is this sentence. Everything else is evidence. */
  question:
    "Can a five-minute voice recording detect anhedonia as accurately as a $500 brain scan?",

  /** Mono metadata line under the question. */
  standing: ["USC ’27", "NIH UGSP Scholar", "Los Angeles"],

  /**
   * The accessibility throughline, stated once, above the three threads.
   * It makes the argument without naming a family member's health: Peter chose the lighter wording on 2026-10-04. The personal story
   * belongs in statements and essays, where he controls the framing.
   */
  throughline:
    "Psychiatry still measures how people feel mostly by asking them, often on forms a blind patient cannot fill out. I work on measures that lean less on the patient narrating their own symptoms, starting with the voice.",

  /**
   * Epigraph under the name (Peter chose it 2026-12-03). Two non-adjacent lines
   * from Wang Anshi, 游褒禅山记 (1054); the translation is ours. Not Confucian on purpose.
   */
  epigraph: {
    zh: "世之奇伟、瑰怪，非常之观，常在于险远，而人之所罕至焉。……尽吾志也而不能至者，可以无悔矣。",
    en: "The world’s most remarkable sights are often in dangerous, distant places, where few people go. … If I give it everything and still fall short, I can have no regrets.",
    source: "Wang Anshi, “A Trip to Baochan Mountain” (1054). My translation.",
  },

  /** "Outside the lab" on Home. Peter's dictation, approved 2026-12-03 (sunset version). Caption months come from the camera EXIF (Sony ZV-1 II, no GPS); places are from Peter. */
  outside: {
    text: "When I take photos, I look for visual coherence, usually colors that stay in one family, often earth tones. Lately I’ve been drawn to the light around sunset. I wasn’t out on photo trips for these; I was just spending time somewhere, and taking pictures was part of it. I also work out. For me it’s a way to meditate, recover from work, and feel in control, because consistent input gives a reliable, consistent output. I read maps for fun; the place I most want to see is Socotra.",
    photos: [
      { src: "/photos/la-skyline.webp", alt: "Downtown Los Angeles at sunset, seen through silhouetted trees from the hills", caption: "Los Angeles, March 2026" },
      { src: "/photos/barcelona-tower.webp", alt: "The bell tower of Santa Maria del Mar at the end of a narrow street in Barcelona", caption: "Barcelona, June 2025" },
      { src: "/photos/palms.webp", alt: "Tall palm trees and an American flag above a parking lot of white cars in evening light", caption: "Los Angeles, October 2025" },
    ],
  },

  contact: {
    email: "czhou732@usc.edu",
    emailAlt: "czpeterzhou@gmail.com",
    github: "https://github.com/czhou732",
    linkedin: "https://linkedin.com/in/chengdong-zhou",
    osf: "https://osf.io/4d6ey",
  },
} as const;

export type Thread = {
  key: string;
  title: string;
  lab: string;
  line: string;
  href: string;
};

/**
 * The three research threads. Lines are CV facts (Peter, 2026-11-25: plain wording).
 */
export const threads: Thread[] = [
  {
    key: "model",
    title: "Reward-learning model",
    lab: "SAND Lab, USC",
    line: "In a Rescorla-Wagner simulation of anhedonia, lower choice consistency reduced earned reward far more than a lower learning rate (28.5% vs. 3.1%).",
    /* 2026-11-29: Virtual Personality (PSYC 450) work stays off the site until it has a result (Peter). Read no longer has a lab (retiring); this line is the 2025-26 PSYC 490X work. */
    href: "/research/#model",
  },
  {
    key: "signal",
    title: "Voice",
    lab: "iLab, USC Viterbi",
    line: "ClinicalWhisper, an open-source pipeline that analyzes clinical interview audio on the local machine, and a preregistered benchmark of voice against fMRI for anhedonia.",
    href: "/research/#signal",
  },
  {
    key: "circuit",
    title: "MEG",
    lab: "NIMH Experimental Therapeutics & Pathophysiology Branch",
    line: "Lempel-Ziv complexity of source-localized MEG in 57 patients with depression; in exploratory analyses, insula broadband complexity tracked MADRS severity.",
    href: "/research/#circuit",
  },
];
