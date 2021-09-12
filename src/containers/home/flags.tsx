import { useEffect, useState } from "react";
import { FlagCard } from "./flagCard";
import { Country, fetchCountries } from "./service";

export const HomeFlags = () => {
  const [countries, setCountries] = useState<Country[]>([] as Country[]);

  useEffect(() => {
    fetchCountries().then((res) => setCountries(res));
  }, []);

  return (
    <div>
      {/* grid 4 per line */}
      {countries.map((country, index) => (
        <FlagCard country={country} key={index} />
      ))}
    </div>
  );
};
