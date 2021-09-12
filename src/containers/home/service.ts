export interface Country {
  name: string;
  capital: string;
  region: string;
  flag: string;
  population: number;
}

export const fetchCountries = async () => {
  const response = await fetch("https://restcountries.eu/rest/v2/all");
  const countries = (await response.json()) as Country[];
  return countries;
};
