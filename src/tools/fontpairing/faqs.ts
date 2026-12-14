export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What makes a good font pairing?",
    answer:
      "A strong pairing creates clear visual hierarchy through shape contrast—such as pairing an expressive serif or wide grotesque headline with a calm geometric sans body—while sharing an underlying mood and prioritizing easy body-text reading.",
  },
  {
    question: "Are Google Fonts free for commercial use?",
    answer:
      "Google Fonts are open source and free to use, including for commercial websites, client projects, and printed materials. Because individual typefaces carry open licences such as the SIL Open Font License or Apache License, check the specific licence on Google Fonts for your exact use case.",
  },
  {
    question: "How many fonts should a brand use?",
    answer:
      "Most brands read strongest with two fonts at most: one distinct typeface for headlines and brand personality, and one clean, highly readable typeface for paragraphs, labels, and navigation.",
  },
  {
    question: "Can I use the pairing in Canva or Figma?",
    answer:
      "Yes. Figma includes Google Fonts natively out of the box, and Canva supports most popular Google Fonts by name. Click Copy Font Names to grab both family names and recommended weights for quick lookup or brand guidelines.",
  },
  {
    question: "Is anything uploaded anywhere?",
    answer:
      "Nothing is uploaded. The curated pairing library runs inside your browser and only requests preview typeface stylesheets directly from Google Fonts so you can inspect them live.",
  },
];
