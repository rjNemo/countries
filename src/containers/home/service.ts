import { Country } from "../types/country";

export const fetchCountries = async () => {
  const response = await fetch("https://restcountries.eu/rest/v2/all");
  return (await response.json()) as Country[];
};
