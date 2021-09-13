export interface Country {
  name: string;
  capital: string;
  region: string;
  flag: string;
  population: number;
  subregion?: string;
  topLevelDomain?: string[];
  currencies?: string[];
  languages?: string[];
  borders?: string[];
}
