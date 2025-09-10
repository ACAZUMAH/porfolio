export interface filters {
  tags: string[];
}

export interface work {
  $id: string;
  title: string;
  description: string;
  projectLink: string;
  codeLink: string;
  imgUrl: string;
  tags: string[];
}