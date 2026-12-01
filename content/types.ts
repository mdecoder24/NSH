export type CardContent = {
  title: string;
  text: string[];
  items: string[];
};

export type SectionContent = {
  id: string;
  label: string;
  title: string;
  intro: string[];
  items: string[];
  cards: CardContent[];
  outro: string[];
  buttons: string[];
};
