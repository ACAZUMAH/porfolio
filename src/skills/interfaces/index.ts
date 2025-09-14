
interface WorkExperience {
  $id: string;
  name: string;
  company: string;
  desc: string;
}

export interface Experience {
  $id: string;
  year: string;
  works?: WorkExperience[];
}