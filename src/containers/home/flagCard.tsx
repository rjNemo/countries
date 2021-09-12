import { Country } from "./service";

type Props = {
  country: Country;
};

export const FlagCard = ({ country }: Props) => (
  <article>
    <img src={country?.flag} alt={country?.name} />
    <div>
      <h4>{country?.name}</h4>
      <ul>
        <li>Population: {country?.population}</li>
        <li>Region: {country?.region}</li>
        <li>Capital: {country?.capital}</li>
      </ul>
    </div>
  </article>
);
