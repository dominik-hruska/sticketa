export type LegalBlock = {
  title: string;
  paragraphs: string[];
};

export type LegalSection = {
  title: string;
  blocks: LegalBlock[];
};

export type LegalPageProps = {
  title: string;
  lead: string;
  sections: LegalSection[];
};
