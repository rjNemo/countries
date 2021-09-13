import { Country } from "../types/country";

export const fetchCountry = async (name: string) => {
  const response = await fetch(`https://restcountries.eu/rest/v2/name/${name}`);
  const res: Country = (await response.json())[0];

  const country: Country = {
    capital: res.capital,
    flag: res.flag,
    population: res.population,
    region: res.region,
    name: res.name,
    subregion: res.subregion,
    topLevelDomain: res.topLevelDomain,
    // @ts-ignore
    currencies: res.currencies?.map((c) => c.name),
    // @ts-ignore
    languages: res.languages?.map((l) => l.name),
  };
  return country;
};
