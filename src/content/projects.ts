/**
 * Project cards at the top of the Research page (layout R1, chosen 2026-12-03).
 * Abstracts are copied from existing sources (site text, CV, the ClinicalWhisper
 * preprint abstract, the OSF ja4ng description), not new prose.
 *
 * Figure rules: MEG poster figures are not cleared for outside display (Kumar),
 * so that card has no figure. The benchmark figure shows aggregate AUCs only.
 */

export type Project = {
  key: string;
  label: string;
  title: string;
  abstract: string;
  href: string;
  figure?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    key: "benchmark",
    label: "Preprint · bioRxiv 2026 · iLab",
    title: "Voice and fMRI benchmark",
    abstract:
      "In our preregistered benchmark, voice reached 0.63 AUC and the scan 0.58. Voice cleared chance by a narrow margin and the scan did not (permutation p = .049 for voice, random forest, and .057 for fMRI, logistic regression, both uncorrected). The 95% intervals overlap.",
    href: "#benchmark",
    figure: {
      src: "/research/benchmark.svg",
      alt: "Forest plot of AUC with 95% intervals for the voice and fMRI models against chance",
      width: 880,
      height: 256,
    },
  },
  {
    key: "clinicalwhisper",
    label: "Software · Zenodo 2026 · with Jinghao Yu",
    title: "ClinicalWhisper",
    abstract:
      "ClinicalWhisper is an MIT-licensed, local-first research pipeline, built to study anhedonia, that converts sensitive audio into speaker-attributed transcripts with identifiers masked. It runs as a desktop app on Apple Silicon Macs, and recordings can be batch-processed from the command line.",
    href: "#software",
    figure: {
      src: "/research/cw-pipeline.webp",
      alt: "The ClinicalWhisper processing pipeline, from audio to de-identified transcript and scores",
      width: 1200,
      height: 751,
    },
  },
  {
    key: "model",
    label: "Simulation · SAND Lab · 2025–26",
    title: "Reward-learning model",
    abstract:
      "In a Rescorla-Wagner simulation of anhedonia, lower choice consistency reduced earned reward far more than a lower learning rate (28.5% vs. 3.1%). A parameter framework maps circuit-level variables (LHb-VTA pathway) to the two parameters and simulates treatment effects.",
    href: "#model",
    figure: {
      src: "/research/rl-learning-curves.webp",
      alt: "Cumulative reward across trials for the healthy, low learning rate, low inverse temperature and combined conditions",
      width: 1200,
      height: 838,
    },
  },
  {
    key: "meg",
    label: "Analysis · NIMH ETPB · Summer 2026",
    title: "MEG complexity in depression",
    abstract:
      "A Lempel-Ziv complexity pipeline for source-localized MEG from 57 patients with major depressive disorder, testing broadband and six frequency bands at the right subgenual ACC and right anterior insula. In exploratory analyses, insula broadband complexity tracked MADRS severity.",
    href: "#circuit",
  },
  {
    key: "nof1",
    label: "Preregistration · OSF 2026",
    title: "Does voice track emotion prediction errors or mood level?",
    abstract:
      "An exploratory, single-participant (the author), within-person pilot over 90 nights (November 17, 2026 to February 14, 2027). Each night I read a fixed passage (the Rainbow Passage), rate the day's mood, and state the mood I expect for the next day.",
    href: "https://osf.io/ja4ng",
  },
];
